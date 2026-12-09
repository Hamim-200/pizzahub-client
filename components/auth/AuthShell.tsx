import type { ReactNode } from "react";
import { Logo } from "@/components/shared/Logo";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      {/* Left: bold brand panel (desktop only) */}
      <div className="relative hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -top-24 -right-24 size-80 rounded-full bg-brand-yellow/90" />
        <div className="absolute -bottom-32 -left-20 size-96 rounded-full bg-black/15" />
        <p className="relative z-10 font-display text-lg font-bold">PizzaHub</p>
        <div className="relative z-10">
          <h2 className="text-5xl leading-tight font-extrabold">
            Hot, fresh pizza,
            <br />
            one tap away.
          </h2>
          <p className="mt-4 max-w-sm text-primary-foreground/85">
            Order from local pizza shops, or run your own restaurant menu on PizzaHub.
          </p>
        </div>
        <p className="relative z-10 text-sm text-primary-foreground/70">
          Trusted by pizza lovers and restaurants.
        </p>
      </div>

      {/* Right: the form */}
      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="mb-6 flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="lg:hidden">
              <Logo />
            </div>
            <h1 className="mt-5 text-4xl font-extrabold lg:mt-0">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}