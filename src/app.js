"use strict";

const form = document.querySelector("#book-form");
const search = document.querySelector("#search");
const list = document.querySelector("#book-list");
const statusMessage = document.querySelector("#status");
const exportButton = document.querySelector("#export-csv");
const books = [];

function renderBooks() {
  list.replaceChildren();
  const visible = BookCatalog.searchBooks(books, search.value);
  exportButton.disabled = books.length === 0;

  if (!visible.length) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = books.length
      ? "Aucun livre ne correspond à la recherche."
      : "Votre catalogue est vide. Ajoutez vos propres références.";
    list.append(empty);
    return;
  }

  visible.forEach((book) => {
    const row = document.createElement("li");
    row.className = "book";
    const details = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = book.title;
    const byline = document.createElement("p");
    byline.textContent = `${book.author} · ${book.format} · ${book.status}`;
    details.append(title, byline);
    if (book.isbn) {
      const isbn = document.createElement("p");
      isbn.textContent = `ISBN : ${book.isbn}`;
      details.append(isbn);
    }
    if (book.notes) {
      const notes = document.createElement("p");
      notes.textContent = book.notes;
      details.append(notes);
    }

    const actions = document.createElement("div");
    actions.className = "actions";
    const state = document.createElement("select");
    state.setAttribute("aria-label", `Statut de lecture : ${book.title}`);
    for (const value of ["À lire", "En cours", "Lu", "Mis en pause"]) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      option.selected = book.status === value;
      state.append(option);
    }
    state.addEventListener("change", () => {
      book.status = state.value;
      statusMessage.textContent = "Statut de lecture mis à jour.";
      renderBooks();
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-button";
    remove.textContent = "Retirer";
    remove.setAttribute("aria-label", `Retirer ${book.title}`);
    remove.addEventListener("click", () => {
      books.splice(books.indexOf(book), 1);
      statusMessage.textContent = "Livre retiré du catalogue temporaire.";
      renderBooks();
    });
    actions.append(state, remove);
    row.append(details, actions);
    list.append(row);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusMessage.textContent = "";
  const data = new FormData(form);
  try {
    books.unshift(
      BookCatalog.normalizeBook({
        title: data.get("title"),
        author: data.get("author"),
        isbn: data.get("isbn"),
        format: data.get("format"),
        status: data.get("status"),
        notes: data.get("notes"),
      }),
    );
    form.reset();
    statusMessage.textContent = "Référence ajoutée au catalogue temporaire.";
    renderBooks();
  } catch (error) {
    statusMessage.textContent = error.message;
  }
});

search.addEventListener("input", renderBooks);
exportButton.addEventListener("click", () => {
  const url = URL.createObjectURL(
    new Blob([BookCatalog.toCsv(books)], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "ma-bibliotheque.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  statusMessage.textContent = "Export CSV préparé sur cet appareil.";
});

renderBooks();
