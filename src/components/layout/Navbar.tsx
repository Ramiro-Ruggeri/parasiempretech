"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { whatsappLinkFrom } from "@/lib/whatsapp"; // ✅ agregado

// --- Colores de marca ---
const VERDE = "#10B981";
const CELESTE = "#6EE7F9";

// --- Logo principal ---
function Logo() {
  return (
    <Link href="/" aria-label="Volver al inicio - ParaSiempreTech">
      <div className="font-jetbrains-mono text-xl font-bold tracking-tighter whitespace-nowrap select-none">
        <span style={{ color: VERDE }}>&lt;</span>
        <span style={{ color: CELESTE }}>para</span>
        <span>siempre</span>
        <span style={{ color: CELESTE }}>tech</span>
        <span style={{ color: VERDE }}> /&gt;</span>
      </div>
    </Link>
  );
}

// --- Navbar ---
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/servicios", label: "Servicios" },
    { href: "/proceso", label: "Proceso" },
    { href: "/tecnologias", label: "Tecnologías" },
    { href: "/industrias", label: "Industrias" },
    { href: "/faq", label: "FAQ" },
    { href: "/contacto", label: "Contacto" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-md">
      {/* Contenedor principal */}
      <div className="mx-auto max-w-7xl px-4 h-16 grid grid-cols-3 items-center">
        {/* IZQUIERDA - Navegación Desktop */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition relative 
                ${
                  isActive
                    ? "text-white after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-full after:bg-gradient-to-r after:from-emerald-400 after:to-sky-400"
                    : "text-zinc-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CENTRO - Logo */}
        <div className="justify-self-center">
          <Logo />
        </div>

        {/* DERECHA - Acciones */}
        <div className="flex items-center justify-end gap-3">
          <a
            href="https://www.instagram.com/parasiempre.tech"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline text-sm text-zinc-300 hover:text-white transition"
          >
            Instagram
          </a>

          {/* ✅ WhatsApp con mensaje predefinido */}
          <a
            href={whatsappLinkFrom("Navbar")}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline text-sm text-zinc-300 hover:text-white transition"
          >
            WhatsApp
          </a>

          {/* Menú mobile */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden rounded-md border border-white/20 px-3 py-1 text-sm hover:border-white/40 transition"
          >
            {open ? "Cerrar" : "Menú"}
          </button>
        </div>
      </div>

      {/* Drawer mobile */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/92 backdrop-blur-lg animate-fadeIn">
          <div className="mx-auto max-w-7xl px-4 py-4 grid gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-sm text-zinc-300 hover:text-white transition ${
                  pathname === link.href ? "text-white" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://www.instagram.com/parasiempre.tech"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-zinc-300 hover:text-white transition"
            >
              Instagram
            </a>

            {/* ✅ WhatsApp mobile también con mensaje */}
            <a
              href={whatsappLinkFrom("Navbar - Mobile")}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-zinc-300 hover:text-white transition"
              onClick={() => setOpen(false)}
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
