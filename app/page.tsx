"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";

const CARDS = [
  { id: "card-1", title: "Card 1", detail: "First focusable card (div)" },
  { id: "card-2", title: "Card 2", detail: "Second focusable card (div)" },
  { id: "card-3", title: "Card 3", detail: "Third focusable card (div)" },
];

export default function Home() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activeCard = CARDS.find((c) => c.id === selectedId);

  function openCard(id: string) {
    setSelectedId(id);
    const url = new URL(window.location.href);
    url.searchParams.set("focus", id);
    window.history.replaceState(null, "", url.toString());
  }

  function closeSheet() {
    setSelectedId(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("focus");
    window.history.replaceState(null, "", url.pathname + url.search);
  }

  return (
    <main className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">
          Radix Dialog <code className="font-mono">onFocusOutside</code> Tab
          Switch Repro
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Click Card 1 → click Card 2 → switch browser tabs → click the tab
          header to return and watch the Console.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {CARDS.map((card) => (
          <div
            key={card.id}
            tabIndex={0}
            role="button"
            onClick={() => openCard(card.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openCard(card.id);
              }
            }}
            className="cursor-pointer rounded-xl border border-zinc-300 bg-white p-4 transition hover:bg-zinc-100 focus:ring-2 focus:ring-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:hover:bg-zinc-900 dark:focus:ring-zinc-200"
          >
            <p className="font-semibold">{card.title}</p>
            <p className="mt-1 text-xs text-zinc-500">{card.detail}</p>
          </div>
        ))}
      </div>

      {selectedId && (
        <Dialog.Root
          open={true}
          modal={false}
          onOpenChange={(open) => {
            console.trace("onOpenChange:", open);
            if (!open) {
              closeSheet();
            }
          }}
        >
          <Dialog.Portal>
            <Dialog.Content
              onPointerDownOutside={(e) => e.preventDefault()}
              className="fixed top-0 right-0 z-50 flex h-full w-full max-w-sm flex-col justify-between border-l border-zinc-200 bg-white p-6 shadow-2xl focus:outline-none dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-zinc-800">
                  <Dialog.Title className="text-lg font-bold">
                    {activeCard?.title}
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close"
                      className="rounded-lg border border-zinc-300 px-2.5 py-1 text-sm font-semibold hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
                    >
                      X
                    </button>
                  </Dialog.Close>
                </div>
                <Dialog.Description className="text-sm text-zinc-600 dark:text-zinc-400">
                  {activeCard?.detail} (URL has{" "}
                  <code className="font-mono">?focus={selectedId}</code>).
                </Dialog.Description>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </main>
  );
}
