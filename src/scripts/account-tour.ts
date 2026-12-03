import { setupAlderBendChoices } from "./alder-bend-play";

class AccountTour extends HTMLElement {
  private listeners?: AbortController;

  connectedCallback() {
    const chapters = [...this.querySelectorAll<HTMLElement>(".chapter[id]")];
    const links = this.querySelectorAll<HTMLAnchorElement>(".timeline a[href^='#']");
    const controls = this.querySelector<HTMLElement>("[data-tour-controls]");
    const previous = this.querySelector<HTMLButtonElement>("[data-tour-prev]");
    const next = this.querySelector<HTMLButtonElement>("[data-tour-next]");
    const status = this.querySelector<HTMLElement>("[data-tour-status]");
    if (!chapters.length || !controls || !previous || !next || !status) return;
    const panel = controls.parentElement ?? controls;

    this.listeners = new AbortController();
    const { signal } = this.listeners;
    let current = 0;

    const show = (index: number) => {
      const active = document.activeElement;
      const leavingChapter = current !== index && chapters[current].contains(active);
      current = index;
      const chapter = chapters[current];
      for (const item of chapters) item.hidden = item !== chapter;
      for (const link of links) {
        if (link.hash === "#" + chapter.id) link.setAttribute("aria-current", "step");
        else link.removeAttribute("aria-current");
      }
      previous.disabled = current === 0;
      next.disabled = current === chapters.length - 1;
      const label = chapter.querySelector(".module-name")?.textContent?.trim() ?? "";
      const progress = `Step ${current + 1} of ${chapters.length} · ${label}`;
      if (status.textContent !== progress) status.textContent = progress;

      // A hidden chapter or newly disabled button can no longer hold keyboard focus.
      if (leavingChapter || (active === previous && previous.disabled) || (active === next && next.disabled)) {
        (next.disabled ? previous : next).focus({ preventScroll: true });
      }
    };

    const align = (target: Element) => target.scrollIntoView({ block: "start", behavior: "instant" });
    const followLocation = () => {
      if (!location.hash) {
        show(0);
        return;
      }
      let id: string;
      try {
        id = decodeURIComponent(location.hash.slice(1));
      } catch {
        return;
      }
      const target = document.getElementById(id);
      const index = chapters.findIndex((chapter) => chapter.contains(target));
      if (!target || index < 0) return;
      show(index);
      align(target === chapters[index] ? panel : target);
    };

    const stepTo = (index: number) => {
      const hash = "#" + chapters[index].id;
      if (location.hash !== hash) history.pushState(history.state, "", hash);
      show(index);
      align(panel);
    };

    previous.addEventListener("click", () => stepTo(current - 1), { signal });
    next.addEventListener("click", () => stepTo(current + 1), { signal });
    // The start and closeout links in the page introduction also enter the tour.
    document.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href^='#']") : null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const index = chapters.findIndex((chapter) => link.hash === "#" + chapter.id);
      if (index < 0) return;
      event.preventDefault();
      stepTo(index);
      (next.disabled ? previous : next).focus({ preventScroll: true });
    }, { signal });
    window.addEventListener("hashchange", followLocation, { signal });

    setupAlderBendChoices(this, chapters, signal, (index) => {
      stepTo(index);
      (next.disabled ? previous : next).focus({ preventScroll: true });
    });

    controls.hidden = false;
    this.setAttribute("data-enhanced", "");
    show(0);
    followLocation();
  }

  disconnectedCallback() {
    this.listeners?.abort();
  }
}

if (!customElements.get("account-tour")) customElements.define("account-tour", AccountTour);
