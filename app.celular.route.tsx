import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PhoneShell } from "@/features/phone/PhoneShell";

export const Route = createFileRoute("/app/celular")({
  validateSearch: z.object({ char: z.string().optional() }),
  component: CelularPage,
});

function CelularPage() {
  const search = Route.useSearch();
  return (
    <div className="eter-page">
      <PhoneShell characterId={search.char} />
    </div>
  );
}
