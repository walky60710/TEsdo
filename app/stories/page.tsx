import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import StoryGrid from "@/components/StoryGrid";

export const metadata: Metadata = { title: "Stories · Yogeek Shiksha Foundation" };

export default function StoriesPage() {
  return (
    <main>
      <PageHeader
        title={
          <>
            STORIES FROM
            <br />
            OUR CENTRES
          </>
        }
        lead="Told by parents, teachers and volunteers. Every story is shared with their permission."
      />
      <StoryGrid />
    </main>
  );
}
