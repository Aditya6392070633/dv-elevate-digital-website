const extraFields = [
  ["company", "Organisation"],
  ["phone", "Phone"],
  ["timezone", "Time zone"],
  ["service", "Service"],
  ["budget", "Budget"],
];

export function formatEnquiry(fields) {
  return [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    ...extraFields.filter(([key]) => fields[key]).map(([key, label]) => `${label}: ${fields[key]}`),
    "",
    fields.message,
  ].join("\n");
}
