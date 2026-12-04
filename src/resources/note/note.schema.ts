import { z } from 'zod';

export const noteBodySchema = z.object({
  title: z.string().trim().min(1, 'O título é obrigatório.').max(100, 'O título deve ter no máximo 100 caracteres.'),
  content: z.string(),
});
