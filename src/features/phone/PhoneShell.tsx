import { useEffect, useMemo, useState } from "react";
import { Bell, Lock, RotateCcw, SlidersHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { DEFAULT_DOCK, MOCK_NOTIFICATIONS, PHONE_APPS, PHONE_MODELS, PHONE_WALLPAPERS, appById } from "./phoneMockData";
import { PhoneControlCenter } from "./PhoneControlCenter";
import { PhoneAppWindow } from "./PhoneAppWindow";
import { PhoneFrame } from "./PhoneFrame";
import { PhoneHomeScreen } from "./PhoneHomeScreen";
import { PhoneLockScreen } from "./PhoneLockScreen";
import { PHONE_CHAT_CONTACTS, PHONE_CHAT_CONVERSATIONS, PHONE_CHAT_MESSAGES, PHONE_CHAT_SELF_ID } from "./phoneMessengerMock";
import { PhoneNotificationCenter } from "./PhoneNotificationCenter";
import { PhoneSetupScreen } from "./PhoneSetupScreen";
import { PhoneStatusBar } from "./PhoneStatusBar";
import { clearScopedRuntime, usePhoneScopedState } from "./phoneScopedStorage";
import { clearPhonePrefs, loadPhonePrefs, saveScopedPhonePrefs } from "./phoneStorage";
import { phoneIntegrationStub } from "./phoneIntegration";
import { findPhoneTheme } from "./phoneTheme";
import type {
  PhoneAppId,
  PhoneChatConversation,
  PhoneChatMessage,
  PhoneNotification,
  PhoneNotifyInput,
  PhoneThemeId,
  PhoneWallpaper,
} from "./phoneTypes";

function formatTime(now: Date) {
  return now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function formatDate(now: Date) {
  return now.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "short" });
}

const SYSTEM_APP_IDS = PHONE_APPS.filter((x) => x.isSystem).map((x) => x.id);
const ZEROED_APP_IDS: PhoneAppId[] = ["calls", "messenger", "contacts", "browser", "appStore", "settings"];

export function PhoneShell({ characterId }: { characterId?: string } = {}) {
  const { user } = useAuth();
  const storageScope = characterId || user?.id || user?.email || "anon";
  const [prefsHydrated, setPrefsHydrated] = useState(false);
  const [characterAlias, setCharacterAlias] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());
  const [booting, setBooting] = useState(true);
  const [locked, setLocked] = useState(true);
  const [provisioned, setProvisioned] = useState(false);
  const [battery, setBattery] = useState(87);
  const [signal, setSignal] = useState(3);
  const [isWifiOn, setIsWifiOn] = useState(true);
  const [isBluetoothOn, setIsBluetoothOn] = useState(true);
  const [isFlashlightOn, setIsFlashlightOn] = useState(false);
  const [isSilentOn, setIsSilentOn] = useState(false);
  const [modelId, setModelId] = useState(PHONE_MODELS[0].id);
  const [theme, setTheme] = useState<PhoneThemeId>(PHONE_MODELS[0].defaultTheme);
  const [wallpaper, setWallpaper] = useState<PhoneWallpaper>(PHONE_WALLPAPERS[0]);
  const [installedApps, setInstalledApps] = useState<PhoneAppId[]>(ZEROED_APP_IDS);
  const [openApp, setOpenApp] = useState<PhoneAppId | null>(null);
  const [showNotifCenter, setShowNotifCenter] = useState(false);
  const [showControlCenter, setShowControlCenter] = useState(false);
  const [isMasterMode, setIsMasterMode] = usePhoneScopedState<boolean>(storageScope, "settings.masterMode", false);
  const [notifications, setNotifications] = usePhoneScopedState<PhoneNotification[]>(
    storageScope,
    "runtime.notifications",
    MOCK_NOTIFICATIONS,
  );
  const [chatConversations, setChatConversations] = usePhoneScopedState<PhoneChatConversation[]>(
    storageScope,
    "runtime.chatConversations",
    PHONE_CHAT_CONVERSATIONS,
  );
  const [chatMessages, setChatMessages] = usePhoneScopedState<PhoneChatMessage[]>(
    storageScope,
    "runtime.chatMessages",
    PHONE_CHAT_MESSAGES,
  );

  useEffect(() => {
    let alive = true;

    const baseModel = PHONE_MODELS[0];
    setPrefsHydrated(false);
    setOpenApp(null);
    setShowControlCenter(false);
    setShowNotifCenter(false);
    setModelId(baseModel.id);
    setTheme(baseModel.defaultTheme);
    setWallpaper(PHONE_WALLPAPERS[0]);
    setInstalledApps(ZEROED_APP_IDS);
    setProvisioned(false);

    const applyDeviceState = (
      input: {
        modelId: string;
        theme: PhoneThemeId;
        wallpaperId: string;
        installedApps: PhoneAppId[];
        provisioned: boolean;
      },
    ) => {
      const savedModel = PHONE_MODELS.find((m) => m.id === input.modelId);
      if (savedModel) setModelId(savedModel.id);

      const savedWallpaper = PHONE_WALLPAPERS.find((w) => w.id === input.wallpaperId);
      if (savedWallpaper) setWallpaper(savedWallpaper);

      setTheme(input.theme);
      setProvisioned(input.provisioned);
      if (input.installedApps.length > 0) {
        const merged = Array.from(new Set([...SYSTEM_APP_IDS, ...input.installedApps]));
        setInstalledApps(merged);
      }
    };

    const hydrate = async () => {
      const localDevice = loadPhonePrefs(storageScope);
      if (localDevice) applyDeviceState(localDevice);

      if (characterId) {
        const remoteDevice = await phoneIntegrationStub.loadDevice(characterId);
        if (!alive) return;
        if (remoteDevice) applyDeviceState(remoteDevice);
      }

      if (!alive) return;
      setPrefsHydrated(true);
    };

    void hydrate();
    return () => {
      alive = false;
    };
  }, [storageScope, characterId]);

  useEffect(() => {
    if (!prefsHydrated) return;
    const safeInstalled = Array.from(new Set([...SYSTEM_APP_IDS, ...installedApps]));
    const snapshot = {
      modelId,
      theme,
      wallpaperId: wallpaper.id,
      installedApps: safeInstalled,
      provisioned,
    };

    saveScopedPhonePrefs(snapshot, storageScope);
    if (characterId) {
      void phoneIntegrationStub.saveDevice(characterId, snapshot);
    }
  }, [prefsHydrated, modelId, theme, wallpaper.id, installedApps, provisioned, storageScope, characterId]);

  useEffect(() => {
    const t = window.setTimeout(() => setBooting(false), 1200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000 * 15);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let alive = true;
    if (!characterId) {
      setCharacterAlias(null);
      return;
    }
    phoneIntegrationStub.loadCharacter(characterId).then((snapshot) => {
      if (!alive) return;
      const alias = snapshot?.codename?.trim() || snapshot?.name?.trim() || null;
      setCharacterAlias(alias);
    });
    return () => {
      alive = false;
    };
  }, [characterId]);

  useEffect(() => {
    const drift = window.setInterval(() => {
      setBattery((b) => (b <= 12 ? 94 : b - 1));
      setSignal((s) => (s <= 1 ? 4 : s - 1));
    }, 1000 * 45);
    return () => window.clearInterval(drift);
  }, []);

  const model = useMemo(
    () => PHONE_MODELS.find((x) => x.id === modelId) ?? PHONE_MODELS[0],
    [modelId],
  );
  const themeTokens = findPhoneTheme(theme);
  const appList = useMemo(
    () => installedApps.map((id) => appById(id)).filter(Boolean),
    [installedApps],
  );
  const characterName = characterAlias || (user?.email || "Personagem").split("@")[0];
  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleModelChange = (nextId: string) => {
    const next = PHONE_MODELS.find((x) => x.id === nextId);
    if (!next) return;
    setModelId(next.id);
    setTheme(next.defaultTheme);
    setInstalledApps((prev) => {
      const merged = [...next.defaultApps, ...prev.filter((p) => !next.defaultApps.includes(p))];
      return Array.from(new Set(merged));
    });
  };

  const handleInstall = (id: PhoneAppId) => {
    setInstalledApps((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setNotifications((prev) => [
      {
        id: `install-${Date.now()}`,
        appId: "appStore",
        title: "Aurora Store",
        body: `${appById(id).name} instalado.`,
        atISO: new Date().toISOString(),
        unread: true,
      },
      ...prev,
    ]);
  };

  const handleRemove = (id: PhoneAppId) => {
    if (appById(id).isSystem) return;
    setInstalledApps((prev) => prev.filter((x) => x !== id));
    if (openApp === id) setOpenApp(null);
  };

  const handleOpenApp = (id: PhoneAppId) => {
    if (!installedApps.includes(id)) return;
    setOpenApp(id);
    setNotifications((prev) => prev.map((n) => (n.appId === id ? { ...n, unread: false } : n)));
  };

  const handleGoHome = () => {
    setOpenApp(null);
  };

  const handlePushNotification = ({ appId, title, body }: PhoneNotifyInput) => {
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        appId,
        title,
        body,
        atISO: new Date().toISOString(),
        unread: true,
      },
      ...prev,
    ]);
  };

  const handleMarkConversationRead = (conversationId: string) => {
    setChatConversations((prev) =>
      prev.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              unreadCount: 0,
            }
          : conversation,
      ),
    );

    setChatMessages((prev) =>
      prev.map((message) => {
        if (message.conversationId !== conversationId) return message;
        if (message.senderId === PHONE_CHAT_SELF_ID) return message;
        return { ...message, status: "read" };
      }),
    );
  };

  const handleSendMessage = (conversationId: string, body: string) => {
    const payload = body.trim();
    if (!payload) return;

    const nowISO = new Date().toISOString();
    const createdId = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const createdMessage: PhoneChatMessage = {
      id: createdId,
      conversationId,
      senderId: PHONE_CHAT_SELF_ID,
      body: payload,
      createdAtISO: nowISO,
      status: "sent",
    };

    setChatMessages((prev) => [...prev, createdMessage]);
    setChatConversations((prev) =>
      prev.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              unreadCount: 0,
              updatedAtISO: nowISO,
            }
          : conversation,
      ),
    );

    window.setTimeout(() => {
      setChatMessages((prev) =>
        prev.map((message) => (message.id === createdId ? { ...message, status: "delivered" } : message)),
      );
    }, 500);
  };

  const handleFactoryReset = () => {
    const ok = window.confirm("Resetar o aparelho e apagar configuracoes locais?");
    if (!ok) return;
    const base = PHONE_MODELS[0];
    clearPhonePrefs(storageScope);
    clearScopedRuntime(storageScope);
    setOpenApp(null);
    setShowControlCenter(false);
    setShowNotifCenter(false);
    setModelId(base.id);
    setTheme(base.defaultTheme);
    setWallpaper(PHONE_WALLPAPERS[0]);
    setInstalledApps(ZEROED_APP_IDS);
    setNotifications([]);
    setChatConversations(PHONE_CHAT_CONVERSATIONS);
    setChatMessages(PHONE_CHAT_MESSAGES);
    setBattery(100);
    setSignal(4);
    setProvisioned(false);
    setLocked(false);
    setBooting(false);
  };

  const handleFinishSetup = () => {
    setInstalledApps((prev) => Array.from(new Set([...SYSTEM_APP_IDS, ...prev])));
    setProvisioned(true);
    setLocked(true);
    setNotifications((prev) => [
      {
        id: `sys-ready-${Date.now()}`,
        appId: "settings",
        title: "Sistema",
        body: "Aparelho configurado e pronto para uso.",
        atISO: new Date().toISOString(),
        unread: true,
      },
      ...prev,
    ]);
  };

  const screenKey = booting ? "boot" : locked ? "lock" : !provisioned ? "setup" : openApp ? `app-${openApp}` : "home";

  if (booting) {
    return (
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex items-center justify-center">
          <PhoneFrame model={model}>
            <div className="flex h-full flex-col items-center justify-center bg-black p-12 text-center">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative mb-8 h-20 w-20 overflow-hidden rounded-3xl bg-zinc-900 ring-1 ring-white/10"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-blue-500/20 to-purple-500/20 animate-pulse" />
                <div className="relative z-10 flex h-full items-center justify-center text-4xl font-black italic tracking-tighter text-white">
                  A
                </div>
              </motion.div>
              <div className="w-full max-w-[140px] space-y-3">
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/5">
                  <motion.div 
                    initial={{ x: "-100%" }}
                    animate={{ x: "0%" }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="h-full w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
                  />
                </div>
                <div className="font-mono text-[8px] font-black uppercase tracking-[0.4em] text-white/20">
                  AuroraOS Loading
                </div>
              </div>
            </div>
          </PhoneFrame>
        </div>
        <div className="eter-panel opacity-50 pointer-events-none">
           <h3 className="eter-section-title">// SISTEMA INICIANDO...</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px] phone-shell-container">
      <div className="flex items-center justify-center">
        <PhoneFrame model={model}>
          <div
            className={`relative flex h-full flex-col bg-gradient-to-b ${themeTokens.shellClass} ${themeTokens.textClass} select-none overflow-hidden`}
            style={{ background: wallpaper.cssBackground }}
          >
            <PhoneStatusBar
              timeLabel={formatTime(now)}
              carrier={model.carrier}
              battery={battery}
              signal={signal}
              notifications={unreadCount}
              isMasterMode={isMasterMode}
            />

            {/* Gesture Handles for Swipe Down */}
            <div className="absolute top-0 left-0 right-0 h-10 z-[110] flex justify-between pointer-events-none touch-none select-none">
              <div 
                className="w-1/2 h-full pointer-events-auto cursor-ns-resize touch-none select-none"
                onPointerDown={(e) => {
                  const startY = e.clientY;
                  const handleMove = (moveEvent: PointerEvent) => {
                    const delta = moveEvent.clientY - startY;
                    if (delta > 30) {
                      setShowNotifCenter(true);
                      window.removeEventListener("pointermove", handleMove);
                    }
                  };
                  window.addEventListener("pointermove", handleMove);
                  window.addEventListener("pointerup", () => window.removeEventListener("pointermove", handleMove), { once: true });
                }}
              />
              <div 
                className="w-1/2 h-full pointer-events-auto cursor-ns-resize touch-none select-none"
                onPointerDown={(e) => {
                  const startY = e.clientY;
                  const handleMove = (moveEvent: PointerEvent) => {
                    const delta = moveEvent.clientY - startY;
                    if (delta > 30) {
                      setShowControlCenter(true);
                      window.removeEventListener("pointermove", handleMove);
                    }
                  };
                  window.addEventListener("pointermove", handleMove);
                  window.addEventListener("pointerup", () => window.removeEventListener("pointermove", handleMove), { once: true });
                }}
              />
            </div>

            {/* Home Indicator Swipe Up */}
            <div className="absolute bottom-0 left-0 right-0 h-12 z-[110] flex items-end justify-center pb-2 pointer-events-none touch-none select-none">
               <motion.div 
                onPointerDown={(e) => {
                  const startY = e.clientY;
                  const handleMove = (moveEvent: PointerEvent) => {
                    const delta = startY - moveEvent.clientY;
                    if (delta > 30) {
                      handleGoHome();
                      window.removeEventListener("pointermove", handleMove);
                    }
                  };
                  window.addEventListener("pointermove", handleMove);
                  window.addEventListener("pointerup", () => window.removeEventListener("pointermove", handleMove), { once: true });
                }}
                className="h-1.5 w-32 rounded-full bg-white/20 backdrop-blur-md pointer-events-auto cursor-ns-resize hover:bg-white/40 active:bg-white/60 transition-colors"
               />
            </div>

            <AnimatePresence>
              {showNotifCenter && (
                <PhoneNotificationCenter
                  notifications={notifications}
                  onMarkAllRead={() => setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })))}
                  onClose={() => setShowNotifCenter(false)}
                />
              )}
              {showControlCenter && (
                <PhoneControlCenter 
                  isWifiOn={isWifiOn}
                  isBluetoothOn={isBluetoothOn}
                  isSignalOn={signal > 0}
                  isFlashlightOn={isFlashlightOn}
                  isSilentOn={isSilentOn}
                  onToggle={(id) => {
                    if (id === "wifi") setIsWifiOn(!isWifiOn);
                    if (id === "bluetooth") setIsBluetoothOn(!isBluetoothOn);
                    if (id === "flashlight") setIsFlashlightOn(!isFlashlightOn);
                    if (id === "silent") setIsSilentOn(!isSilentOn);
                    if (id === "signal") setSignal(s => s > 0 ? 0 : 3);
                  }}
                  onClose={() => setShowControlCenter(false)} 
                />
              )}
            </AnimatePresence>

            <div className="absolute right-3 top-9 z-30 flex gap-1 lg:hidden">
              <button
                type="button"
                onClick={() => setShowNotifCenter(true)}
                className="rounded-full border border-white/20 bg-black/35 p-2 text-slate-100 hover:bg-black/45"
              >
                <Bell className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex-1">
              <div key={screenKey} className="phone-screen-stage h-full">
                {locked ? (
                  <PhoneLockScreen
                    timeLabel={formatTime(now)}
                    dateLabel={formatDate(now)}
                    notifications={notifications}
                    onUnlock={() => setLocked(false)}
                  />
                ) : !provisioned ? (
                  <PhoneSetupScreen
                    model={model}
                    theme={theme}
                    wallpaper={wallpaper}
                    onModelChange={handleModelChange}
                    onThemeChange={setTheme}
                    onWallpaperChange={(id) => {
                      const target = PHONE_WALLPAPERS.find((w) => w.id === id);
                      if (target) setWallpaper(target);
                    }}
                    onFinish={handleFinishSetup}
                  />
                ) : openApp ? (
                  <PhoneAppWindow
                    appId={openApp}
                    characterName={characterName}
                    storageScope={storageScope}
                    isMasterMode={isMasterMode}
                    installed={installedApps}
                    model={model}
                    theme={theme}
                    wallpaper={wallpaper}
                    selfChatId={PHONE_CHAT_SELF_ID}
                    chatContacts={PHONE_CHAT_CONTACTS}
                    chatConversations={chatConversations}
                    chatMessages={chatMessages}
                    onSendMessage={handleSendMessage}
                    onMarkConversationRead={handleMarkConversationRead}
                    onNotify={handlePushNotification}
                    onBack={() => setOpenApp(null)}
                    onHome={() => setOpenApp(null)}
                    onClose={() => setOpenApp(null)}
                    onInstall={handleInstall}
                    onRemove={handleRemove}
                    onModelChange={handleModelChange}
                    onThemeChange={setTheme}
                    onWallpaperChange={(id) => {
                      const target = PHONE_WALLPAPERS.find((w) => w.id === id);
                      if (target) setWallpaper(target);
                    }}
                    onMasterModeChange={setIsMasterMode}
                  />
                ) : (
                  <PhoneHomeScreen
                    apps={appList}
                    dockIds={DEFAULT_DOCK}
                    onOpen={handleOpenApp}
                  />
                )}
              </div>
            </div>
          </div>
        </PhoneFrame>
      </div>

      <div className="eter-panel">
        <h3 className="eter-section-title">// CELULAR DOS PERSONAGENS</h3>
        <p className="mb-3 text-sm text-muted-foreground">
          Painel de personalizacao do aparelho: modelo, tema, wallpaper e apps instalados.
        </p>
        <div className="space-y-2 text-xs text-slate-300">
          <div className={`rounded-lg border p-2 ${themeTokens.panelClass}`}>Modelo ativo: {model.brand} {model.model}</div>
          <div className={`rounded-lg border p-2 ${themeTokens.panelClass}`}>Tema ativo: {themeTokens.label}</div>
          <div className={`rounded-lg border p-2 ${themeTokens.panelClass}`}>Apps instalados: {installedApps.length}</div>
          <div className={`rounded-lg border p-2 ${themeTokens.panelClass}`}>Operadora: {model.carrier}</div>
          {characterId && <div className={`rounded-lg border p-2 ${themeTokens.panelClass}`}>Personagem vinculado: {characterAlias || characterId}</div>}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {PHONE_MODELS.map((m) => (
            <Button
              key={m.id}
              size="sm"
              variant={m.id === model.id ? "default" : "outline"}
              className={m.id === model.id ? "eter-action" : "eter-icon-button"}
              onClick={() => handleModelChange(m.id)}
            >
              {m.brand}
            </Button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" variant="outline" className="eter-icon-button" onClick={handleFactoryReset}>
            <RotateCcw className="h-3.5 w-3.5" />
            Resetar aparelho
          </Button>
          {!provisioned && (
            <span className="rounded-md border border-cyan-300/35 bg-cyan-500/10 px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-cyan-100">
              modo zerado ativo
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
