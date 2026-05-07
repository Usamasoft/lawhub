/** Nav links — Germany points to EU hub content (same route). */

export const navCountries = [
  { href: "/country/united-states", label: "USA" },
  { href: "/country/united-kingdom", label: "UK" },
  { href: "/country/pakistan", label: "Pakistan" },
  { href: "/country/canada", label: "Canada" },
  { href: "/country/australia", label: "Australia" },
  {
    href: "/country/european-union",
    label: "Germany",
    hint: "EU legal overview",
  },
] as const;

export const navRights = [
  { href: "/rights/employee-rights", label: "Employee Rights" },
  { href: "/rights/tenant-rights", label: "Tenant Rights" },
  { href: "/rights/arrest-rights", label: "Arrest Rights" },
  { href: "/rights/consumer-rights", label: "Consumer Rights" },
] as const;

export const navProcesses = [
  { href: "/process/police-report-basics", label: "Police Complaint" },
  { href: "/process/bail-process-overview", label: "Bail Process" },
  { href: "/process/how-court-cases-work", label: "Court Process" },
  {
    href: "/rights/immigration-rights",
    label: "Immigration Appeals",
    hint: "Immigration rights overview",
  },
] as const;
