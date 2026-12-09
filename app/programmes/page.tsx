import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import ProgrammeSlider from "@/components/ProgrammeSlider";

export const metadata: Metadata = { title: "Programmes · Yogeek Shiksha Foundation" };

export default function ProgrammesPage() {
  return (
    <main>
      <PageHeader
        title={
          <>
            WHAT A CHILD GETS
            <br />
            AT OUR CENTRES
          </>
        }
        lead="Four programmes, free for every enrolled child."
      />
      <section className="section-tight">
        <div className="wrap">
          <ProgrammeSlider />
        </div>
      </section>
    </main>
  );
}
