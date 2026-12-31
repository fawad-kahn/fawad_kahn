export default function HireModal() {
  return (
    <div className="modal-overlay" id="hireModal">
      {" "}
      <div className="modal">
        {" "}
        <button className="modal-close" id="modalClose">
          {" "}
          <i className="fas fa-times" />
          {" "}
        </button>
        {" "}
        <div className="modal-content">
          {" "}
          <h3>
            Let's Work Together!
          </h3>
          {" "}
          <p>
            Choose how you'd like to connect:
          </p>
          {" "}
          <div className="modal-actions">
            {" "}
            <a href="https://wa.me/923315348543" target="_blank" className="modal-btn whatsapp">
              {" "}
              <i className="fab fa-whatsapp" />
              {" "}
              <span>
                WhatsApp
              </span>
              {" "}
            </a>
            {" "}
            <a href="mailto:ifawadkahn@gmail.com" className="modal-btn email">
              {" "}
              <i className="fas fa-envelope" />
              {" "}
              <span>
                Email
              </span>
              {" "}
            </a>
            {" "}
            <a href="https://www.linkedin.com/in/fawad-kahn/" target="_blank" className="modal-btn linkedin">
              {" "}
              <i className="fab fa-linkedin-in" />
              {" "}
              <span>
                LinkedIn
              </span>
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
  );
}
