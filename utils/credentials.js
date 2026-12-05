export function sortCredentials(credentials) {
  return credentials.toSorted((first, second) =>
    (second.issued || "").localeCompare(first.issued || "") ||
    first.title.localeCompare(second.title)
  );
}

export function collectCredentialSkills(credentials) {
  const bySkill = new Map();

  for (const credential of credentials) {
    for (const skill of credential.skills) {
      const label = skill.trim();
      const key = label.toLowerCase();
      if (!label) continue;

      if (!bySkill.has(key)) bySkill.set(key, { label, evidence: new Map() });
      bySkill.get(key).evidence.set(credential.id, credential);
    }
  }

  return [...bySkill.values()].sort((first, second) => first.label.localeCompare(second.label));
}

export function formatCredentialDate(date) {
  const options = { year: "numeric", timeZone: "UTC" };
  if (date.length >= 7) options.month = "long";
  if (date.length === 10) options.day = "numeric";
  return new Intl.DateTimeFormat("en", options).format(new Date(date));
}
