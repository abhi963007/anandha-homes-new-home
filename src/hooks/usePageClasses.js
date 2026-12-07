import { useLayoutEffect } from "react";

/**
 * Sets the <html> classes a page needs (they used to be hard-coded per static HTML file)
 * and removes them on leave so routes never inherit each other's state.
 */
export default function usePageClasses(classes) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const list = classes.split(" ").filter(Boolean);
    root.classList.add(...list);
    return () => root.classList.remove(...list);
  }, [classes]);
}
