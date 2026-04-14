import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

// Tabela UF (id, nome, sigla)
export const uf = sqliteTable('uf', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  nome: text('nome').notNull(),
  sigla: text('sigla', { length: 2 }).notNull(),
});

// Tabela CIDADE (id, nome, uf_id)
export const cidade = sqliteTable('cidade', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  nome: text('nome').notNull(),
  uf_id: integer('uf_id').notNull().references(() => uf.id),
});

// Tabela NOTICIA (id, titulo, texto, cidade_id, data_criacao)
export const noticia = sqliteTable('noticia', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  titulo: text('titulo').notNull(),
  texto: text('texto').notNull(),
  cidade_id: integer('cidade_id').notNull().references(() => cidade.id),
  data_criacao: text('data_criacao').default(sql`CURRENT_TIMESTAMP`),
});