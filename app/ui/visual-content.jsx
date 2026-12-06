"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { editableStyles, validEdits } from "@/utils/boss/content";
import { applyEdits, describeElement } from "@/utils/boss/dom";

export default function VisualContent() {
  const path = usePathname();

  useEffect(() => {
    if (path.startsWith("/for-boss")) return;
    const embedded = window.parent !== window && new URLSearchParams(location.search).has("boss-preview");
    let edits = [];
    let stopped = false;
    let scheduled = 0;
    let selected;
    let preview = false;

    function refresh() {
      cancelAnimationFrame(scheduled);
      scheduled = requestAnimationFrame(() => applyEdits(edits, path));
    }

    function select(element) {
      selected?.removeAttribute("data-boss-selected");
      selected = element;
      element.setAttribute("data-boss-selected", "");
      window.parent.postMessage({
        type: "boss-selection",
        selection: { ...describeElement(element, path, Object.keys(editableStyles)), credentialId: element.closest("article.credential-card")?.id.slice(11) },
      }, location.origin);
    }

    function notify() {
      window.dispatchEvent(new CustomEvent("portfolio:content", { detail: edits }));
    }

    function receive(event) {
      if (event.origin !== location.origin || event.source !== window.parent) return;
      if (event.data?.type === "boss-draft" && validEdits(event.data.edits)) {
        applyEdits(event.data.edits, path, edits);
        edits = event.data.edits;
        notify();
      }
      if (event.data?.type === "boss-mode") {
        preview = event.data.preview === true;
        document.body.toggleAttribute("data-boss-viewer", preview);
        if (preview) {
          selected?.removeAttribute("data-boss-selected");
          selected = undefined;
        }
      }
      if (!preview && event.data?.type === "boss-page-style") select(document.body);
      if (!preview && event.data?.type === "boss-select-parent" && selected?.parentElement?.closest(".site-header, main, .site-footer")) select(selected.parentElement);
    }

    function click(event) {
      const target = event.target.closest(".site-header *, #main-content *, .site-footer *");
      if (!target) return;
      if (preview) {
        const link = target.closest("a[href]");
        if (!link) return;
        const url = new URL(link.href, location.href);
        if (url.origin === location.origin && url.pathname === path && url.hash) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        if (url.origin === location.origin && !/^\/(for-boss|api)(?:\/|$)/.test(url.pathname) && !link.hasAttribute("download")) {
          window.parent.postMessage({ type: "boss-navigate", path: url.pathname, fragment: url.hash }, location.origin);
        } else if (["https:", "mailto:", "tel:"].includes(url.protocol)) {
          window.open(url.href, "_blank", "noopener,noreferrer");
        }
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      const element = target.closest(".credential-media, .credential-media-placeholder")?.querySelector("img")
        || target.closest("img, a[href], h1, h2, h3, h4, p, li, button, label, time") || target;
      select(element);
    }

    function useEditedLink(event) {
      if (event.target.closest("a[data-boss-link-edited]")) event.stopPropagation();
    }

    function prevent(event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (preview) window.parent.postMessage({ type: "boss-form-preview" }, location.origin);
    }

    if (embedded) {
      document.body.dataset.bossPreview = "";
      window.addEventListener("message", receive);
      document.addEventListener("click", click, true);
      document.addEventListener("submit", prevent, true);
      window.parent.postMessage({ type: "boss-ready" }, location.origin);
    } else {
      document.addEventListener("click", useEditedLink, true);
      fetch("/api/boss/content", { cache: "no-store" }).then((response) => response.json()).then((data) => {
        if (!stopped && validEdits(data.edits)) {
          edits = data.edits;
          notify();
          refresh();
        }
      }).catch(() => {});
    }

    const observer = new MutationObserver(refresh);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => {
      stopped = true;
      observer.disconnect();
      applyEdits([], path, edits);
      cancelAnimationFrame(scheduled);
      selected?.removeAttribute("data-boss-selected");
      if (embedded) {
        delete document.body.dataset.bossPreview;
        delete document.body.dataset.bossViewer;
        window.removeEventListener("message", receive);
        document.removeEventListener("click", click, true);
        document.removeEventListener("submit", prevent, true);
      } else {
        document.removeEventListener("click", useEditedLink, true);
      }
    };
  }, [path]);

  return null;
}
