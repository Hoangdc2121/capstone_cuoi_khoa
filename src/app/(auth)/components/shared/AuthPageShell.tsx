import type { ReactNode } from "react";

import AuthHeader from "./AuthHeader";

type AuthPageShellProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export default function AuthPageShell({
  title,
  description,
  children,
}: AuthPageShellProps) {
  return (
    <section className="relative isolate">
      <div className="relative">
        <AuthHeader />

        <div className="pointer-events-none absolute inset-x-0 bottom-16 mx-auto w-full max-w-md px-4 sm:px-6 lg:pointer-events-auto lg:static lg:mt-8 lg:px-0">
          <h1 className="m-0! font-heading text-3xl font-bold leading-tight tracking-tight text-white! lg:text-4xl lg:text-foreground!">
            {title}
          </h1>

          <p className="mb-0! mt-2! text-pretty text-sm leading-6 text-white/90! lg:text-muted-foreground!">
            {description}
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-4 -mt-10 mb-6 rounded-3xl border border-border bg-card p-4 text-card-foreground shadow-lg sm:mx-auto sm:w-[calc(100%-3rem)] sm:max-w-md sm:p-5 lg:mb-0 lg:mt-4 lg:w-full lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
        {children}
      </div>
    </section>
  );
}
