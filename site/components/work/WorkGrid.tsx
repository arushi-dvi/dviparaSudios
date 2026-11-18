"use client";

import { useMemo, useState } from "react";
import type { CaseStudy } from "@/content/types";
import { CaseStudyCard } from "@/components/ui/Cards";
import { SelectField } from "@/components/ui/Fields";
import { Button } from "@/components/ui/Button";

type Opt = { value: string; label: string };

/** /work/ hub grid with client-side filters (E10). No reload. */
export function WorkGrid({
  studies,
  serviceOptions,
  stageOptions,
  industryOptions,
}: {
  studies: CaseStudy[];
  serviceOptions: Opt[];
  stageOptions: Opt[];
  industryOptions: Opt[];
}) {
  const [service, setService] = useState("");
  const [stage, setStage] = useState("");
  const [industry, setIndustry] = useState("");

  const shown = useMemo(
    () =>
      studies.filter(
        (c) =>
          (!service || c.services.includes(service)) &&
          (!stage || c.stage === stage) &&
          (!industry || c.industry === industry),
      ),
    [studies, service, stage, industry],
  );
  const any = (label: string) => [{ value: "", label }];
  const filtered = service || stage || industry;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <SelectField
          id="f-service"
          label="Service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          options={[...any("All services"), ...serviceOptions]}
        />
        <SelectField
          id="f-stage"
          label="Stage"
          value={stage}
          onChange={(e) => setStage(e.target.value)}
          options={[...any("All stages"), ...stageOptions]}
        />
        <SelectField
          id="f-industry"
          label="Industry"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          options={[...any("All industries"), ...industryOptions]}
        />
      </div>
      <p className="text-muted mt-6 text-sm" aria-live="polite">
        Showing {shown.length} of {studies.length}
      </p>
      {shown.length > 0 ? (
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((c) => (
            <CaseStudyCard key={c.slug} study={c} />
          ))}
        </div>
      ) : (
        <div className="rounded-card border-line bg-surface-2 mt-4 border border-dashed p-8 text-center">
          <p className="font-bold">No case studies match these filters yet.</p>
          {filtered && (
            <Button
              variant="link"
              className="mt-2"
              onClick={() => {
                setService("");
                setStage("");
                setIndustry("");
              }}
            >
              Clear filters
            </Button>
          )}
        </div>
      )}
    </>
  );
}
