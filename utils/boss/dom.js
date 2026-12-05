const pageRoot = ".site-header, #main-content, .site-footer";
const originals = new WeakMap();

function targetFor(element) {
  if (element.id && document.getElementById(element.id) === element) return "#" + CSS.escape(element.id);
  if (element === document.body) return "body";
  const siblings = [...element.parentElement.children].filter((sibling) => sibling.localName === element.localName);
  return `${targetFor(element.parentElement)} > ${element.localName}:nth-of-type(${siblings.indexOf(element) + 1})`;
}

const textNodes = (element) => [...element.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE);
const cssName = (name) => name.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase());

function currentValue(element, field, node) {
  if (field === "text") return node.data;
  if (field === "src" || field === "href") return element.getAttribute(field) || "";
  if (field === "hidden") return element.hasAttribute("data-boss-hidden") ? "true" : "";
  return element.style.getPropertyValue(cssName(field));
}

function originalValue(element, field, node) {
  return originals.get(node || element)?.get(field)?.original ?? currentValue(element, field, node);
}

export function describeElement(element, page, styleNames) {
  const target = targetFor(element);
  const record = (field, node, suffix = "") => ({
    page, target: target + suffix, field, original: originalValue(element, field, node),
    value: currentValue(element, field, node),
  });
  const fields = textNodes(element).flatMap((node, index) => {
    const field = record("text", node, `|${index}`);
    return field.original.trim() ? [field] : [];
  });
  if (element.matches("img")) fields.push(record("src"));
  if (element.matches("a[href]")) fields.push(record("href"));
  if (element !== document.body) fields.push(record("hidden"));
  fields.push(...styleNames.map((field) => record(field)));
  return { label: element.getAttribute("aria-label") || element.localName, fields };
}

function writeValue(element, field, value, node, saved) {
  if (field === "text") {
    node.data = value;
  } else if (field === "src") {
    if (saved && value === saved.original) {
      if (saved.srcset !== null) element.setAttribute("srcset", saved.srcset);
      element.removeAttribute("data-boss-image-src");
    } else {
      element.removeAttribute("srcset");
      element.setAttribute("data-boss-image-src", value);
    }
    element.setAttribute("src", value);
  } else if (field === "href") {
    element.setAttribute("href", value);
    element.toggleAttribute("data-boss-link-edited", value !== saved?.original);
  } else if (field === "hidden") {
    element.toggleAttribute("data-boss-hidden", value === "true");
  } else {
    element.style.setProperty(cssName(field), value);
  }
}

export function applyEdits(edits, page, previous = []) {
  const active = edits.filter((item) => item.page === page && item.field !== "credential");
  const keys = new Set(active.map((item) => `${item.target}\n${item.field}`));
  const undone = previous.filter((item) => item.page === page && item.field !== "credential" && !keys.has(`${item.target}\n${item.field}`));
  for (const edit of [...undone.map((item) => ({ ...item, value: item.original })), ...active]) {
    const [selector, index] = edit.target.split("|");
    let element;
    try { element = document.querySelector(selector); } catch { continue; }
    if (!element || (element !== document.body && !element.closest(pageRoot))) continue;
    if (edit.field === "src" && !element.matches("img")) continue;
    if (edit.field === "href" && !element.matches("a[href]")) continue;
    const node = edit.field === "text" ? textNodes(element)[Number(index)] : undefined;
    if (edit.field === "text" && !node) continue;
    const resource = node || element;
    const values = originals.get(resource) || new Map();
    const saved = values.get(edit.field);
    const current = currentValue(element, edit.field, node);
    if ((saved?.original ?? current) !== edit.original || current === edit.value) continue;
    const original = saved || { original: current, srcset: element.getAttribute("srcset") };
    values.set(edit.field, original);
    originals.set(resource, values);
    writeValue(element, edit.field, edit.value, node, original);
  }
}
