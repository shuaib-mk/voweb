import { useEffect } from "react";

// Only hide an element after the observer has registered it. Static exports and
// browsers without IntersectionObserver therefore always show their content.
export function useMotionReveals(enabled = true) {
  useEffect(() => {
    if (!enabled || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.removeAttribute("data-motion-pending");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -35px 0px", threshold: 0.01 });
    const seen = new WeakSet();
    const register = (element) => {
      if (seen.has(element)) return;
      seen.add(element);
      if (element.getBoundingClientRect().top < window.innerHeight - 35) return;
      element.setAttribute("data-motion-pending", "");
      observer.observe(element);
    };
    const scan = (node) => {
      if (!(node instanceof Element)) return;
      if (node.matches(".motion-reveal, [data-motion-reveal]")) register(node);
      node.querySelectorAll(".motion-reveal, [data-motion-reveal]").forEach(register);
    };
    scan(document.body);
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) scan(node);
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
      document.querySelectorAll("[data-motion-pending]").forEach((element) => element.removeAttribute("data-motion-pending"));
    };
  }, [enabled]);
}
