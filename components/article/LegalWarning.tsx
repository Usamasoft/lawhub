export function LegalWarning() {
  return (
    <aside
      className="mb-8 rounded-2xl border border-amber-200/90 bg-gradient-to-br from-amber-50 to-amber-50/40 px-5 py-4 shadow-sm"
      role="note"
    >
      <p className="font-heading text-sm font-semibold text-amber-900">
        Important — General information only
      </p>
      <p className="mt-1 text-sm leading-relaxed text-amber-900/85">
        This page provides general legal information for learning. It is{" "}
        <strong>not legal advice</strong> and does not replace a qualified
        lawyer in your jurisdiction.
      </p>
    </aside>
  );
}
