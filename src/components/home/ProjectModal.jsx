import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { MODAL_PROJECT_MEDIA } from "../../data/projectMedia";

const ModalContext = createContext({ openDetail: () => {} });
export const useProjectModal = () => useContext(ModalContext);

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Provides `openDetail(data, triggerEl)` to any component and renders the pop-up itself. */
export function ProjectModalProvider({ children }) {
  const [visible, setVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [data, setData] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [switching, setSwitching] = useState(false);
  const [shown, setShown] = useState({ src: "", alt: "" });

  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastTrigger = useRef(null);
  const closeTimer = useRef(0);
  const switchTimer = useRef(0);
  const state = useRef({});
  state.current = { visible, isClosing };

  const showPhoto = useCallback((photo, animate) => {
    if (!photo) return;
    if (animate && !reducedMotion()) {
      setSwitching(true);
      window.clearTimeout(switchTimer.current);
      switchTimer.current = window.setTimeout(() => {
        setShown({ src: photo.src || "", alt: photo.alt || "" });
        setSwitching(false);
      }, 90);
    } else {
      setShown({ src: photo.src || "", alt: photo.alt || "" });
    }
  }, []);

  const openDetail = useCallback(
    (d, triggerEl) => {
      window.clearTimeout(closeTimer.current);
      lastTrigger.current = triggerEl || null;
      const key = (d.title || "").trim().toLowerCase();
      const mapped = MODAL_PROJECT_MEDIA[key];
      const photos =
        Array.isArray(d.photos) && d.photos.length
          ? d.photos
          : mapped && mapped.length
            ? mapped
            : [{ src: d.imgSrc || "", alt: d.imgAlt || d.title || "", pos: d.imgPos || "50% 25%" }];
      setData(d);
      setGallery(photos);
      setPhotoIdx(0);
      setSwitching(false);
      setShown({ src: photos[0].src || "", alt: photos[0].alt || "" });
      setIsClosing(false);
      setIsOpen(false);
      setVisible(true);
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      if (reducedMotion()) {
        setIsOpen(true);
      } else {
        window.requestAnimationFrame(() => window.requestAnimationFrame(() => setIsOpen(true)));
      }
    },
    [],
  );

  const finalizeClose = useCallback(() => {
    setVisible(false);
    setIsClosing(false);
    setIsOpen(false);
    if (dialogRef.current) dialogRef.current.style.transform = "";
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    const t = lastTrigger.current;
    if (t && typeof t.focus === "function") t.focus({ preventScroll: true });
  }, []);

  const close = useCallback(() => {
    const { visible: v, isClosing: c } = state.current;
    if (!v || c) return;
    window.clearTimeout(closeTimer.current);
    setIsOpen(false);
    if (dialogRef.current) {
      dialogRef.current.style.transform = "";
      dialogRef.current.classList.remove("is-dragging");
    }
    if (reducedMotion()) {
      finalizeClose();
      return;
    }
    setIsClosing(true);
    closeTimer.current = window.setTimeout(finalizeClose, 250);
  }, [finalizeClose]);

  /* reset scroll + move focus to the close button each time it opens */
  useEffect(() => {
    if (!visible) return;
    if (dialogRef.current) {
      dialogRef.current.scrollTop = 0;
      dialogRef.current.style.transform = "";
      dialogRef.current.classList.remove("is-dragging");
    }
    if (closeBtnRef.current) closeBtnRef.current.focus({ preventScroll: true });
  }, [visible, data]);

  /* Escape closes, Tab stays inside the dialog */
  useEffect(() => {
    const onKey = (e) => {
      const dialog = dialogRef.current;
      if (!state.current.visible || !dialog) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === "Tab") {
        const focusables = Array.from(
          dialog.querySelectorAll(
            'button:not([disabled]):not([hidden]), a[href]:not([hidden]), [tabindex]:not([tabindex="-1"]):not([hidden])',
          ),
        ).filter((el) => {
          if (el.closest("[hidden]")) return false;
          const cs = window.getComputedStyle(el);
          return cs.display !== "none" && cs.visibility !== "hidden";
        });
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !dialog.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialog.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close]);

  /* swipe the sheet down to dismiss (phones) */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let swiping = false;
    let tracking = false;
    const onStart = (e) => {
      if (
        window.innerWidth >= 768 ||
        e.touches.length !== 1 ||
        dialog.scrollTop > 2 ||
        e.target.closest(".projects_modal-thumbs")
      ) {
        tracking = false;
        return;
      }
      tracking = true;
      swiping = false;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startTime = Date.now();
    };
    const onMove = (e) => {
      if (!tracking || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      if (!swiping) {
        if (Math.abs(dy) < 8 && Math.abs(dx) < 8) return;
        if (dy > 0 && dy > Math.abs(dx) && dialog.scrollTop <= 0) {
          swiping = true;
          dialog.classList.add("is-dragging");
        } else {
          tracking = false;
          return;
        }
      }
      if (dy > 0) {
        e.preventDefault();
        if (!reducedMotion()) dialog.style.transform = `translateY(${Math.min(dy * 0.72, 260)}px)`;
      }
    };
    const onEnd = (e) => {
      if (!tracking) return;
      tracking = false;
      dialog.classList.remove("is-dragging");
      if (!swiping) return;
      swiping = false;
      const endY = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY : startY;
      const dy = endY - startY;
      const velocity = dy / Math.max(1, Date.now() - startTime);
      if (dy > 90 || velocity > 0.55) close();
      else dialog.style.transform = "";
    };
    dialog.addEventListener("touchstart", onStart, { passive: true });
    dialog.addEventListener("touchmove", onMove, { passive: false });
    dialog.addEventListener("touchend", onEnd, { passive: true });
    dialog.addEventListener("touchcancel", onEnd, { passive: true });
    return () => {
      dialog.removeEventListener("touchstart", onStart);
      dialog.removeEventListener("touchmove", onMove);
      dialog.removeEventListener("touchend", onEnd);
      dialog.removeEventListener("touchcancel", onEnd);
    };
  }, [close]);

  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(switchTimer.current);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    },
    [],
  );

  const ctx = useMemo(() => ({ openDetail }), [openDetail]);

  const url = (data && data.url) || "";
  const isExternal = /^https?:\/\//i.test(url);
  const label = ((data && data.urlLabel) || "Visit Website").replace(/\s*[↗→]+$/, "");
  const specs = ((data && data.specs) || "").split("|").filter(Boolean);
  const pos = (gallery[photoIdx] && gallery[photoIdx].pos) || "50% 25%";

  return (
    <ModalContext.Provider value={ctx}>
      {children}
      <div
        id="projectModal"
        className={"projects_modal" + (isOpen ? " is-open" : "") + (isClosing ? " is-closing" : "")}
        role="dialog"
        aria-modal="true"
        aria-labelledby="projectModalTitle"
        hidden={!visible}
      >
        <div className="projects_modal-backdrop" onClick={close}></div>
        <div className="projects_modal-dialog" ref={dialogRef}>
          <div className="projects_modal-handle" aria-hidden="true"></div>
          <button type="button" className="projects_modal-close" aria-label="Close project details" ref={closeBtnRef} onClick={close}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <div className="projects_modal-media" style={{ "--modal-img-pos": pos }}>
            <img src={shown.src || undefined} alt={shown.alt} className={"projects_modal-img" + (switching ? " is-switching" : "")} />
          </div>
          <div className="projects_modal-scrim" aria-hidden="true"></div>
          <div className="projects_modal-body">
            <p className="projects_modal-loc modal_stagger" style={{ "--stagger": "0" }}>
              {data ? data.loc : ""}
            </p>
            <h3 id="projectModalTitle" className="projects_modal-title modal_stagger" style={{ "--stagger": "1" }}>
              {data ? data.title : ""}
            </h3>
            <p className="projects_modal-desc modal_stagger" style={{ "--stagger": "2" }}>
              {data ? data.desc : ""}
            </p>
            <ul className="projects_modal-specs modal_stagger" style={{ "--stagger": "3" }} aria-label="Project highlights">
              {specs.map((spec) => (
                <li className="projects_modal-spec" key={spec}>
                  {spec.trim()}
                </li>
              ))}
            </ul>
            <div className="projects_modal-actions modal_stagger" style={{ "--stagger": "4" }}>
              <a
                href={url || "#contact"}
                className="projects_modal-cta projects_modal-cta--primary"
                hidden={!url}
                {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                onClick={() => {
                  if (url.startsWith("#")) close();
                }}
              >
                <span className="projects_modal-cta-label">{label}</span>{" "}
                <svg className="projects_modal-cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>{" "}
              <button type="button" className="projects_modal-cta projects_modal-cta--ghost" onClick={close}>
                Back to showcase
              </button>
            </div>
          </div>
          <div className="projects_modal-thumbs modal_stagger" style={{ "--stagger": "5" }} role="group" aria-label="Project gallery" hidden={gallery.length <= 1}>
            {gallery.length > 1 &&
              gallery.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  className={"projects_modal-thumb" + (idx === photoIdx ? " is-active" : "")}
                  aria-label={`View ${(data && data.title) || "project"} photo ${idx + 1} of ${gallery.length}`}
                  aria-pressed={idx === photoIdx}
                  onClick={() => {
                    if (idx === photoIdx) return;
                    setPhotoIdx(idx);
                    showPhoto(photo, true);
                  }}
                >
                  <img src={photo.src} alt="" loading="lazy" />
                </button>
              ))}
          </div>
        </div>
      </div>
    </ModalContext.Provider>
  );
}
