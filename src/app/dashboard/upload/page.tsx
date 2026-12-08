
import { IconCloudUpload } from "@tabler/icons-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Characters } from "./_components/Characters";
import { Suspense } from "react";
import Actors from "./_components/Actors";

const page = () => {
  return (
    <div>
      <div className="flex gap-3 pb-2 items-center">
        <IconCloudUpload />
        <h1 className="text-xl font-bold tracking-tight">Upload</h1>
      </div>
      <p className="text-sm ml-3 font-medium text-muted-foreground">
        Upload your content here.
      </p>
      <div className="mt-4">
        <Tabs defaultValue="account" className="max-w-350">
          <TabsList>
            <TabsTrigger value="character">Characters</TabsTrigger>
            <TabsTrigger value="actors">Actors</TabsTrigger>
            <TabsTrigger value="movies">Movies</TabsTrigger>
          </TabsList>
          <TabsContent className="py-8 " value="character">
            <Suspense fallback={<div>Loading...</div>}>
              <Characters />
            </Suspense>
          </TabsContent>
          <TabsContent value="actors">
            <TabsContent className="py-8 " value="character">
            <Suspense fallback={<div>Loading...</div>}>
              <Actors />
            </Suspense>
          </TabsContent>
          </TabsContent>
          <TabsContent value="movies">Change your password here.</TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default page;
