import { ChevronLeft, House, X } from "lucide-react";
import { appById } from "./phoneMockData";
import { useScrollDrag } from "./useScrollDrag";
import type {
  PhoneAppId,
  PhoneChatContact,
  PhoneChatConversation,
  PhoneChatMessage,
  PhoneModelDefinition,
  PhoneNotifyInput,
  PhoneThemeId,
  PhoneWallpaper,
} from "./phoneTypes";
import { AppStoreApp } from "./apps/AppStoreApp";
import { BankApp } from "./apps/BankApp";
import { BrowserApp } from "./apps/BrowserApp";
import { CallsApp } from "./apps/CallsApp";
import { CasinoApp } from "./apps/CasinoApp";
import { ContactsApp } from "./apps/ContactsApp";
import { GalleryApp } from "./apps/GalleryApp";
import { GamesHubApp } from "./apps/GamesHubApp";
import { MessengerApp } from "./apps/MessengerApp";
import { NewsApp } from "./apps/NewsApp";
import { NotesApp } from "./apps/NotesApp";
import { PuzzleApp } from "./apps/PuzzleApp";
import { SettingsApp } from "./apps/SettingsApp";
import { ShopApp } from "./apps/ShopApp";
import { SocialApp } from "./apps/SocialApp";
import { VideoApp } from "./apps/VideoApp";

function renderApp(
  appId: PhoneAppId,
  props: {
    characterName: string;
    storageScope: string;
    isMasterMode?: boolean;
    installed: PhoneAppId[];
    onInstall: (id: PhoneAppId) => void;
    onRemove: (id: PhoneAppId) => void;
    model: PhoneModelDefinition;
    theme: PhoneThemeId;
    wallpaper: PhoneWallpaper;
    selfChatId: string;
    chatContacts: PhoneChatContact[];
    chatConversations: PhoneChatConversation[];
    chatMessages: PhoneChatMessage[];
    onSendMessage: (conversationId: string, body: string) => void;
    onMarkConversationRead: (conversationId: string) => void;
    onNotify: (input: PhoneNotifyInput) => void;
    onModelChange: (modelId: string) => void;
    onThemeChange: (themeId: PhoneThemeId) => void;
    onWallpaperChange: (wallId: string) => void;
    onMasterModeChange: (val: boolean) => void;
  },
) {
  if (appId === "messenger") {
    return (
      <MessengerApp
        characterName={props.characterName}
        isMasterMode={props.isMasterMode}
        storageScope={props.storageScope}
        selfId={props.selfChatId}
        contacts={props.chatContacts}
        conversations={props.chatConversations}
        messages={props.chatMessages}
        onSendMessage={props.onSendMessage}
        onMarkConversationRead={props.onMarkConversationRead}
      />
    );
  }
  if (appId === "calls") return <CallsApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} onNotify={props.onNotify} />;
  if (appId === "contacts") return <ContactsApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} />;
  if (appId === "bank") return <BankApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} onNotify={props.onNotify} />;
  if (appId === "news") return <NewsApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} />;
  if (appId === "video") return <VideoApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} />;
  if (appId === "social") return <SocialApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} onNotify={props.onNotify} />;
  if (appId === "browser") return <BrowserApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} onNotify={props.onNotify} />;
  if (appId === "shop") return <ShopApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} onNotify={props.onNotify} />;
  if (appId === "casino") return <CasinoApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} onNotify={props.onNotify} />;
  if (appId === "gallery") return <GalleryApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} />;
  if (appId === "notes") return <NotesApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} />;
  if (appId === "gamesHub") return <GamesHubApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} onNotify={props.onNotify} />;
  if (appId === "puzzle") return <PuzzleApp characterName={props.characterName} isMasterMode={props.isMasterMode} storageScope={props.storageScope} onNotify={props.onNotify} />;
  if (appId === "appStore") {
    return (
        <AppStoreApp
          characterName={props.characterName}
          isMasterMode={props.isMasterMode}
          storageScope={props.storageScope}
          installed={props.installed}
        onInstall={props.onInstall}
        onRemove={props.onRemove}
      />
    );
  }
  return (
    <SettingsApp
      model={props.model}
      theme={props.theme}
      wallpaper={props.wallpaper}
      isMasterMode={props.isMasterMode}
      onModelChange={props.onModelChange}
      onThemeChange={props.onThemeChange}
      onWallpaperChange={props.onWallpaperChange}
      onMasterModeChange={props.onMasterModeChange}
    />
  );
}

export function PhoneAppWindow({
  appId,
  characterName,
  storageScope,
  isMasterMode,
  installed,
  model,
  theme,
  wallpaper,
  selfChatId,
  chatContacts,
  chatConversations,
  chatMessages,
  onSendMessage,
  onMarkConversationRead,
  onNotify,
  onBack,
  onHome,
  onClose,
  onInstall,
  onRemove,
  onModelChange,
  onThemeChange,
  onWallpaperChange,
  onMasterModeChange,
}: {
  appId: PhoneAppId;
  characterName: string;
  storageScope: string;
  isMasterMode?: boolean;
  installed: PhoneAppId[];
  model: PhoneModelDefinition;
  theme: PhoneThemeId;
  wallpaper: PhoneWallpaper;
  selfChatId: string;
  chatContacts: PhoneChatContact[];
  chatConversations: PhoneChatConversation[];
  chatMessages: PhoneChatMessage[];
  onSendMessage: (conversationId: string, body: string) => void;
  onMarkConversationRead: (conversationId: string) => void;
  onNotify: (input: PhoneNotifyInput) => void;
  onBack: () => void;
  onHome: () => void;
  onClose: () => void;
  onInstall: (id: PhoneAppId) => void;
  onRemove: (id: PhoneAppId) => void;
  onModelChange: (modelId: string) => void;
  onThemeChange: (themeId: PhoneThemeId) => void;
  onWallpaperChange: (wallId: string) => void;
  onMasterModeChange: (val: boolean) => void;
}) {
  const app = appById(appId);
  const { ref: scrollRef, props: scrollProps } = useScrollDrag();

  return (
    <div className="flex h-full flex-col select-none">
      <div className="flex h-14 items-center justify-between border-b border-white/10 bg-black/40 px-3 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <button type="button" className="rounded-full p-2 text-white/70 hover:bg-white/10" onClick={onBack}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" className="rounded-full p-2 text-white/70 hover:bg-white/10" onClick={onHome}>
            <House className="h-5 w-5" />
          </button>
        </div>
        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">{app.name}</div>
        <button type="button" className="rounded-full p-2 text-white/70 hover:bg-white/10" onClick={onClose}>
          <X className="h-5 w-5" />
        </button>
      </div>

      <div 
        className="flex-1 h-full min-h-0 overflow-hidden flex flex-col"
      >
        {renderApp(appId, {
          characterName,
          storageScope,
          isMasterMode,
          installed,
          onInstall,
          onRemove,
          model,
          theme,
          wallpaper,
          selfChatId,
          chatContacts,
          chatConversations,
          chatMessages,
          onSendMessage,
          onMarkConversationRead,
          onNotify,
          onModelChange,
          onThemeChange,
          onWallpaperChange,
          onMasterModeChange,
        })}
      </div>
    </div>
  );
}
