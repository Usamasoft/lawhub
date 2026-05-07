export const DISCLAIMER_SHORT =
  "This website provides general legal information only and does not offer legal advice. Users should consult a qualified lawyer for legal matters.";

export function DisclaimerBanner() {
  return (
    <div
      role="note"
      className="bg-primary text-white text-sm md:text-base py-3 px-4 text-center font-sans"
    >
      {DISCLAIMER_SHORT}
    </div>
  );
}
