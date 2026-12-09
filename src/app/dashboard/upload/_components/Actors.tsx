"use client";

import React, { useEffect, useState } from "react";
import { fetchActors } from "../_lib/actors";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { selectActorSchemaType } from "@/db/schema/schema";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import Image from "next/image";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/components/ui/button-group";
import {
  IconArrowLeft,
  IconArrowRight,
  IconRefresh,
} from "@tabler/icons-react";
import { Skeleton } from "@/components/ui/skeleton";

const Actors = () => {
  const [actors, setActors] = useState<selectActorSchemaType[]>([]);
  const [hasNextPage, setHasNextPage] = useState<boolean>(false);
  const [hasLoaded, setHasLoaded] = React.useState(false);
  const [isFetching, setIsFetching] = React.useState(false);
  const [offsetLimit, setOffsetLimit] = React.useState({
    offset: 0,
    limit: 10,
  });
  async function fetchData() {
    try {
      setIsFetching(true);
      const data = await fetchActors({
        offset: offsetLimit.offset,
        limit: offsetLimit.limit,
      });

      setActors(data.actors);
      setHasNextPage(data.hasNextPage);
    } catch (error) {
    } finally {
      setIsFetching(false);
      setHasLoaded(true);
    }
  }

  useEffect(() => {
    fetchData();
  }, [offsetLimit]);

  const handleNext = () => {
    setOffsetLimit((prev) => ({
      ...prev,
      offset: prev.offset + prev.limit,
    }));
  };

  const handlePrevious = () => {
    setOffsetLimit((prev) => ({
      ...prev,
      offset: Math.max(prev.offset - prev.limit, 0),
    }));
  };

  return (
    <div>
      <div className="flex justify-end mb-8">
        <ButtonGroup>
          <Button
            disabled={offsetLimit.offset === 0}
            onClick={handlePrevious}
            variant={"outline"}
          >
            <IconArrowLeft />
          </Button>
          <ButtonGroupSeparator />
          <Button variant="outline" onClick={fetchData} disabled={isFetching}>
            <IconRefresh
              className={isFetching || !hasLoaded ? "animate-spin" : ""}
            />
          </Button>
          <ButtonGroupSeparator />
          <Button
            disabled={!hasNextPage}
            onClick={handleNext}
            variant={"outline"}
          >
            <IconArrowRight />
          </Button>
        </ButtonGroup>
        <InsertData />
      </div>
      {isFetching && !hasLoaded ? (
        <LoadingSkeleton />
      ) : (
        <Table className="table-fixed border-t bg-card">
          <TableCaption>List of Actors</TableCaption>
          <TableHeader className="rounded-lg">
            <TableRow className="bg-background hover:bg-background/95">
              <TableHead className="w-25">ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Biography</TableHead>
              <TableHead>Profile Image</TableHead>
              <TableHead className="text-right">Dead</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {actors.map((actor: selectActorSchemaType, i: number) => {
              return (
                <TableRow key={actor.id}>
                  <TableCell className="font-medium">{actor.id}</TableCell>
                  <TableCell>{actor.name}</TableCell>
                  <TableCell>
                    <HoverCard>
                      <HoverCardTrigger
                        className={
                          "hover:underline text-xs underline-offset-4 cursor-default"
                        }
                      >
                        Hover to see
                      </HoverCardTrigger>
                      <HoverCardContent>{actor.biography}</HoverCardContent>
                    </HoverCard>
                  </TableCell>
                  <TableCell>
                    {seeImage(
                      "https://cdn.hackclub.com/01a20ef9-7748-703f-af86-ba639f5e5f64/nasir-munir.jpeg",
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {actor.birthdate}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default Actors;

function LoadingSkeleton() {
  return (
    <div>
      <Table className="table-fixed border-t bg-card">
        <TableHeader className="rounded-lg">
          <TableRow className="bg-background hover:bg-background/95">
            <TableHead className="w-25">ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Hero Name</TableHead>
            <TableHead>Profile Image</TableHead>
            <TableHead className="text-right">Dead</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {[...new Array(10)].map(() => {
            return (
              <TableRow key={Math.random()}>
                <TableCell className="font-medium">
                  <Skeleton className="h-4 my-1 w-4" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 my-1 w-24" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 my-1 w-24" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 my-1 w-24" />
                </TableCell>
                <TableCell className="text-right">
                  <Skeleton className="h-4 my-1 w-24" />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

function seeImage(link: string) {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="link" size={"xs"} className={"py-0"}>
            See Image
          </Button>
        }
      ></PopoverTrigger>
      <PopoverContent className="w-60">
        <PopoverHeader>
          <PopoverTitle>Profile Image</PopoverTitle>
        </PopoverHeader>
        <AspectRatio
          ratio={1 / 1}
          className="w-full max-w-60 rounded-lg bg-muted"
        >
          <Image
            src={link}
            alt="Photo"
            fill
            className="rounded-lg object-cover"
          />
        </AspectRatio>
      </PopoverContent>
    </Popover>
  );
}

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns/format";

function InsertData() {
  const [dob, setDob] = useState<Date>();
  return (
    <div>
      <Popover>
        <PopoverTrigger
          render={<Button className="ml-4">Insert Data</Button>}
        ></PopoverTrigger>
        <PopoverContent>
          <Tabs>
            <TabsList>
              <TabsTrigger value="tab1">Tab 1</TabsTrigger>
              <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            </TabsList>
            <TabsContent value="tab1">
              <p className="ml-3 text-muted-foreground mb-3">
                Insert using Fields
              </p>
              <Card className="rounded-lg">
                <CardHeader>
                  <CardTitle>Insert data of entity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex my-2.5 flex-col gap-1">
                    <Label htmlFor="name" className="ml-2">
                      Name
                    </Label>
                    <Input
                      // value={data.characterName}
                      // onChange={(e) =>
                      //   setData((prev) => ({
                      //     ...prev,
                      //     characterName: e.target.value,
                      //   }))
                      // }
                      name="characterName"
                      id="name"
                      type="text"
                      required
                      placeholder="Name of character"
                    />
                  </div>
                  <div className="flex my-2.5 flex-col gap-1">
                    <Label htmlFor="hero_name" className="ml-2">
                      Profile Image
                    </Label>
                    <Input
                      // value={data.realName}
                      // onChange={(e) =>
                      //   setData((prev) => ({
                      //     ...prev,
                      //     realName: e.target.value,
                      //   }))
                      // }
                      name="realName"
                      id="hero_name"
                      type="text"
                      placeholder="Hero name of character"
                    />
                  </div>
                  <div className="flex my-2.5 flex-col gap-1">
                    <Label htmlFor="hero_name" className="ml-2">
                      Biography
                    </Label>
                    <Textarea
                      // value={data.realName}
                      // onChange={(e) =>
                      //   setData((prev) => ({
                      //     ...prev,
                      //     realName: e.target.value,
                      //   }))
                      // }
                      name="realName"
                      id="hero_name"
                      placeholder="Hero name of character"
                    />
                  </div>
                  <div className="flex my-2.5 flex-col gap-1">
                    <Label htmlFor="hero_name" className="ml-2">
                      Date of Birth
                    </Label>
                    <Popover>
                      <PopoverTrigger
                        render={
                          <Button variant="outline">
                            {dob ? format(dob, "PPP") : "Select date of birth"}
                          </Button>
                        }
                      ></PopoverTrigger>

                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={dob}
                          onSelect={setDob}
                          captionLayout="dropdown"
                          startMonth={new Date(1900, 0)}
                          endMonth={new Date()}
                          disabled={{ after: new Date() }}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="flex my-2.5 flex-col gap-1">
                      
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </PopoverContent>
      </Popover>
    </div>
  );
}
