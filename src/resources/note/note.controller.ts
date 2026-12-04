import type { Request, Response } from 'express';
import { createNote, deleteNote, getAllNotes, getNoteById } from './note.service.js';
import { noteBodySchema } from './note.schema.js';
import type { CreateNoteDto } from './note.types.js';

function internalError(res: Response) {
  res.status(500).json({ message: 'Erro interno do servidor.' });
}

async function index(req: Request, res: Response) {
  try {
    const notes = await getAllNotes();
    res.status(200).json(notes);
  } catch {
    internalError(res);
  }
}

async function create(req: Request, res: Response) {
  const parsed = noteBodySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: 'Dados inválidos.', errors: parsed.error.issues });
    return;
  }

  const note: CreateNoteDto = parsed.data;
  try {
    const newNote = await createNote(note);
    res.status(201).json(newNote);
  } catch {
    internalError(res);
  }
}

async function remove(req: Request, res: Response) {
  const id = String(req.params.id);
  try {
    const note = await getNoteById(id);
    if (!note) {
      res.status(404).json({ message: 'Nota não encontrada.' });
      return;
    }
    await deleteNote(id);
    res.status(204).send();
  } catch {
    internalError(res);
  }
}

async function read(req: Request, res: Response) {
  const id = String(req.params.id);
  try {
    const note = await getNoteById(id);
    if (!note) {
      res.status(404).json({ message: 'Nota não encontrada.' });
      return;
    }
    res.status(200).json(note);
  } catch {
    internalError(res);
  }
}

export default { index, create, read, remove };
