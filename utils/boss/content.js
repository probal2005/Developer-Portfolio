import { credentialFields } from "./credentials";

export const editableStyles = {
  color: "Text color",
  backgroundColor: "Background",
  fontFamily: "Font",
  fontSize: "Font size",
  textAlign: "Alignment",
  padding: "Padding",
  margin: "Margin",
  maxWidth: "Maximum width",
  gap: "Gap",
  gridTemplateColumns: "Grid columns",
  borderRadius: "Corner radius",
  order: "Order",
};

export const fonts = ["Arial", "Georgia", "Verdana", "system-ui", "monospace"];

export function safeUrl(value, image = false) {
  if (typeof value !== "string" || /[\\\s]/.test(value)) return false;
  if (/^\/(?!\/)/.test(value)) return true;
  if (!image && value.startsWith("#")) return true;
  try {
    const url = new URL(value);
    return !url.username && !url.password && (url.protocol === "https:" || (!image && ["mailto:", "tel:"].includes(url.protocol)));
  } catch {
    return false;
  }
}

export function safeStyle(name, value) {
  if (typeof value !== "string" || value.length > 80) return false;
  if (value === "") return Object.hasOwn(editableStyles, name);
  switch (name) {
    case "color":
    case "backgroundColor": return /^#[\da-f]{6}$/i.test(value);
    case "fontFamily": return fonts.includes(value);
    case "textAlign": return ["left", "center", "right"].includes(value);
    case "gridTemplateColumns": return /^repeat\([1-6], minmax\(0, 1fr\)\)$/.test(value);
    case "order": return /^-?\d{1,2}$/.test(value);
    case "fontSize":
    case "padding":
    case "margin":
    case "maxWidth":
    case "gap":
    case "borderRadius": return /^(?:0|\d{1,4}(?:\.\d{1,2})?(?:px|rem|em|%))$/.test(value);
    default: return false;
  }
}

export function validEdits(edits) {
  return Array.isArray(edits) && edits.length <= 3000 && edits.every((edit) => {
    if (!edit || typeof edit !== "object" || typeof edit.page !== "string"
      || !/^\/(?:[\w-]+\/)*[\w-]*$/.test(edit.page)
      || typeof edit.target !== "string" || edit.target.length > 500
      || typeof edit.original !== "string" || edit.original.length > 12000
      || typeof edit.value !== "string" || edit.value.length > 12000) return false;

    if (edit.field === "credential") {
      if (edit.page !== "/credentials" || !/^[a-z0-9-]{1,160}$/.test(edit.target)) return false;
      if (edit.value === "") return true;
      try {
        const record = JSON.parse(edit.value);
        return record.id === edit.target && ["certificate", "badge"].includes(record.type)
          && ["title", "issuer", "kind", "topic"].every((field) => record[field]?.trim())
          && Object.entries(record).every(([key, value]) => {
            if (key === "skills") return Array.isArray(value) && value.length <= 60 && value.every((skill) => typeof skill === "string" && skill.length <= 120);
            if (["id", "type"].includes(key)) return true;
            if (!Object.hasOwn(credentialFields, key) || typeof value !== "string" || value.length > 6000) return false;
            if (["image", "artwork", "documentUrl", "verificationUrl"].includes(key)) return safeUrl(value, key === "image" || key === "artwork");
            if (["issued", "expires"].includes(key)) return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value));
            return true;
          }) && Array.isArray(record.skills);
      } catch {
        return false;
      }
    }
    if (edit.field === "text") return true;
    if (edit.field === "href" || edit.field === "src") return safeUrl(edit.value, edit.field === "src");
    if (edit.field === "hidden") return ["true", ""].includes(edit.value);
    return safeStyle(edit.field, edit.value);
  });
}
