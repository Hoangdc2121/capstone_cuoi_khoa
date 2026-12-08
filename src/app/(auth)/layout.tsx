import type { ReactNode } from "react";

import AuthBackground from "./components/shared/AuthBackground";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative isolate min-h-dvh bg-background text-foreground lg:bg-transparent">
      <AuthBackground />

      <div className="flex min-h-dvh w-full flex-col lg:items-start lg:p-8">
        <section
          aria-label="Tài khoản Ở Đâu"
          className="flex w-full min-w-0 flex-1 flex-col lg:min-h-[calc(100dvh-4rem)] lg:max-w-115 lg:flex-none lg:rounded-3xl lg:border lg:border-white/25 lg:bg-white/35 lg:px-10 lg:py-6 lg:shadow-lg lg:shadow-black/5 lg:backdrop-blur-xl lg:dark:border-white/10 lg:dark:bg-background/45"
        >
          <div className="flex w-full min-w-0 flex-1 flex-col lg:justify-center lg:py-6">
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
