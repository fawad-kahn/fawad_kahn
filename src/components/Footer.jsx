export default function Footer() {
  return (
    <footer className="footer">
      {" "}
      <div className="footer-top">
        {" "}
        <div className="container">
          {" "}
          <div className="footer-content">
            {" "}
            <div className="footer-brand">
              {" "}
              <a href="#" className="footer-logo">
                {" "}
                <span className="logo-bracket">
                  {"<"}
                </span>
                {" "}
                <span className="logo-text">
                  Fawad
                </span>
                {" "}
                <span className="logo-bracket">
                  {"/>"}
                </span>
                {" "}
              </a>
              {" "}
              <p>
                Full Stack MERN Developer building scalable, secure, and modern web applications from frontend to backend.
                {" "}
              </p>
              {" "}
              <div className="footer-social">
                {" "}
                <a href="https://github.com/fawad-kahn" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-github" />
                </a>
                {" "}
                <a href="https://www.linkedin.com/in/fawad-kahn/" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-linkedin-in" />
                </a>
                {" "}
                <a href="mailto:ifawadkahn@gmail.com">
                  <i className="fas fa-envelope" />
                </a>
                {" "}
                <a href="https://wa.me/923315348543" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-whatsapp" />
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="footer-links">
              {" "}
              <h4>
                Quick Links
              </h4>
              {" "}
              <ul>
                {" "}
                <li>
                  <a href="#home">
                    Home
                  </a>
                </li>
                {" "}
                <li>
                  <a href="#about">
                    About
                  </a>
                </li>
                {" "}
                <li>
                  <a href="#skills">
                    Skills
                  </a>
                </li>
                {" "}
                <li>
                  <a href="#projects">
                    Projects
                  </a>
                </li>
                {" "}
                <li>
                  <a href="#contact">
                    Contact
                  </a>
                </li>
                {" "}
              </ul>
              {" "}
            </div>
            {" "}
            <div className="footer-links">
              {" "}
              <h4>
                Services
              </h4>
              {" "}
              <ul>
                {" "}
                <li>
                  <a href="#services">
                    Web Development
                  </a>
                </li>
                {" "}
                <li>
                  <a href="#services">
                    UI/UX Design
                  </a>
                </li>
                {" "}
                <li>
                  <a href="#services">
                    Responsive Design
                  </a>
                </li>
                {" "}
                <li>
                  <a href="#services">
                    Performance Optimization
                  </a>
                </li>
                {" "}
              </ul>
              {" "}
            </div>
            {" "}
            <div className="footer-contact">
              {" "}
              <h4>
                Contact Info
              </h4>
              {" "}
              <ul>
                {" "}
                <li>
                  {" "}
                  <i className="fas fa-envelope" />
                  {" "}
                  <a href="mailto:ifawadkahn@gmail.com">
                    ifawadkahn@gmail.com
                  </a>
                  {" "}
                </li>
                {" "}
                <li>
                  {" "}
                  <i className="fab fa-whatsapp" />
                  {" "}
                  <a href="https://wa.me/923315348543" target="_blank" rel="noopener noreferrer">
                    +92 331 534 8543
                  </a>
                  {" "}
                </li>
                {" "}
                <li>
                  {" "}
                  <i className="fas fa-phone" />
                  {" "}
                  <a href="tel:+923315348543">
                    +92 331 534 8543
                  </a>
                  {" "}
                </li>
                {" "}
                <li>
                  <i className="fas fa-map-marker-alt" />
                  {" "}
                  Pakistan
                </li>
                {" "}
              </ul>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <div className="footer-bottom">
        {" "}
        <div className="container">
          {" "}
          <p>
            © {new Date().getFullYear()} Fawad Khan. All Rights Reserved.
          </p>
          {" "}
          <p>
            {" "}
            Built with
            {" "}
            <i className="fas fa-heart" />
            {" "}
            and lots of
            {" "}
            <i className="fas fa-coffee" />
            {" "}
          </p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </footer>
  );
}
