"use client";

import { useEffect } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { CATEGORY_LABELS } from "@/lib/categories";
import type { TimelineEvent } from "@/lib/schema";
import { useUiStore } from "@/lib/ui-store";

type CommandPaletteProps = {
  events: TimelineEvent[];
  onPick: (event: TimelineEvent) => void;
  onFilterCategory: (cat: string | null) => void;
};

export function CommandPalette({
  events,
  onPick,
  onFilterCategory,
}: CommandPaletteProps) {
  const open = useUiStore((s) => s.commandOpen);
  const setOpen = useUiStore((s) => s.setCommandOpen);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="bottom" className="max-w-2xl mx-auto">
        <Command>
          <CommandInput placeholder="Search events or filter category…" />
          <CommandList>
            <CommandEmpty>No results.</CommandEmpty>
            <CommandGroup heading="Categories">
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <CommandItem
                  key={key}
                  onSelect={() => {
                    onFilterCategory(key);
                    setOpen(false);
                  }}
                >
                  Filter: {label}
                </CommandItem>
              ))}
              <CommandItem
                onSelect={() => {
                  onFilterCategory(null);
                  setOpen(false);
                }}
              >
                Clear category filter
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Events">
              {events.slice(0, 80).map((event) => (
                <CommandItem
                  key={event.id}
                  onSelect={() => {
                    onPick(event);
                    setOpen(false);
                  }}
                >
                  {event.title}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </SheetContent>
    </Sheet>
  );
}