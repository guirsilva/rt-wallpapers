"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/shared/icons";
import { Button } from "@/components/ui/button";
import { navItems, quoteHref, site } from "@/lib/site";
import { cn } from "@/lib/utils";

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex items-center gap-3 text-carbon"
      aria-label={`${site.name} — Home`}
    >
      <BrandMark className="size-8" />
      <span className="font-heading text-[1.15rem] font-semibold tracking-[-0.02em]">
        RT Wallpapers
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 h-(--nav-h) border-b bg-white transition-[border-color,box-shadow] duration-300",
        scrolled
          ? "border-silver shadow-[0_8px_24px_-18px_rgb(17_17_17/0.5)]"
          : "border-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-full max-w-[1240px] items-center justify-between px-5 sm:px-8"
      >
        <Brand />

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative px-4 py-2 text-[0.95rem] font-medium text-slate transition-colors hover:text-carbon",
                "after:absolute after:inset-x-4 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-carbon after:transition-transform after:duration-300",
                "hover:after:scale-x-100 aria-[current=page]:text-carbon aria-[current=page]:after:scale-x-100",
              )}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild size="sm" className="ml-4 px-5">
            <Link
              href={quoteHref}
              aria-current={isActive(quoteHref) ? "page" : undefined}
            >
              Get a Free Quote
              <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
            </Link>
          </Button>
        </div>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-6" />
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-carbon/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
            <Dialog.Content className="fixed inset-x-0 top-0 z-50 border-b border-silver bg-white data-[state=closed]:animate-out data-[state=closed]:slide-out-to-top data-[state=open]:animate-in data-[state=open]:slide-in-from-top">
              <Dialog.Title className="sr-only">Menu</Dialog.Title>
              <Dialog.Description className="sr-only">
                Site navigation
              </Dialog.Description>
              <div className="flex h-(--nav-h) items-center justify-between px-5 sm:px-8">
                <Brand onClick={() => setOpen(false)} />
                <Dialog.Close asChild>
                  <Button variant="ghost" size="icon" aria-label="Close menu">
                    <X className="size-6" />
                  </Button>
                </Dialog.Close>
              </div>
              <div className="flex flex-col border-t border-silver px-5 pt-2 pb-6 sm:px-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex items-center justify-between border-b border-silver py-4 text-lg font-medium text-slate aria-[current=page]:text-carbon"
                  >
                    {item.label}
                    <ArrowRight className="size-4 text-steel" />
                  </Link>
                ))}
                <Button asChild className="mt-6 w-full">
                  <Link href={quoteHref} onClick={() => setOpen(false)}>
                    Get a Free Quote
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </nav>
    </header>
  );
}
