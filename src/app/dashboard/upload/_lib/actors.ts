'use server';

import { ActorTable } from '@/db/schema/schema'
import { db } from '@/utils/db'


async function fetchActors(
    {
        offset,
        limit
    }:{
        offset: number,
        limit: number
    }
) {
    const actors = await db
    .select()
    .from(ActorTable)
    .limit(limit+1)
    .offset(offset)

    const hasNextPage = actors.length > limit;

    return {
        hasNextPage,
        actors: actors.slice(0, limit)
    }
}


fetchActors({
    limit: 10,
    offset: 0
})

export { fetchActors };