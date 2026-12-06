import {
  boolean,
  date,
  integer,
  pgTable,
  primaryKey,
  serial,
  text,
} from "drizzle-orm/pg-core";
import {
  createSelectSchema,
  createInsertSchema,
  createUpdateSchema,
} from "drizzle-orm/zod";
import { z } from "zod";

const ActorTable = pgTable("actors", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  birthdate: date("birthdate"),
  biography: text("biography"),
  imageUrl: text("imageUrl"),
  characterId: serial("characterId").references(() => CharacterTable.id),
});

const CharacterTable = pgTable("characters", {
  id: serial("id").primaryKey(),
  characterName: text("characterName").notNull().unique(),
  realName: text("realName"),
  imageUrl: text("imageUrl"),
  isDead: boolean("isDead").notNull().default(false),
});

const MovieTable = pgTable("movies", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  releaseDate: date("releaseDate"),
  director: text("director"),
  genre: text("genre"),
  rating: text("rating"),
  imageUrl: text("imageUrl"),
});

const MovieCharacterTable = pgTable(
  "movie_characters",
  {
    movieId: integer("movieId").references(() => MovieTable.id),
    characterId: integer("characterId").references(() => CharacterTable.id),
  },
  (table) => [primaryKey({ columns: [table.movieId, table.characterId] })],
);

const selectActorSchema = createSelectSchema(ActorTable);
const insertActorSchema = createInsertSchema(ActorTable);
const updateActorSchema = createUpdateSchema(ActorTable);

const selectCharacterSchema = createSelectSchema(CharacterTable);
const insertCharacterSchema = createInsertSchema(CharacterTable);
const updateCharacterSchema = createUpdateSchema(CharacterTable);

const selectMovieSchema = createSelectSchema(MovieTable);
const insertMovieSchema = createInsertSchema(MovieTable);
const updateMovieSchema = createUpdateSchema(MovieTable);

const selectMovieCharacterSchema = createSelectSchema(MovieCharacterTable);
const insertMovieCharacterSchema = createInsertSchema(MovieCharacterTable);
const updateMovieCharacterSchema = createUpdateSchema(MovieCharacterTable);


export {
  selectActorSchema,
  insertActorSchema,
  updateActorSchema,
  selectCharacterSchema,
  insertCharacterSchema,
  updateCharacterSchema,
  selectMovieSchema,
  insertMovieSchema,
  updateMovieSchema,
  selectMovieCharacterSchema,
  insertMovieCharacterSchema,
  updateMovieCharacterSchema,
  ActorTable,
  CharacterTable,
  MovieTable,
  MovieCharacterTable,
};

type selectActorSchemaType = z.infer<typeof selectActorSchema>;
type insertActorSchemaType = z.infer<typeof insertActorSchema>;
type updateActorSchemaType = z.infer<typeof updateActorSchema>;

type selectCharacterSchemaType = z.infer<typeof selectCharacterSchema>;
type insertCharacterSchemaType = z.infer<typeof insertCharacterSchema>;
type updateCharacterSchemaType = z.infer<typeof updateCharacterSchema>;

type selectMovieSchemaType = z.infer<typeof selectMovieSchema>;
type insertMovieSchemaType = z.infer<typeof insertMovieSchema>;
type updateMovieSchemaType = z.infer<typeof updateMovieSchema>;

type selectMovieCharacterSchemaType = z.infer<
  typeof selectMovieCharacterSchema
>;
type insertMovieCharacterSchemaType = z.infer<
  typeof insertMovieCharacterSchema
>;
type updateMovieCharacterSchemaType = z.infer<
  typeof updateMovieCharacterSchema
>;


export type {
  selectActorSchemaType,
  insertActorSchemaType,
  updateActorSchemaType,
  selectCharacterSchemaType,
  insertCharacterSchemaType,
  updateCharacterSchemaType,
  selectMovieSchemaType,
  insertMovieSchemaType,
  updateMovieSchemaType,
  selectMovieCharacterSchemaType,
  insertMovieCharacterSchemaType,
  updateMovieCharacterSchemaType,
};
