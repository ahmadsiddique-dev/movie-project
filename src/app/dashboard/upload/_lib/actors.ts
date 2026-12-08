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
    return ("Hello brother")
}


fetchActors({
    limit: 10,
    offset: 0
})

export { fetchActors };