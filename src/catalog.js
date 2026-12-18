(function (root, factory) {
  const catalog = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = catalog;
  } else {
    root.BookCatalog = catalog;
  }
})(typeof globalThis === "undefined" ? this : globalThis, function () {
  "use strict";

  const FORMATS = new Set(["Papier", "E-book", "Audio"]);
  const STATUSES = new Set(["À lire", "En cours", "Lu", "Mis en pause"]);

  function isValidIsbn(value) {
    const isbn = String(value || "").replace(/[\s-]/g, "").toUpperCase();
    if (!isbn) return true;
    if (/^\d{9}[\dX]$/.test(isbn)) {
      const sum = [...isbn].reduce(
        (total, digit, index) => total + (10 - index) * (digit === "X" ? 10 : Number(digit)),
        0,
      );
      return sum % 11 === 0;
    }
    if (/^\d{13}$/.test(isbn)) {
      const sum = [...isbn].reduce(
        (total, digit, index) => total + Number(digit) * (index % 2 === 0 ? 1 : 3),
        0,
      );
      return sum % 10 === 0;
    }
    return false;
  }

  function normalizeBook(book) {
    const normalized = {
      title: String(book.title || "").trim(),
      author: String(book.author || "").trim(),
      isbn: String(book.isbn || "").trim(),
      format: String(book.format || "").trim(),
      status: String(book.status || "").trim(),
      notes: String(book.notes || "").trim(),
    };
    if (!normalized.title || !normalized.author) {
      throw new Error("Le titre et l’auteur sont obligatoires.");
    }
    if (normalized.isbn && !isValidIsbn(normalized.isbn)) {
      throw new Error("Le numéro ISBN ne semble pas valide.");
    }
    if (!FORMATS.has(normalized.format)) {
      throw new Error("Choisissez Papier, E-book ou Audio.");
    }
    if (!STATUSES.has(normalized.status)) {
      throw new Error("Choisissez un statut de lecture valide.");
    }
    return normalized;
  }

  function searchBooks(books, query) {
    const fold = (value) =>
      String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("fr");
    const needle = fold(query).trim();
    return books.filter((book) =>
      [book.title, book.author, book.isbn, book.format, book.status, book.notes]
        .some((value) => fold(value).includes(needle)),
    );
  }

  function safeCsvValue(value) {
    const text = String(value ?? "");
    const safeText = /^\s*[=+\-@]/.test(text) ? `'${text}` : text;
    return `"${safeText.replace(/"/g, '""')}"`;
  }

  function toCsv(books) {
    const rows = [
      ["Titre", "Auteur", "ISBN", "Format", "Statut", "Notes"],
      ...books.map((book) => [
        book.title,
        book.author,
        book.isbn,
        book.format,
        book.status,
        book.notes,
      ]),
    ];
    return `\uFEFF${rows.map((row) => row.map(safeCsvValue).join(",")).join("\r\n")}\r\n`;
  }

  return { isValidIsbn, normalizeBook, searchBooks, toCsv };
});
