// HTML pattern uses Unicode sets (the v flag), which requires escaped brackets.
export const phonePattern = String.raw`[+0-9 \(\)\-]{7,25}`;

export function enquiryLinks(
  contact: { email: string; whatsapp: string },
  message: string,
  reservation: boolean,
) {
  const number = contact.whatsapp.replace(/\D/g, "");
  return {
    whatsapp: number
      ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
      : undefined,
    email: contact.email
      ? `mailto:${contact.email}?subject=${encodeURIComponent(reservation ? "Table reservation enquiry" : "Website enquiry")}&body=${encodeURIComponent(message)}`
      : undefined,
  };
}
