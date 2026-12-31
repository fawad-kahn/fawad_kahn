export default function About() {
  return (
    <section className="about" id="about">
      {" "}
      <div className="section-bg">
        {" "}
        <div className="about-glow" />
        {" "}
      </div>
      {" "}
      <div className="container">
        {" "}
        <div className="section-header" data-aos="fade-up">
          {" "}
          <span className="section-tag">
            About Me
          </span>
          {" "}
          <h2 className="section-title">
            Who I
            {" "}
            <span className="highlight">
              Am
            </span>
          </h2>
          {" "}
          <p className="section-desc">
            {" "}
            Passionate about creating beautiful, functional web experiences
            {" "}
          </p>
          {" "}
        </div>
        {" "}
        <div className="about-content">
          {" "}
          <div className="about-image" data-aos="fade-right">
            {" "}
            <div className="about-img-wrapper">
              {" "}
              <img src="./professional pic.jpg" alt="Fawad Khan" />
              {" "}
              <div className="experience-badge">
                {" "}
                <span className="exp-number">
                  1.5+
                </span>
                {" "}
                <span className="exp-text">
                  Years of
                  <br />
                  Experience
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className="about-text" data-aos="fade-left">
            {" "}
            <h3>
              I'm Fawad Khan, a Full Stack Developer based in Pakistan
            </h3>
            {" "}
            <p>
              {" "}
              I'm a Full Stack MERN Developer passionate about building complete web applications that solve real-world problems. I develop responsive user interfaces with React and build powerful backend APIs using Node.js and Express.js.
              {" "}
            </p>
            {" "}
            <p>
              {" "}
              I have experience working with MongoDB, authentication systems, REST APIs, JWT, cloud deployment, Git, and modern development workflows. I enjoy writing clean, scalable, and maintainable code while focusing on performance, security, and user experience.
              {" "}
            </p>
            {" "}
            <div className="about-stats">
              {" "}
              <div className="stat-item">
                {" "}
                <span className="stat-number" data-count="8">
                  0
                </span>
                {" "}
                <span className="stat-label">
                  Projects Completed
                </span>
                {" "}
              </div>
              {" "}
              <div className="stat-item">
                {" "}
                <span className="stat-number" data-count="15">
                  0
                </span>
                {" "}
                <span className="stat-label">
                  Happy Clients
                </span>
                {" "}
              </div>
              {" "}
              <div className="stat-item">
                {" "}
                <span className="stat-number" data-count="100">
                  0
                </span>
                {" "}
                <span className="stat-label">
                  % Satisfaction
                </span>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="about-actions">
              {" "}
              <a href="#contact" className="btn btn-primary">
                {" "}
                <span>
                  Work With Me
                </span>
                {" "}
                <i className="fas fa-handshake" />
                {" "}
              </a>
              {" "}
              <a href="./Fawad_Khan_CV.pdf" className="btn btn-outline" download="">
                {" "}
                <span>
                  Download CV
                </span>
                {" "}
                <i className="fas fa-download" />
                {" "}
              </a>
              {" "}
            </div>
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
