"use client";

import { useState } from "react";
import { Home, Search, MessageCircle, User, PawPrint } from "lucide-react";

const tabs = [
  { id: "home", label: "Home", icon: Home },
  { id: "Community", label: "Community", icon: Search },
  { id: "shop", label: "shop", icon: MessageCircle },
  { id: "profile", label: "Profile", icon: User },
];

export default function BottomNav() {
  const [active, setActive] = useState("home");

  return (
    <nav className="sticky bottom-0 z-20 mt-2">
      <div className="relative mx-auto max-w-md">
        {/* Centre paw FAB */}
        <button
          aria-label="Create post"
          className="absolute -top-6 left-1/2 z-10 grid h-16 w-16 -translate-x-1/2 place-items-center rounded-full bg-coral-500 text-white shadow-card ring-4 ring-cream-100 transition active:scale-95"
        >
          <PawPrint className="h-7 w-7 fill-current" />
        </button>

        <div className="flex items-center justify-between rounded-t-3xl bg-cream-50 px-6 pb-5 pt-3 shadow-nav">
          {tabs.slice(0, 2).map((t) => (
            <TabButton key={t.id} tab={t} active={active} setActive={setActive} />
          ))}
          <span className="w-16" aria-hidden />
          {tabs.slice(2).map((t) => (
            <TabButton key={t.id} tab={t} active={active} setActive={setActive} />
          ))}
        </div>
      </div>
    </nav>
  );
}

function TabButton({
  tab,
  active,
  setActive,
}: {
  tab: { id: string; label: string; icon: typeof Home };
  active: string;
  setActive: (id: string) => void;
}) {
  const Icon = tab.icon;
  const on = active === tab.id;
  return (
    <button
      onClick={() => setActive(tab.id)}
      className={`flex flex-col items-center gap-1 transition ${
        on ? "text-coral-500" : "text-bark-500"
      }`}
    >
      <Icon className="h-6 w-6" strokeWidth={on ? 2.4 : 2} />
      <span className={`text-[11px] ${on ? "font-700" : "font-500"}`}>{tab.label}</span>
    </button>
  );
}
