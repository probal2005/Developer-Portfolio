/**
 * @typedef {object} Credential
 * @property {string} id Stable, URL-friendly identifier.
 * @property {"certificate" | "badge"} type
 * @property {string} title Official credential title.
 * @property {string} issuer
 * @property {string} [issued] ISO date at the precision supported by the evidence.
 * @property {string} [description]
 * @property {string[]} skills Skills documented by the credential or issuer.
 * @property {string} [verificationUrl] Public issuer verification page.
 * @property {string} [documentUrl] Published, shareable certificate or badge.
 * @property {string} [image] Local thumbnail or badge artwork.
 */

/** @type {Credential[]} */
export const credentials = [];
