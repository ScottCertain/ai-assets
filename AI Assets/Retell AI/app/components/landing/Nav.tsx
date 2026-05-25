"use client";

import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Nav() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#"
          className="font-serif text-xl font-semibold tracking-tight text-foreground"
        >
          Picked<span className="text-accent">Up</span>
        </a>
        <Button
          asChild
          size="sm"
          className="gap-2 rounded-full bg-accent hover:bg-accent/90"
        >
          <a href="#demo">
            <Phone className="h-3.5 w-3.5" />
            Try the Demo
          </a>
        </Button>
      </div>
    </nav>
  );
}
