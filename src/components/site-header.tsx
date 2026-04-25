"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/data/site-content";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="z-40 bg-white">
      <div className="mx-auto w-full max-w-[980px] px-4 py-4 md:px-0 md:py-6">
        <div className="flex items-center justify-between md:hidden">
          <Link href="/" className="inline-flex items-center">
            <Image
              src="/cedic-logo.jpg"
              alt="CEDIC Centro de Investigacion Clinica"
              width={297}
              height={110}
              priority
              style={{ width: 170, height: "auto" }}
            />
          </Link>
          <button
            type="button"
            className="rounded-md border border-slate-300 px-3 py-1 text-sm text-slate-800"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-controls="site-mobile-nav"
            aria-label={open ? "Cerrar menu" : "Abrir menu"}
          >
            Menu
          </button>
        </div>

        <div className="hidden flex-col items-center md:flex">
          <Link href="/" className="inline-flex items-center">
            <Image
              src="/cedic-logo.jpg"
              alt="CEDIC Centro de Investigacion Clinica"
              width={297}
              height={110}
              priority
              style={{ width: 198, height: "auto" }}
            />
          </Link>
          <nav className="mt-5 flex items-center gap-7">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-0 py-0 text-[18px] transition ${
                    active ? "font-normal text-neutral-900" : "text-neutral-900 hover:text-neutral-700"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

      </div>
      <nav
        id="site-mobile-nav"
        className={`border-t border-slate-100 px-4 py-2 md:hidden ${open ? "" : "hidden"}`}
        aria-hidden={!open}
      >
        <div className="mx-auto flex w-full max-w-[980px] flex-col">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => {
                window.setTimeout(() => setOpen(false), 0);
              }}
              className="rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
