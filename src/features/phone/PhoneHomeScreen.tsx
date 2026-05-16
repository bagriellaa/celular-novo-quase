import type { PhoneAppDefinition, PhoneAppId } from "./phoneTypes";
import { PhoneAppGrid } from "./PhoneAppGrid";
import { PhoneDock } from "./PhoneDock";

export function PhoneHomeScreen({
  apps,
  dockIds,
  onOpen,
}: {
  apps: PhoneAppDefinition[];
  dockIds: PhoneAppId[];
  onOpen: (id: PhoneAppId) => void;
}) {
  return (
    <div className="flex h-full flex-col pb-3 pt-5">
      <div className="mb-3 px-4">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200">AuroraOS</h3>
      </div>
      <PhoneAppGrid apps={apps} onOpen={onOpen} />
      <PhoneDock apps={apps} dockIds={dockIds} onOpen={onOpen} />
    </div>
  );
}
