import { describe, expect, it } from 'vitest';
import { noteBodySchema } from '../src/resources/note/note.schema.js';

describe('noteBodySchema', () => {
  it('aceita uma nota válida', () => {
    const result = noteBodySchema.safeParse({ title: 'Minha nota', content: 'Conteúdo da nota' });
    expect(result.success).toBe(true);
  });

  it('rejeita título vazio', () => {
    const result = noteBodySchema.safeParse({ title: '   ', content: 'Conteúdo' });
    expect(result.success).toBe(false);
  });

  it('aceita título com exatamente 100 caracteres', () => {
    const result = noteBodySchema.safeParse({ title: 'a'.repeat(100), content: 'Conteúdo' });
    expect(result.success).toBe(true);
  });

  it('rejeita título com mais de 100 caracteres', () => {
    const result = noteBodySchema.safeParse({ title: 'a'.repeat(101), content: 'Conteúdo' });
    expect(result.success).toBe(false);
  });

  it('rejeita corpo sem o campo content', () => {
    const result = noteBodySchema.safeParse({ title: 'Sem conteúdo' });
    expect(result.success).toBe(false);
  });
});
