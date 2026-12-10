import { inject, track } from "@vercel/analytics";
import { injectSpeedInsights } from "@vercel/speed-insights";
import { safeAttribution } from "../data/attribution";

const { pagePath, viewKind, contentId } = document.body.dataset;
if (import.meta.env.PROD && pagePath) {
  const query = new URLSearchParams(location.search);
  const storageKey = "portfolio-campaign";
  let attribution = safeAttribution(query);
  try {
    if (Array.from(query.keys()).some(key => key.startsWith("utm_"))) {
      sessionStorage.setItem(storageKey, new URLSearchParams(attribution).toString());
    } else {
      attribution = safeAttribution(new URLSearchParams(sessionStorage.getItem(storageKey) ?? ""));
    }
  } catch { /* The page and current-link attribution also work with storage disabled. */ }

  const cleanUrl = new URL(pagePath, location.origin);
  for (const [key, value] of Object.entries(attribution)) cleanUrl.searchParams.set(key, value);
  inject({ framework: "astro", mode: "production", beforeSend: event => ({ ...event, url: cleanUrl.href }) });
  injectSpeedInsights({ framework: "astro", route: pagePath, beforeSend: event => ({ ...event, url: new URL(pagePath, location.origin).href }) });

  const event = (name: string, details: Record<string, string> = {}) => {
    track(name, { page: pagePath, ...attribution, ...details });
  };
  if (viewKind && contentId) event(viewKind, { content: contentId });

  document.addEventListener("click", e => {
    if (!(e.target instanceof Element)) return;
    const link = e.target.closest<HTMLAnchorElement>("a[href]");
    if (link) {
      const { protocol, hostname, pathname } = new URL(link.href);
      if (link.hasAttribute("download")) event("Resume download");
      else if (protocol === "mailto:" || protocol === "tel:") event("Contact click", { channel: protocol === "mailto:" ? "email" : "phone" });
      else if (link.dataset.social) event("Social profile click", { channel: link.dataset.social });
      else if (hostname === "atlas-beren-agent-console.vercel.app") event("Demo interaction", { action: "open external demo", demo: pathname.split("/").filter(Boolean).pop() ?? "console" });
      else if (pathname === "/abs-tooling/account-walkthrough" && pagePath !== pathname) event("Demo interaction", { action: "open walkthrough" });
    } else if (e.target.closest("[data-tour-next], [data-tour-prev]")) event("Demo interaction", { action: "navigate walkthrough" });
  });
  document.addEventListener("change", e => {
    if (!(e.target instanceof HTMLInputElement)) return;
    if (e.target.closest("[data-scenario-options]")) event("Demo interaction", { action: "choose scenario" });
    else if (e.target.matches('[name="console-view"], .view-options input')) event("Demo interaction", { action: "inspect screenshot" });
  });
}
