import type { Note } from '@prisma/client';

export type CreateNoteDto = Pick<Note, 'title' | 'content'>;
export type UpdateNoteDto = Pick<Note, 'title' | 'content'>;
