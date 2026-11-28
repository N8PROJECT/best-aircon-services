"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { company } from "../data/site";

const revealStyles = {
  rise: { y: 32 },
  drop: { y: -24 },
  left: { x: -28 },
  right: { x: 28 },
  zoom: { scale: 0.92 },
  settle: { scale: 1.04 },
  tilt: { rotate: -3, y: 16 },
  diagonal: { x: 16, y: 24 },
  fade: {},
};

export function Reveal({ children, className, delay = 0, effect = "rise" }: {
  children: ReactNode;
  className?: string;
  delay?: number;
  effect?: keyof typeof revealStyles;
}) {
  const reducedMotion = useReducedMotion();
  return <motion.div className={className} initial={false} variants={{
    rest: { opacity: 0.65, ...revealStyles[effect], transition: { duration: 0 } },
    entered: { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, transition: { delay, duration: 0.55, ease: [0.2, 0.8, 0.2, 1] } },
  }} whileInView={reducedMotion ? undefined : "entered"} animate={reducedMotion ? undefined : "rest"}
  viewport={{ once: false, amount: 0.12 }} data-reveal>
    {children}
  </motion.div>;
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <header className="site-header" data-scrolled={scrolled}>
    <div className="shell header flex items-center justify-between">
      <Logo />
      <nav className="desktop-nav items-center" aria-label="Main navigation"><NavLinks /></nav>
      <MobileNav />
    </div>
  </header>;
}

export function Logo() {
  return <Link className="logo" href="/" aria-label={company.name + " home"}>
    <Image src="/images/logo.png" alt="" width={2038} height={771} sizes="(max-width: 767px) 132px, 178px" />
  </Link>;
}

export function NavLinks() {
  return <>
    <Link href="/services">Services</Link><Link href="/#reviews">Reviews</Link>
    <Link href="/#location">Location</Link>
  </>;
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return <div className="mobile-nav" onKeyDown={(event) => {
    if (event.key === "Escape" && open) { setOpen(false); button.current?.focus(); }
  }}>
    <button ref={button} className="round menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
      {open ? <X /> : <Menu />}
    </button>
    <nav id="mobile-menu" hidden={!open} aria-label="Mobile navigation" onClick={(event) => {
      if ((event.target as HTMLElement).closest("a")) setOpen(false);
    }}>
      <NavLinks />
    </nav>
  </div>;
}
