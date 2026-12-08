"use server";
import { CharacterTable } from "@/db/schema/schema";
import { db } from "@/utils/db";

async function getCharacters({
  offset = 0,
  limit = 10,
}: { offset?: number; limit?: number } = {}) {
  const characters = await db
    .select()
    .from(CharacterTable)
    .limit(limit + 1)
    .offset(offset);

  const hasNextPgae = characters.length > limit;
  return {
    characters: characters.slice(0, limit),
    hasNextPage: hasNextPgae,
  };
}

async function insertCharacter({
  characterName = "",
  realName = "",
  imageUrl = "",
  isDead = false,
}: {
  characterName: string;
  realName: string;
  imageUrl: string;
  isDead: boolean;
}) {
  const response = await db.insert(CharacterTable).values({characterName, imageUrl, isDead, realName})
  console.log(response.rows);
  return response.rows;
}

export { getCharacters, insertCharacter };
