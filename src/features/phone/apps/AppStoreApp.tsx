import { PhoneAppStore } from "../PhoneAppStore";
import type { PhoneAppId, PhoneAppRenderProps } from "../phoneTypes";

export function AppStoreApp({
  characterName,
  installed,
  onInstall,
  onRemove,
}: PhoneAppRenderProps & {
  installed: PhoneAppId[];
  onInstall: (id: PhoneAppId) => void;
  onRemove: (id: PhoneAppId) => void;
}) {
  return (
    <div className="flex h-full flex-col bg-zinc-950 text-white overflow-hidden select-none">
      <PhoneAppStore installed={installed} onInstall={onInstall} onRemove={onRemove} />
    </div>
  );
}

