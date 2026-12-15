/** Ranges read as words on the page: "Aug 2022 – Jul 2025" becomes "Aug 2022 to Jul 2025", "2071–2076" becomes "2071-2076". */
export const plain = s => (s || "").replace(/\s[–—]\s/g, " to ").replace(/(\d)[–—](\d)/g, "$1-$2");
