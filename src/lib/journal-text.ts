export function restoreJournalPunctuation(text: string) {
  return text
    .replace(/\s�\s/g, " — ")
    .replace(/(?<=\d)�(?=\d)/g, "–")
    .replace(/(^|\s)�(?=\S)/g, "$1“")
    .replace(/�(?=$|[\s.,!?;:])/g, "”")
    .replaceAll("�", "’");
}
