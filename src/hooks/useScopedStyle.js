import { useLayoutEffect } from "react";

/**
 * Injects a page-specific stylesheet while the page is mounted and removes it on leave,
 * so CSS written for one page never leaks into another (each page keeps its original cascade).
 */
export default function useScopedStyle(css, id) {
  useLayoutEffect(() => {
    const el = document.createElement("style");
    el.setAttribute("data-scope", id);
    el.textContent = css;
    document.head.appendChild(el);
    return () => el.remove();
  }, [css, id]);
}
