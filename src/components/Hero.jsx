export default function Hero() {
  return (
    <section className="hero" id="home">
      {" "}
      <div className="hero-bg">
        {" "}
        <div className="grid-overlay" />
        {" "}
        <div className="glow-orb glow-1" />
        {" "}
        <div className="glow-orb glow-2" />
        {" "}
        <div className="glow-orb glow-3" />
        {" "}
      </div>
      {" "}
      <div className="hero-container">
        {" "}
        <div className="hero-content">
          {" "}
          <div className="hero-badge" data-aos="fade-up">
            {" "}
            <span className="badge-dot" />
            {" "}
            <span>
              Available for Work
            </span>
            {" "}
          </div>
          {" "}
          <h1 className="hero-title" data-aos="fade-up" data-aos-delay="100">
            {" "}
            <span className="title-line">
              Full Stack
            </span>
            {" "}
            <span className="title-line highlight">
              Developer
            </span>
            {" "}
          </h1>
          {" "}
          <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="200">
            {" "}
            I build complete web applications from Frontend to Backend using React, Node.js, Express.js, MongoDB, and modern web technologies. I create secure, scalable, responsive, and high-performance digital products.
            {" "}
          </p>
          {" "}
          <div className="hero-cta" data-aos="fade-up" data-aos-delay="300">
            {" "}
            <a href="#projects" className="btn btn-primary">
              {" "}
              <span>
                View My Work
              </span>
              {" "}
              <i className="fas fa-arrow-down" />
              {" "}
            </a>
            {" "}
            <a href="#contact" className="btn btn-outline">
              {" "}
              <span>
                Let's Talk
              </span>
              {" "}
              <i className="fas fa-message" />
              {" "}
            </a>
            {" "}
          </div>
          {" "}
          <div className="hero-social" data-aos="fade-up" data-aos-delay="400">
            {" "}
            <a href="https://github.com/fawad-kahn" target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub">
              {" "}
              <i className="fab fa-github" />
              {" "}
            </a>
            {" "}
            <a href="https://www.linkedin.com/in/fawad-kahn/" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn">
              {" "}
              <i className="fab fa-linkedin-in" />
              {" "}
            </a>
            {" "}
            <a href="mailto:ifawadkahn@gmail.com" className="social-link" title="Email">
              {" "}
              <i className="fas fa-envelope" />
              {" "}
            </a>
            {" "}
            <a href="https://wa.me/923315348543" target="_blank" rel="noopener noreferrer" className="social-link" title="WhatsApp">
              {" "}
              <i className="fab fa-whatsapp" />
              {" "}
            </a>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className="hero-image" data-aos="fade-left" data-aos-delay="200">
          {" "}
          <div className="image-wrapper">
            {" "}
            <div className="image-glow" />
            {" "}
            <img src="./professional pic.jpg" alt="Fawad Khan" className="profile-img" />
            {" "}
            <div className="floating-card card-1">
              {" "}
              <i className="fas fa-code" />
              {" "}
              <span>
                Clean Code
              </span>
              {" "}
            </div>
            {" "}
            <div className="floating-card card-2">
              {" "}
              <i className="fas fa-rocket" />
              {" "}
              <span>
                Fast Delivery
              </span>
              {" "}
            </div>
            {" "}
            <div className="floating-card card-3">
              {" "}
              <i className="fas fa-mobile-alt" />
              {" "}
              <span>
                Responsive
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <div className="scroll-indicator">
        {" "}
        <div className="mouse">
          {" "}
          <div className="wheel" />
          {" "}
        </div>
        {" "}
        <span>
          Scroll Down
        </span>
        {" "}
      </div>
      {" "}
    </section>
  );
}
