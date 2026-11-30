"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mark, Wordmark } from "@/components/ui/logo";
import { WaitlistLink } from "@/components/ui/waitlist-link";
import { productLinks } from "@/content/navigation";

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink">
      <div className="shell flex h-16 items-center justify-between gap-4 nav:h-[4.5rem]">
        <HomeLink />
        <nav aria-label="Main" className="hidden items-center gap-1 nav:flex">
          <ProductMenu key={pathname} pathname={pathname} />
          <NavLink href="/about" current={pathname === "/about"}>
            About
          </NavLink>
          <NavLink href="/#faq">FAQ</NavLink>
          <WaitlistLink location="header" className="ml-4 min-h-11 px-6 text-[0.9375rem]" />
        </nav>
        <div className="flex items-center gap-1 nav:hidden">
          <WaitlistLink location="header" className="min-h-11 px-4 text-sm">
            Join Waitlist
          </WaitlistLink>
          <button
            type="button"
            className="grid size-11 place-items-center"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
          >
            <Menu className="size-6" aria-hidden="true" />
            <span className="sr-only">Open menu</span>
          </button>
        </div>
      </div>

      <dialog ref={menu} className="menu-dialog" aria-label="Menu">
        <div className="flex min-h-full flex-col">
          <div className="shell flex h-16 shrink-0 items-center justify-between">
            <HomeLink onNavigate={closeMenu} />
            <button type="button" className="grid size-11 place-items-center" onClick={closeMenu}>
              <X className="size-6" aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-between py-6">
            <ul>
              {[
                { href: "/product", label: "Product" },
                ...productLinks,
                { href: "/about", label: "About" },
                { href: "/#faq", label: "FAQ" },
                { href: "/contact", label: "Contact" },
              ].map((link, index) => (
                <li key={link.href} style={{ "--i": index } as React.CSSProperties}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className="block py-2 text-[1.75rem] leading-tight font-semibold tracking-tight [font-stretch:112%] aria-[current=page]:text-muted"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <WaitlistLink location="menu" className="mt-8 w-full" onNavigate={closeMenu} />
          </nav>
        </div>
      </dialog>
    </header>
  );
}

function HomeLink({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className="flex min-h-11 items-center gap-3"
      aria-label="FITWIT home"
    >
      <Mark className="h-7 w-auto" />
      <Wordmark className="h-[0.9rem] w-auto max-[22rem]:hidden" />
    </Link>
  );
}

function NavLink({
  href,
  current = false,
  children,
}: {
  href: string;
  current?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className="px-4 py-2.5 text-[0.9375rem] font-medium text-fg-2 transition-colors hover:text-fg aria-[current=page]:text-fg"
    >
      {children}
    </Link>
  );
}

function ProductMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = ["/product", ...productLinks.map((link) => link.href)].includes(pathname);

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="product-menu"
        onClick={() => setOpen((value) => !value)}
        className={`flex items-center gap-1.5 px-4 py-2.5 text-[0.9375rem] font-medium transition-colors hover:text-fg ${open || active ? "text-fg" : "text-fg-2"}`}
      >
        Product
        <ChevronDown
          className={`size-4 transition-transform duration-300 ease-out ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div
        id="product-menu"
        hidden={!open}
        className="absolute top-full right-0 mt-4 w-80 border border-line bg-surface p-2"
      >
        <ul>
          {productLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between gap-4 px-4 py-3 transition-colors hover:bg-raised aria-[current=page]:bg-raised"
              >
                <span className="font-semibold">{link.label}</span>
                <span className="text-sm text-fg-2">{link.note}</span>
              </Link>
            </li>
          ))}
          <li className="mt-2 border-t border-line pt-2">
            <Link
              href="/product"
              onClick={() => setOpen(false)}
              className="block px-4 py-3 font-semibold transition-colors hover:bg-raised"
            >
              The whole product
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
