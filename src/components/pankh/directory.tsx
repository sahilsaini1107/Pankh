"use client";
import { useState } from "react";
import { Braces, Network, Search } from "lucide-react";
import { groups, tools } from "./tools";
import { useInquiry } from "./inquiry";
import { useDialogLink } from "./use-dialog-link";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogHeader,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
export function Directory() {
  const { choose } = useInquiry();
  const { follow, onCloseAutoFocus } = useDialogLink();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const matches = groups.flatMap(([name, ids]) =>
    ids.filter((id) =>
      (tools[id][0] + " " + name + " " + tools[id][2])
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    ),
  );
  const visible = open || query ? matches : matches.slice(0, 10);
  return (
    <div className="panel p-5 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">Find your tools</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Select a tool to see what it can do in a workflow.
          </p>
        </div>
        <label className="flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-sm focus-within:ring-2 focus-within:ring-primary sm:w-64">
          <Search size={16} />
          <input
            className="min-w-0 flex-1 outline-none"
            value={query}
            aria-label="Search tools"
            type="search"
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools and tasks"
          />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 lg:grid-cols-5">
        {visible.map((id) => {
          const [name, logo, description] = tools[id];
          return (
            <Dialog key={id}>
              <DialogTrigger className="flex flex-col items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition hover:border-primary/40 hover:bg-primary/5 sm:flex-row sm:justify-start sm:text-left">
                {logo === "api" ? (
                  <Braces />
                ) : logo === "agents" ? (
                  <Network />
                ) : (
                  <img
                    alt=""
                    src={"/tools/" + logo + ".svg"}
                    className="size-6 shrink-0 object-contain"
                  />
                )}
                {name}
              </DialogTrigger>
              <DialogContent onCloseAutoFocus={onCloseAutoFocus}>
                <DialogHeader>
                  <DialogTitle>{name}</DialogTitle>
                  <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                <DialogClose asChild>
                  <a
                    href="#contact"
                    onClick={() => {
                      choose("Using " + name);
                      follow("#contact");
                    }}
                    className="text-sm font-medium text-primary"
                  >
                    Ask about using {name}
                  </a>
                </DialogClose>
              </DialogContent>
            </Dialog>
          );
        })}
      </div>
      {!matches.length && (
        <p role="status" className="text-sm">
          No matches. We can also work with internal software and file exports.
        </p>
      )}
      {!query && (
        <div className="mt-5 text-center">
          <Button
            variant="outline"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open
              ? "Show fewer tools"
              : "Show all " + matches.length + " tools"}
          </Button>
        </div>
      )}
    </div>
  );
}
