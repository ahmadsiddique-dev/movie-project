'use client';

import React, { useEffect, useState } from 'react'
import { fetchActors } from '../_lib/actors'
import { selectActorSchemaType } from '@/db/schema/schema';

type ActorDataType = {
  actors: selectActorSchemaType[];
  hasNextPage: boolean
}
const Actors = () => {
  // const [data, setData] = useState<ActorDataType>();

  async function fetchData() {
    const response = await fetchActors({
      offset: 0,
      limit: 10
    })

    console.log(response)
    // setData(response);
  }

  useEffect(() => {
    fetchData();
    // document.getElementById("gologolo")!.innerText = JSON.stringify(data?.actors.map((val) => val.name))
  },[])

  return (
    <div id='gologolo'>
      hello actors
    </div>
  )
}

export default Actors
