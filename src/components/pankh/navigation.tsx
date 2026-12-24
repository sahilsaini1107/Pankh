"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";
import { Mark } from "./logo";
import { useDialogLink } from "./use-dialog-link";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Examples", href: "/#work" },
  { label: "Industries", href: "/#industries" },
  { label: "Ways to work", href: "/#programs" },
  { label: "Process", href: "/#process" },
  { label: "Technology", href: "/#tech-stack" },
  { label: "FAQ", href: "/#faq" },
];

/** Set `contact` when the page has no contact form of its own. */
export function Navigation({ contact = "#contact" }: { contact?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const { follow, onCloseAutoFocus } = useDialogLink();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={cn(
        // This class stops the header shifting when a menu hides the scrollbar.
        "right-scroll-bar-position fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled
          ? "bg-background/90 backdrop-blur-xl shadow-sm"
          : "border-transparent bg-background/95",
      )}
    >
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="studio-shell flex h-16 items-center justify-between lg:h-20">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5"
          aria-label="Pankh home"
          onClick={() => {
            if (window.location.pathname === "/") window.scrollTo({ top: 0 });
          }}
        >
          <Mark size={40} />
          <span className="text-xl font-bold tracking-tight">Pankh</span>
        </Link>

        <nav className="hidden items-center lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground xl:px-3"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a className="studio-cta small" href={contact}>
            Start a project
          </a>
          <Dialog>
            <DialogTrigger
              className="grid size-11 place-items-center rounded-lg hover:bg-secondary lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </DialogTrigger>
            <DialogPortal>
              <DialogOverlay className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 lg:hidden" />
              <DialogContent
                aria-describedby={undefined}
                onCloseAutoFocus={onCloseAutoFocus}
                className="fixed inset-y-0 right-0 z-50 flex w-72 flex-col border-l bg-background duration-300 data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right lg:hidden"
              >
                <div className="flex items-center justify-between border-b py-2.5 pr-3 pl-5">
                  <DialogTitle className="text-lg font-bold">Menu</DialogTitle>
                  <DialogClose
                    className="grid size-11 place-items-center rounded-lg hover:bg-secondary"
                    aria-label="Close menu"
                  >
                    <X size={20} />
                  </DialogClose>
                </div>
                <nav
                  className="flex flex-col gap-1 overflow-y-auto p-3"
                  aria-label="Main"
                >
                  {navLinks.map((link) => (
                    <DialogClose key={link.href} asChild>
                      <a
                        href={link.href}
                        onClick={() => follow(link.href.slice(1))}
                        className="rounded-lg px-3 py-3 font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    </DialogClose>
                  ))}
                </nav>
              </DialogContent>
            </DialogPortal>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
