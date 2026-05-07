export const DISCLAIMER_SHORT =
  "This website provides general legal information only and does not offer legal advice. Users should consult a qualified lawyer for legal matters.";

export function DisclaimerBanner() {
  return (
    <div
      role="note"
      className="relative z-30 border-b border-primary/20 bg-primary px-4 py-3 text-center text-sm text-white sm:px-6 lg:px-8 md:text-base"
    >
      <p className="mx-auto max-w-4xl font-medium leading-snug">{DISCLAIMER_SHORT}</p>
    </div>
  );
}
