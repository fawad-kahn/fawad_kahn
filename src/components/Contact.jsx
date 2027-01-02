export default function Contact() {

  return (
    <section className="contact" id="contact">
      {" "}
      <div className="contact-bg">
        {" "}
        <div className="contact-glow" />
        {" "}
      </div>
      {" "}
      <div className="container">
        {" "}
        <div className="section-header" data-aos="fade-up">
          {" "}
          <span className="section-tag">
            Contact
          </span>
          {" "}
          <h2 className="section-title">
            {" "}
            Let's
            {" "}
            <span className="highlight">
              Connect
            </span>
            {" "}
          </h2>
          {" "}
          <p className="section-desc">
            {" "}
            Have a project in mind? Let's build something amazing together
            {" "}
          </p>
          {" "}
        </div>
        {" "}
        <div className="contact-content">
          {" "}
          <div className="contact-info" data-aos="fade-right">
            {" "}
            <div className="contact-card">
              {" "}
              <h3>
                Get In Touch
              </h3>
              {" "}
              <p>
                {" "}
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                {" "}
              </p>
              {" "}
              <div className="contact-items">
                {" "}
                <div className="contact-item">
                  {" "}
                  <div className="contact-icon">
                    {" "}
                    <i className="fas fa-envelope" />
                    {" "}
                  </div>
                  {" "}
                  <div className="contact-detail">
                    {" "}
                    <span className="label">
                      Email
                    </span>
                    {" "}
                    <a href="mailto:ifawadkahn@gmail.com">
                      ifawadkahn@gmail.com
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="contact-item">
                  {" "}
                  <div className="contact-icon">
                    {" "}
                    <i className="fab fa-whatsapp" />
                    {" "}
                  </div>
                  {" "}
                  <div className="contact-detail">
                    {" "}
                    <span className="label">
                      WhatsApp
                    </span>
                    {" "}
                    <a href="https://wa.me/923315348543" target="_blank" rel="noopener noreferrer">
                      +92 331 534 8543
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="contact-item">
                  {" "}
                  <div className="contact-icon">
                    {" "}
                    <i className="fas fa-phone" />
                    {" "}
                  </div>
                  {" "}
                  <div className="contact-detail">
                    {" "}
                    <span className="label">
                      Phone Call
                    </span>
                    {" "}
                    <a href="tel:+923315348543">
                      +92 331 534 8543
                    </a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="contact-item">
                  {" "}
                  <div className="contact-icon">
                    {" "}
                    <i className="fas fa-map-marker-alt" />
                    {" "}
                  </div>
                  {" "}
                  <div className="contact-detail">
                    {" "}
                    <span className="label">
                      Location
                    </span>
                    {" "}
                    <span>
                      Pakistan
                    </span>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="contact-social">
                {" "}
                <a href="https://github.com/fawad-kahn" target="_blank" rel="noopener noreferrer" className="social-btn" title="GitHub">
                  {" "}
                  <i className="fab fa-github" />
                  {" "}
                </a>
                {" "}
                <a href="https://www.linkedin.com/in/fawad-kahn/" target="_blank" rel="noopener noreferrer" className="social-btn" title="LinkedIn">
                  {" "}
                  <i className="fab fa-linkedin-in" />
                  {" "}
                </a>
                {" "}
                <a href="mailto:ifawadkahn@gmail.com" className="social-btn" title="Email">
                  {" "}
                  <i className="fas fa-envelope" />
                  {" "}
                </a>
                {" "}
                <a href="https://wa.me/923315348543" target="_blank" rel="noopener noreferrer" className="social-btn" title="WhatsApp">
                  {" "}
                  <i className="fab fa-whatsapp" />
                  {" "}
                </a>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="contact-form-wrapper" data-aos="fade-left">
            {" "}
            <form className="contact-form" id="contactForm">
              {" "}
              <div className="form-group">
                {" "}
                <input type="text" id="name" required />
                {" "}
                <label htmlFor="name">
                  Your Name
                </label>
                {" "}
                <span className="input-line" />
                {" "}
              </div>
              {" "}
              <div className="form-group">
                {" "}
                <input type="email" id="email" required />
                {" "}
                <label htmlFor="email">
                  Your Email
                </label>
                {" "}
                <span className="input-line" />
                {" "}
              </div>
              {" "}
              <div className="form-group select-group">
                {" "}
                <label htmlFor="projectType" className="form-label">
                  Project Type
                </label>
                {" "}
                <select id="projectType" className="form-select" required defaultValue="">
                  <option value="" disabled>
                    {" "}
                    Select a project type
                    {" "}
                  </option>
                  <option>
                    Landing Page
                  </option>
                  <option>
                    Web Application
                  </option>
                  <option>
                    E-Commerce
                  </option>
                  <option>
                    Dashboard / SaaS
                  </option>
                  <option>
                    Consulting / Audit
                  </option>
                  <option>
                    Other
                  </option>
                </select>
                {" "}
                <i className="fas fa-chevron-down select-icon" />
                {" "}
                <span className="input-line" />
                {" "}
              </div>
              {" "}
              <div className="form-group select-group">
                {" "}
                <label htmlFor="budgetRange" className="form-label">
                  Budget Range
                </label>
                {" "}
                <select id="budgetRange" className="form-select" required defaultValue="">
                  <option value="" disabled>
                    {" "}
                    Select a budget range
                    {" "}
                  </option>
                  <option>
                    Under $1,000
                  </option>
                  <option>
                    $1,000 – $5,000
                  </option>
                  <option>
                    $5,000 – $15,000
                  </option>
                  <option>
                    $15,000+
                  </option>
                  <option>
                    Let's discuss
                  </option>
                </select>
                {" "}
                <i className="fas fa-chevron-down select-icon" />
                {" "}
                <span className="input-line" />
                {" "}
              </div>
              {" "}
              <div className="form-group">
                {" "}
                <textarea id="message" rows={5} required />
                {" "}
                <label htmlFor="message">
                  Your Message
                </label>
                {" "}
                <span className="input-line" />
                {" "}
              </div>
              {" "}
              <button type="submit" className="btn btn-primary btn-submit">
                {" "}
                <span className="btn-text">
                  Send Message
                </span>
                {" "}
                <span className="btn-loader">
                  {" "}
                  <i className="fas fa-spinner fa-spin" />
                  {" "}
                </span>
                {" "}
                <span className="btn-success">
                  {" "}
                  <i className="fas fa-check" />
                  {" "}
                  Sent!
                  {" "}
                </span>
                {" "}
              </button>
              {" "}
            </form>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
