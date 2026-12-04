import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const emptyNote = { title: '', content: '' };

function App() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState(emptyNote);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadNotes() {
    try {
      setError('');
      const response = await fetch('/api/notes');
      if (!response.ok) throw new Error('Could not load notes.');
      setNotes(await response.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadNotes(); }, []);

  async function addNote(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;
    try {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (!response.ok) throw new Error('Could not save note.');
      setNotes(await response.json());
      setForm(emptyNote);
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteNote(id) {
    try {
      const response = await fetch(`/api/notes/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Could not delete note.');
      setNotes(await response.json());
    } catch (err) {
      setError(err.message);
    }
  }

  return <main>
    <section className="hero">
      <p className="eyebrow">DEVOPS DEMO WORKLOAD</p>
      <h1>Notes</h1>
      <p>A small React app with notes persisted in a JSON file.</p>
    </section>
    <section className="layout">
      <form onSubmit={addNote} className="card composer">
        <h2>New note</h2>
        <label>Title<input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. AKS migration checklist" /></label>
        <label>Note<textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} placeholder="Write something useful…" rows="7" /></label>
        <button type="submit">Save note</button>
      </form>
      <section className="notes" aria-live="polite">
        <div className="notes-heading"><h2>Your notes</h2><span>{notes.length}</span></div>
        {error && <p className="error">{error}</p>}
        {loading ? <p>Loading notes…</p> : notes.length === 0 ? <p className="empty">No notes yet. Add your first one.</p> : notes.map(note =>
          <article className="card note" key={note.id}>
            <div><h3>{note.title}</h3><p>{note.content}</p></div>
            <button className="delete" onClick={() => deleteNote(note.id)} aria-label={`Delete ${note.title}`}>Delete</button>
          </article>
        )}
      </section>
    </section>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
