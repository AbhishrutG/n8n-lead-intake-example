/**
 * Lead intake cleaner (n8n Code node, mode: "Run Once for All Items")
 *
 * Input : items from a Webhook node, each holding a form submission
 *         { name, email, phone, message }
 * Output: one item per submission with cleaned fields and a status
 *         "valid" or "invalid" (the reasons are listed in `errors`)
 * Note  : duplicate checking happens afterwards in PostgreSQL (see queries.sql)
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Trim the text and collapse repeated spaces into one
function cleanText(value) {
  return String(value ?? '').trim().replace(/\s+/g, ' ');
}

// Keep digits and a leading "+", drop spaces, dashes and brackets
function cleanPhone(value) {
  const raw = String(value ?? '').trim();
  const digits = raw.replace(/\D/g, '');
  return raw.startsWith('+') ? `+${digits}` : digits;
}

return $input.all().map((item) => {
  const input = item.json;
  const errors = [];

  const name = cleanText(input.name);
  const email = cleanText(input.email).toLowerCase();
  const phone = cleanPhone(input.phone);
  const message = cleanText(input.message);

  if (!name) errors.push('name is missing');
  if (!EMAIL_PATTERN.test(email)) errors.push('email is not valid');
  if (phone && phone.replace('+', '').length < 8) errors.push('phone is too short');

  return {
    json: {
      name,
      email,
      phone,
      message,
      status: errors.length ? 'invalid' : 'valid',
      errors,
    },
  };
});
