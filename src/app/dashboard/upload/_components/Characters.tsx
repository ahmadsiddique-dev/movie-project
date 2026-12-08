"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getCharacters } from "../_lib/characters";
import { selectCharacterSchemaType } from "@/db/schema/schema";
import React from "react";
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

type Data = {
  characters: selectCharacterSchemaType[];
  hasNextPage: boolean;
};

export function Characters() {
  const [characters, setCharacters] = React.useState<
    selectCharacterSchemaType[]
  >([]);
  const [hasLoaded, setHasLoaded] = React.useState(false);
  const [isFetching, setIsFetching] = React.useState(false);
  const [hasNextPage, setHasNextPage] = React.useState(false);
  const [offsetLimit, setOffsetLimit] = React.useState({
    offset: 0,
    limit: 10,
  });

  const caption = "This is a list of characters from the database.";

  const fetchCharacters = async () => {
    try {
      setIsFetching(true);
      const data: Data = await getCharacters({
        offset: offsetLimit.offset,
        limit: offsetLimit.limit,
      });
      setCharacters(data.characters);
      setHasNextPage(data.hasNextPage);
    } catch (error) {
    } finally {
      setIsFetching(false);
      setHasLoaded(true);
    }
  };

  React.useEffect(() => {
    fetchCharacters();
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
          <Button
            variant="outline"
            onClick={fetchCharacters}
            disabled={isFetching}
          >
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
      {isFetching || !hasLoaded ? (
        <LoadingSkeleton />
      ) : (
        <Table className="table-fixed border-t bg-card">
          <TableCaption>{caption}</TableCaption>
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
            {characters.map(
              (character: selectCharacterSchemaType, i: number) => {
                return (
                  <TableRow key={character.id}>
                    <TableCell className="font-medium">
                      {character.id}
                    </TableCell>
                    <TableCell>{character.realName}</TableCell>
                    <TableCell>{character.characterName}</TableCell>
                    <TableCell>
                      {seeImage(
                        "https://cdn.hackclub.com/01a20ef9-7748-703f-af86-ba639f5e5f64/nasir-munir.jpeg",
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {character.isDead ? "Yes" : "No"}
                    </TableCell>
                  </TableRow>
                );
              },
            )}
          </TableBody>
        </Table>
      )}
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

import {
  Card,
  // CardAction,
  CardContent,
  // CardDescription,
  // CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { insertCharacter } from '../_lib/characters'
// import { Textarea } from "@/components/ui/textarea";
// import { useHighlightedCode } from "@/hooks/use-highlighted-code";
// import {
//   CodeBlock,
//   CodeBlockContent,
//   CodeBlockHeader,
//   CodeBlockLine,
//   CodeBlockTitle,
// } from "@/components/ui/code-block";

function InsertData() {
  //   const code = `{
  //   "location": "San Francisco",
  //   "temperature": 18,
  //   "unit": "celsius",
  //   "conditions": ["fog", "wind"]
  // }`;

  // const lines = useHighlightedCode(code, "json");

  const [data, setData] = React.useState({
    characterName: "",
    realName: "",
    imageUrl: "",
    isDead: false,
  });

  const handleSubmition = async () => {
    const response = await insertCharacter(data)
    console.log(response)
  }
  return (
    <div>
      <Popover>
        <PopoverTrigger
          render={<Button className="ml-4">Insert Data</Button>}
        ></PopoverTrigger>
        <PopoverContent className={"px-1.5 py-1.5 border-none rounded-lg"}>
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
                      value={data.characterName}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          characterName: e.target.value,
                        }))
                      }
                      name="characterName"
                      id="name"
                      type="text"
                      required
                      placeholder="Name of character"
                    />
                  </div>
                  <div className="flex my-2.5 flex-col gap-1">
                    <Label htmlFor="hero_name" className="ml-2">
                      Hero Name
                    </Label>
                    <Input
                      value={data.realName}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          realName: e.target.value,
                        }))
                      }
                      name="realName"
                      id="hero_name"
                      type="text"
                      placeholder="Hero name of character"
                    />
                  </div>
                  <div className="flex my-2.5 flex-col gap-1">
                    <Label htmlFor="profile_image" className="ml-2">
                      Profile Image
                    </Label>
                    <Input
                      value={data.imageUrl}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          imageUrl: e.target.value,
                        }))
                      }
                      name="profileImage"
                      id="profile_image"
                      type="text"
                      placeholder="URL of profile image"
                    />
                  </div>
                  <div className="flex my-2.5 flex-row gap-1 items-center">
                    <Label htmlFor="is_dead" className="ml-2">
                      Is Dead?
                    </Label>
                    <Checkbox
                      checked={data.isDead}
                      onCheckedChange={(checked) =>
                        setData((prev) => ({
                          ...prev,
                          isDead: checked as boolean,
                        }))
                      }
                      name="isDead"
                      id="is_dead"
                      className="ml-2"
                    />
                    <Button
                    onClick={handleSubmition}
                      type="submit"
                      className="ml-auto"
                      variant={"default"}
                    >
                      Submit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="tab2">
              <p className="ml-3 text-muted-foreground mb-3">
                Insert using JSON
              </p>
              <Card className="rounded-lg">
                <CardHeader>
                  <CardTitle>Bulk insert data</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="bg-blue-500/25 text-blue-500 border-blue-500 px-2.5 py-1.5 rounded-lg border">
                    Will be comming soon.
                  </p>
                  {/* <div className="w-full max-w-md">
                    <CodeBlock>
                      <CodeBlockContent>
                        {lines.map((line, index) => (
                          <CodeBlockLine key={index}>{line}</CodeBlockLine>
                        ))}
                      </CodeBlockContent>
                    </CodeBlock>
                  </div> */}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </PopoverContent>
      </Popover>
    </div>
  );
}
