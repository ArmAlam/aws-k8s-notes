import { useEffect, useState } from "react";
import "./App.css";

type Note = {
  id: number;
  title: string;
  content: string;
  created_at: string;
};

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function loadNotes() {
    const res = await fetch(`${API_URL}/notes`);
    const data = await res.json();
    setNotes(data);
  }

  async function createNote(e: React.SubmitEvent) {
    e.preventDefault();

    await fetch(`${API_URL}/notes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, content }),
    });

    setTitle("");
    setContent("");
    loadNotes();
  }

  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <main>
      <h1>AWS + Kubernetes Notes</h1>

      <form onSubmit={createNote}>
        <input placeholder="Note title" value={title} onChange={(e) => setTitle(e.target.value)} />

        <textarea placeholder="Note content" value={content} onChange={(e) => setContent(e.target.value)} />

        <button type="submit">Add note</button>
      </form>

      <section>
        {notes.map((note) => (
          <article key={note.id}>
            <h2>{note.title}</h2>
            <p>{note.content}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
