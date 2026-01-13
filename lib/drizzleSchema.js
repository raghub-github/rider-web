import { pgTable, varchar, integer, serial, timestamp, uniqueIndex, text } from 'drizzle-orm/pg-core';

export const reviews = pgTable('gatimitra_reviews', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  stars: integer('stars').notNull(),
  review: varchar('review', { length: 2000 }).notNull(),
  created_at: timestamp('created_at', { mode: 'date', withTimezone: true }).defaultNow().notNull(),
  response_by: varchar('response_by', { length: 100 }),
  response_message: varchar('response_message', { length: 2000 }),
}, (table) => {
  return {
    emailIdx: uniqueIndex('email_idx').on(table.email),
  };
});

export const registrations = pgTable('gatimitra_registrations', {
  id: serial('id').primaryKey(),
  rider_name: varchar('rider_name', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 50 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  location: varchar('location', { length: 500 }).notNull(),
  city: varchar('city', { length: 255 }).notNull(),
  message: text('message'),
  created_at: timestamp('created_at', { mode: 'date', withTimezone: true }).defaultNow().notNull(),
  status: varchar('status', { length: 50 }).default('pending').notNull(),
});
