"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { isValidIsbn, normalizeBook, searchBooks, toCsv } = require("../src/catalog.js");

test("validates ISBN-10, ISBN-13 and optional blank ISBN values", () => {
  assert.equal(isValidIsbn("0-306-40615-2"), true);
  assert.equal(isValidIsbn("978-0-306-40615-7"), true);
  assert.equal(isValidIsbn("9780306406158"), false);
  assert.equal(isValidIsbn(""), true);
});

test("normalizes the entry and requires title, author, format and status", () => {
  assert.deepEqual(
    normalizeBook({
      title: "  Livre test ",
      author: " Auteur ",
      isbn: "9780306406157",
      format: "E-book",
      status: "En cours",
      notes: "",
    }),
    {
      title: "Livre test",
      author: "Auteur",
      isbn: "9780306406157",
      format: "E-book",
      status: "En cours",
      notes: "",
    },
  );
  assert.throws(
    () => normalizeBook({ title: "Livre", author: "Auteur", isbn: "123", format: "Papier", status: "Lu" }),
    /ISBN/,
  );
});

test("searches author and title without case or accent sensitivity", () => {
  const books = [
    { title: "Étoiles du soir", author: "Anaïs Martin", format: "Papier" },
    { title: "Guide pratique", author: "Paul Durand", format: "E-book" },
  ];
  assert.deepEqual(searchBooks(books, "ANAIS"), [books[0]]);
  assert.deepEqual(searchBooks(books, "ETOILES"), [books[0]]);
});

test("exports UTF-8 CSV and neutralizes spreadsheet formulas", () => {
  const csv = toCsv([
    { title: '=HYPERLINK("x","y")', author: "Auteur", isbn: "", format: "Papier", status: "À lire", notes: "" },
  ]);
  assert.ok(csv.startsWith("\uFEFF"));
  assert.match(csv, /"'=HYPERLINK\(""x"",""y""\)"/);
});
