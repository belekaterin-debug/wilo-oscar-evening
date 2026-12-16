import * as Dialog from "@radix-ui/react-dialog";

import type { ProgramNode } from "@/lib/program";
import { NodeIcon } from "./NodeIcon";

export function NodeDialog({ node, onClose }: { node: ProgramNode | null; onClose: () => void }) {
  return (
    <Dialog.Root open={node !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/75 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-primary bg-popover text-popover-foreground shadow-2xl outline-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95">
          {node && (
            <div className="m-1.5 border border-border">
              <div className="flex items-center justify-between border-b border-border px-4 py-2 font-mono text-xs tracking-widest text-gold-soft uppercase">
                <span>Узел {node.code}</span>
                <span>Спецификация</span>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 border-b border-border px-4 py-5">
                <svg
                  viewBox="0 0 48 48"
                  className="size-16 shrink-0 text-gold-soft"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <NodeIcon id={node.id} />
                </svg>
                <Dialog.Title className="text-2xl leading-tight font-bold sm:text-3xl">
                  {node.title}
                </Dialog.Title>
              </div>
              <dl>
                <div className="border-b border-border px-4 py-3">
                  <dt className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                    Тайминг
                  </dt>
                  <dd className="mt-1 font-mono text-base font-medium text-gold-soft">
                    {node.timing}
                  </dd>
                </div>
                <div className="px-4 py-3">
                  <dt className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                    Описание
                  </dt>
                  <Dialog.Description asChild>
                    <dd className="mt-1 leading-relaxed">{node.description}</dd>
                  </Dialog.Description>
                </div>
              </dl>
              <div className="border-t border-border p-3">
                <Dialog.Close className="w-full border border-primary px-4 py-2.5 font-mono text-sm tracking-widest text-gold-soft uppercase transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden">
                  Закрыть
                </Dialog.Close>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
