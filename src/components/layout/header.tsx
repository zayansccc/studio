"use client";

import { Package2 } from "lucide-react";
import Link from 'next/link';
import { NavLink } from "./nav-link";

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold md:text-base">
          <Package2 className="h-6 w-6 text-primary" />
          <span className="sr-only">Product Portfolio Navigator</span>
        </Link>
        <h1 className="text-xl font-bold text-foreground hidden sm:block">Product Portfolio Navigator</h1>
      </div>
      <nav className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-muted p-1 text-muted-foreground">
        <div className="flex items-center gap-2">
          <NavLink href="/">Summary</NavLink>
          <NavLink href="/progress">Progress</NavLink>
          <NavLink href="/roadmap">Roadmap</NavLink>
        </div>
      </nav>
      <div/>
    </header>
  );
}
