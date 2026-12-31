export default function Navbar() {
  return (
    <nav className="navbar" id="navbar">
      {" "}
      <div className="nav-container">
        {" "}
        <a href="#" className="logo">
          {" "}
          <span className="logo-bracket">
            {"<"}
          </span>
          {" "}
          <span className="logo-text">
            Fawad Khan
          </span>
          {" "}
          <span className="logo-bracket">
            {"/>"}
          </span>
          {" "}
        </a>
        {" "}
        <div className="nav-links" id="navLinks">
          {" "}
          <a href="#home" className="nav-link active" data-text="Home">
            Home
          </a>
          {" "}
          <a href="#about" className="nav-link" data-text="About">
            About
          </a>
          {" "}
          <a href="#skills" className="nav-link" data-text="Skills">
            Skills
          </a>
          {" "}
          <a href="#projects" className="nav-link" data-text="Projects">
            Projects
          </a>
          {" "}
          <a href="#contact" className="nav-link" data-text="Contact">
            Contact
          </a>
          {" "}
        </div>
        {" "}
        <a href="#contact" className="hire-btn">
          {" "}
          <span>
            Hire Me
          </span>
          {" "}
          <i className="fas fa-arrow-right" />
          {" "}
        </a>
        {" "}
        <button className="menu-toggle" id="menuToggle">
          {" "}
          <span />
          {" "}
          <span />
          {" "}
          <span />
          {" "}
        </button>
        {" "}
      </div>
      {" "}
    </nav>
  );
}
