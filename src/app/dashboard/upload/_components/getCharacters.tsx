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
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";
import { IconArrowLeft, IconArrowRight, IconRefresh } from "@tabler/icons-react";

export function GetCharacters({
  offset = 0,
  limit = 10,
}: {
  offset?: number;
  limit?: number;
}) {
  const [characters, setCharacters] = React.useState<
    selectCharacterSchemaType[]
  >([]);
  const headerRows = ["ID", "Name", "Hero Name", "Profile Image", "Dead"];
  const caption = "A list of your recent invoices.";

  React.useEffect(() => {
    const fetchCharacters = async () => {
      const data: selectCharacterSchemaType[] = await getCharacters({
        offset,
        limit,
      });
      setCharacters(data);
    };

    fetchCharacters();
  }, [offset, limit]);

  return (
    <div>
      <div className="flex justify-end mb-8">
        <ButtonGroup>
        <Button><IconArrowLeft /></Button>
        <ButtonGroupSeparator />
        <Button>
          <IconRefresh />
        </Button>
        <ButtonGroupSeparator />
        <Button><IconArrowRight /></Button>
      </ButtonGroup>
      </div>
      
      {characters.length === 0 ? (
        <SkeletonTable headerRows={headerRows} caption={caption} />
      ) : (
        <ReuseableTable
          data={characters}
          headerRows={headerRows}
          caption={caption}
        />
      )}
    </div>
  );
}

function ReuseableTable({
  data,
  headerRows,
  caption,
}: {
  data: any;
  headerRows: any;
  caption: any;
}) {
  return (
    <Table className="border bg-card">
      <TableCaption>{caption}</TableCaption>
      <TableHeader className="bg-background hover:bg-background! rounded-lg">
        <TableRow>
          {headerRows.map((header: any, i: number) => {
            return (
              <TableHead
                key={header}
                className={`${
                  (i === 0 && "w-25") ||
                  (i === headerRows.length - 1 && "text-right")
                }
                `}
              >
                {header}
              </TableHead>
            );
          })}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((character: any, i: number) => {
          return (
            <TableRow key={character.id}>
              {Object.keys(character).map((key: any, i: number) => {
                return (
                  <TableCell
                    key={key}
                    className={`${(i === 0 && "font-medium") || (i === headerRows.length - 1 && "text-right")}`}
                  >
                    {typeof character[key] === "string"
                      ? character[key]
                      : JSON.stringify(character[key])}
                  </TableCell>
                );
              })}
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

function SkeletonTable({
  headerRows,
  caption,
}: {
  headerRows: any;
  caption: any;
}) {
  return (
    <Table className="border bg-card">
      <TableCaption>{caption}</TableCaption>
      <TableHeader className="bg-background hover:bg-background! rounded-lg">
        <TableRow>
          {headerRows.map((header: any, i: number) => {
            return (
              <TableHead
                key={header}
                className={`${
                  (i === 0 && "w-25") ||
                  (i === headerRows.length - 1 && "text-right")
                }
                `}
              >
                {header}
              </TableHead>
            );
          })}
        </TableRow>
      </TableHeader>
      <TableBody>
        {[...Array(5)].map((_, i) => {
          return (
            <TableRow key={i}>
              {headerRows.map((_: any, j: any) => {
                return (
                  <TableCell
                    key={j}
                    className={`${(j === 0 && "font-medium") || (j === headerRows.length - 1 && "text-right")}`}
                  >
                    <div className="h-4 w-full rounded bg-background animate-pulse"></div>
                  </TableCell>
                );
              })}
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
