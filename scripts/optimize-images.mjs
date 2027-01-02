// Runs automatically before `vite build` (see package.json "prebuild").
// - og-image.jpg (~1.9 MB) -> og-image-v2.jpg 1200x630, well under
//   WhatsApp's 600 KB link-preview limit.
// - portfolio_icon.png (512x512) -> favicon PNG sizes Google Search
//   can use (SVG alone is not a supported Google favicon format).
import sharp from "sharp";
import { stat } from "node:fs/promises";

await sharp("public/og-image.jpg")
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 80, progressive: true, mozjpeg: true })
  .toFile("public/og-image-v2.jpg");
console.log("og-image-v2.jpg", (await stat("public/og-image-v2.jpg")).size, "bytes");

for (const size of [16, 32, 48, 96, 180, 192]) {
  const name = size === 180 ? "apple-touch-icon.png" : `favicon-${size}x${size}.png`;
  await sharp("public/portfolio_icon.png")
    .resize(size, size)
    .png()
    .toFile(`public/${name}`);
  console.log(name, size);
}
