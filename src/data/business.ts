// Facts about the business that must be CONFIRMED BY LUKE before they appear.
// Anything left empty (null / '' / false) is hidden on the site automatically.
// Publishing a wrong licence number, membership or company name can cause
// legal trouble, so only fill these in from Luke's own answers.
export const BUSINESS = {
  /** Registered business name for the footer, e.g. 'JonesBuilt Pty Ltd'. Empty = just "JonesBuilt". */
  legalName: '',
  abn: '',
  /** SA builder's licence number, e.g. 'BLD 123456'. Empty = no licence badge/stat. */
  licenceNumber: '',
  hiaMember: false,
  /** Whole number, e.g. 15 shows "15+". null = hidden. */
  yearsExperience: null as number | null,
  /** Whole number, e.g. 100 shows "100+". null = hidden. */
  projectsCompleted: null as number | null,
};
