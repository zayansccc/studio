"use client";

import { Package2 } from "lucide-react";
import Link from 'next/link';
import { NavLink } from "./nav-link";

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 md:px-6">
      <Link href="/" className="flex items-center gap-2 text-lg font-semibold md:text-base">
        <Package2 className="h-6 w-6 text-primary" />
        <span className="sr-only">Product Portfolio Navigator</span>
      </Link>
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <h1 className="text-xl font-bold text-foreground">Product Portfolio Navigator</h1>
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
          <NavLink href="/">Summary</NavLink>
          <NavLink href="/progress">Progress</NavLink>
          <NavLink href="/roadmap">Roadmap</NavLink>
        </nav>
      </div>
    </header>
  );
}
