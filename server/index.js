import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFile, writeFile } from 'node:fs/promises';

const app = express();
const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const notesPath = join(rootDir, 'data', 'notes.json');

app.use(express.json());

async function readNotes() {
  return JSON.parse(await readFile(notesPath, 'utf8'));
}
async function saveNotes(notes) {
  await writeFile(notesPath, `${JSON.stringify(notes, null, 2)}\n`);
}

app.get('/api/health', (_, res) => res.json({ status: 'ok' }));
app.get('/api/notes', async (_, res, next) => { try { res.json(await readNotes()); } catch (error) { next(error); } });
app.post('/api/notes', async (req, res, next) => {
  try {
    const title = String(req.body.title || '').trim();
    const content = String(req.body.content || '').trim();
    if (!title || !content) return res.status(400).json({ error: 'Title and note are required.' });
    const notes = await readNotes();
    notes.unshift({ id: crypto.randomUUID(), title, content, createdAt: new Date().toISOString() });
    await saveNotes(notes);
    res.status(201).json(notes);
  } catch (error) { next(error); }
});
app.delete('/api/notes/:id', async (req, res, next) => {
  try { const notes = (await readNotes()).filter(note => note.id !== req.params.id); await saveNotes(notes); res.json(notes); } catch (error) { next(error); }
});

app.use(express.static(join(rootDir, 'dist')));
app.get('*', (_, res) => res.sendFile(join(rootDir, 'dist', 'index.html')));
app.use((error, _, res, __) => { console.error(error); res.status(500).json({ error: 'Internal server error.' }); });

app.listen(process.env.PORT || 3001, () => console.log('Notes API listening'));
