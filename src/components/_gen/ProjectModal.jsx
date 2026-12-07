<div id="projectModal" className="projects_modal" role="dialog" aria-modal="true" aria-labelledby="projectModalTitle" hidden>
  <div className="projects_modal-backdrop">
  </div>
  <div className="projects_modal-dialog">
    <div className="projects_modal-handle" aria-hidden="true">
    </div>
    <button type="button" className="projects_modal-close" aria-label="Close project details">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M18 6L6 18M6 6l12 12" />
      </svg>
    </button>
    <div className="projects_modal-media">
      <img src="" alt="" className="projects_modal-img" />
    </div>
    <div className="projects_modal-scrim" aria-hidden="true">
    </div>
    <div className="projects_modal-body">
      <p className="projects_modal-loc modal_stagger" style={{ "--stagger": "0" }}>
      </p>
      <h3 id="projectModalTitle" className="projects_modal-title modal_stagger" style={{ "--stagger": "1" }}>
      </h3>
      <p className="projects_modal-desc modal_stagger" style={{ "--stagger": "2" }}>
      </p>
      <ul className="projects_modal-specs modal_stagger" style={{ "--stagger": "3" }} aria-label="Project highlights">
      </ul>
      <div className="projects_modal-actions modal_stagger" style={{ "--stagger": "4" }}>
        <a href="#contact" className="projects_modal-cta projects_modal-cta--primary">
          <span className="projects_modal-cta-label">
          </span>
          {" "}
          <svg className="projects_modal-cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </a>
        {" "}
        <button type="button" className="projects_modal-cta projects_modal-cta--ghost">
          Back to showcase
        </button>
      </div>
    </div>
    <div className="projects_modal-thumbs modal_stagger" style={{ "--stagger": "5" }} role="group" aria-label="Project gallery" hidden>
    </div>
  </div>
</div>