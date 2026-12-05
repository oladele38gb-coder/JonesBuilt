// One place for contact details. Change them here and the whole site updates.
export const CONTACT = {
  phoneDisplay: '+61 498 975 768',
  phoneHref: 'tel:+61498975768',
  // TODO: confirm this inbox exists before going live.
  email: 'build@jonesbuilt.com.au',
  instagram: '@jonesbuiltsa',
  instagramUrl: 'https://instagram.com/jonesbuiltsa',
};

export const mailHref = (subject = 'Project enquiry – JonesBuilt') =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;
