import { ConfigProvider } from "antd";

import AppSkeleton from "@/components/common/AppSkeleton";
import Container from "@/components/common/Container";

import ProfileHero from "./hero/ProfileHero";

function ProfileInfoSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="min-w-0 rounded-2xl border border-border bg-card p-4 shadow-lg sm:p-5 lg:p-6 lg:shadow-none"
    >
      <div className="flex items-center gap-3 lg:flex-col lg:gap-4">
        <AppSkeleton className="size-14 shrink-0 rounded-full lg:size-28" />

        <div className="grid min-w-0 flex-1 gap-2 lg:justify-items-center">
          <AppSkeleton className="h-5 w-36 max-w-full rounded-md" />
          <AppSkeleton className="h-4 w-24 max-w-full rounded-md" />
        </div>
      </div>

      <div className="mt-4 grid gap-3 border-t border-border pt-4">
        <AppSkeleton className="h-4 w-4/5 rounded-md" />
        <AppSkeleton className="h-4 w-3/5 rounded-md" />
        <AppSkeleton className="h-4 w-2/3 rounded-md" />
      </div>
    </div>
  );
}

export default function ProfilePageSkeleton() {
  return (
    <ConfigProvider
      theme={{
        components: {
          Skeleton: {
            gradientFromColor: "var(--muted)",
            gradientToColor: "var(--accent)",
          },
        },
      }}
    >
      <main className="pb-24 lg:pb-16">
        <p role="status" className="sr-only">
          Đang tải hồ sơ cá nhân…
        </p>

        <ProfileHero
          imageSrc="/img/profile_hero.png"
          mobileCard={<ProfileInfoSkeleton />}
        />

        <Container className="pt-6 sm:pt-8">
          <div className="grid items-start gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] xl:gap-10">
            <div className="hidden min-w-0 lg:block">
              <ProfileInfoSkeleton />
            </div>

            <div aria-hidden="true" className="min-w-0">
              <AppSkeleton className="h-6 w-40 max-w-full rounded-md sm:h-7" />

              <ul className="m-0 mt-4 list-none divide-y divide-border p-0">
                {[0, 1].map((index) => (
                  <li
                    key={index}
                    className="grid min-w-0 gap-3 rounded-2xl p-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-center sm:gap-4 sm:p-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-5"
                  >
                    <AppSkeleton className="aspect-video w-full rounded-xl" />

                    <div className="grid min-w-0 gap-2">
                      <AppSkeleton className="h-3 w-2/5 rounded-md" />
                      <AppSkeleton className="h-5 w-4/5 rounded-md" />
                      <AppSkeleton className="mt-1 h-12 w-full rounded-lg" />
                      <AppSkeleton className="h-3 w-3/5 rounded-md" />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </main>
    </ConfigProvider>
  );
}
