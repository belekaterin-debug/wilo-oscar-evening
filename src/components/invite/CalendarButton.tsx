import * as Menu from "@radix-ui/react-dropdown-menu";

import { downloadIcs, googleCalendarUrl } from "@/lib/event";

const itemClass =
  "flex cursor-pointer items-center justify-between gap-4 px-4 py-3 font-mono text-sm text-popover-foreground outline-hidden select-none data-[highlighted]:bg-primary data-[highlighted]:text-primary-foreground";

export function CalendarButton({ className = "" }: { className?: string }) {
  return (
    <Menu.Root>
      <Menu.Trigger
        className={`inline-flex items-center justify-center gap-2 border border-primary px-5 py-3.5 text-center font-mono text-sm font-bold tracking-wider text-gold-soft uppercase transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden data-[state=open]:bg-primary data-[state=open]:text-primary-foreground ${className}`}
      >
        Занести в график (Добавить в календарь)
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content
          sideOffset={6}
          align="start"
          className="z-50 min-w-(--radix-dropdown-menu-trigger-width) border border-primary bg-popover shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0"
        >
          <Menu.Item asChild className={itemClass}>
            <a href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer">
              Google Календарь <span aria-hidden="true">↗</span>
            </a>
          </Menu.Item>
          <Menu.Item className={`${itemClass} border-t border-border`} onSelect={downloadIcs}>
            Apple / Outlook (.ics файл) <span aria-hidden="true">↓</span>
          </Menu.Item>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}
