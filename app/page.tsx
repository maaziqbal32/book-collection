
"use client";

import axios from "axios";
import { useEffect, useState } from "react";

interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
}

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");

  // Fetch all books
  const getBooks = async () => {
    const response = await axios.get("/api/books");
    setBooks(response.data.data);
  };

useEffect(() => {
  async function loadBooks() {
    try {
      const response = await axios.get("/api/books");
      setBooks(response.data.data);
    } catch (error) {
      console.error("Failed to fetch books:", error);
    }
  }

  loadBooks();
}, []);

  console.log(books);

  // Add book
  const addBooks = async () => {
    await axios.post("/api/books", {
      title,
      author,
      description,
    });

    await getBooks();

    setTitle("");
    setAuthor("");
    setDescription("");
  };

  // Delete book
  const deleteBook = async (id: string) => {
    await axios.delete(`/api/books/${id}`);
    await getBooks();
  };

  // Update book
  const updateBook = async (
    id: string,
    newTitle: string,
    newAuthor: string,
    newDescription: string
  ) => {
    await axios.put(`/api/books/${id}`, {
      title: newTitle,
      author: newAuthor,
      description: newDescription,
    });

    await getBooks();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-5 sm:px-6">
      <div className="w-full max-w-lg">
        <h1 className="mb-6 text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Books <span className="text-blue-500">Collection Here</span>
        </h1>

        <div className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-2xl shadow-black/30 sm:p-7">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-white">
              Add New Book 
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Enter the details to add a book to your collection list.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-300">
                Book Title
              </label>
              <input
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                placeholder="Enter book title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-300">
                Author
              </label>
              <input
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                placeholder="Enter author name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-300">
                Description
              </label>
              <textarea
                rows={3}
                className="w-full resize-none rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                placeholder="Write a short description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button
              type="button"
              onClick={addBooks}
              className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:bg-blue-500 active:scale-[0.98]"
            >
              + Add Book
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {books.map((book) => (
              <div
                key={book._id}
                className="rounded-lg bg-white p-6 shadow-md"
              >
                <h2>{book.title}</h2>
                <p>{book.author}</p>
                <p>{book.description}</p>

                <div>
                  <button
                    className="rounded bg-red-500 p-2 text-white"
                    onClick={() => deleteBook(book._id)}
                  >
                    Delete
                  </button>

                  <button
                    className="rounded bg-red-500 p-2 text-white"
                    onClick={() =>
                      updateBook(
                        book._id,
                        prompt("New title:", book.title) ?? book.title,
                        prompt("New author:", book.author) ?? book.author,
                        prompt("New description:", book.description) ?? book.description
                      )
                    }
                  >
                    Update Now here 
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
