"use client";

import axios from "axios";
import { useEffect, useState } from "react";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('')

  useEffect(() => {
    fetchBooks()
  }, []);

  const fetchBooks = async () => {
    const response = await axios.get('/api/books');
    setBooks(response.data.data);
  }

  const addBooks = async () => {
    const response = await axios.post('/api/books', { title, author, description })
    fetchBooks();
    setTitle('');
    setAuthor('');
    setDescription('');
  }

  const deleteBook = async (id: string) => {
    await axios.delete(`/api/books/${id}`);
    fetchBooks();
  }

  const updateBook = async (id: string, newTitle: string, newAuthor: string, newDescription: string) => {
    await axios.put(`/api/books/${id}`, { title: newTitle, author: newAuthor, description: newDescription });
    fetchBooks();
  }
    //  brower UI starts from here
  return (
    <div className ="min-h-screen bg-gray-100 p-8">
      <h1 className ="text-4xl font-bold text-center mb-8 text-black">Books Collections</h1>
    </div>
  )
}

