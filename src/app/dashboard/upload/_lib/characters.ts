"use server";
import { CharacterTable } from "@/db/schema/schema";
import { db } from "@/utils/db";

async function getCharacters({offset = 0, limit = 10}: {offset?: number, limit?: number} = {}) {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate a delay for suspense
  return await db.select().from(CharacterTable).limit(limit).offset(offset);
}

export { getCharacters };
