import { PrismaClient } from '@prisma/client';
import type { Note } from '@prisma/client';
import type { CreateNoteDto } from './note.types.js';

const prisma = new PrismaClient();

export async function getAllNotes(): Promise<Note[]> {
  return await prisma.note.findMany();
}

export async function getNoteById(id: string): Promise<Note | null> {
  return await prisma.note.findUnique({ where: { id } });
}

export async function createNote(note: CreateNoteDto): Promise<Note> {
  return await prisma.note.create({ data: note });
}

export async function deleteNote(id: string): Promise<Note> {
  return await prisma.note.delete({ where: { id } });
}
