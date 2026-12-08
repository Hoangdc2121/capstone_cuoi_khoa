import AppSkeleton from "@/components/common/AppSkeleton";
import Container from "@/components/common/Container";

export default function ExploreHeroSkeleton() {
  return (
    <section role="status" className="relative isolate overflow-hidden">
      <span className="sr-only">Đang tải trang Khám phá…</span>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-muted-foreground/25 via-muted to-background"
      />

      <Container className="relative">
        <div
          aria-hidden="true"
          className="mx-auto flex min-h-[480px] max-w-7xl flex-col items-center justify-center gap-4 px-4 pb-12 pt-24 lg:min-h-[600px]"
        >
          <AppSkeleton className="h-12 w-4/5 rounded-2xl bg-muted-foreground/20 sm:h-20 lg:w-[70%]" />
          <AppSkeleton className="h-12 w-3/4 rounded-2xl bg-muted-foreground/20 sm:h-20 lg:w-[66%]" />
          <AppSkeleton className="mt-2 h-5 w-2/3 rounded-full bg-muted-foreground/20 lg:w-[58%]" />
          <AppSkeleton className="mt-7 h-16 w-full rounded-full bg-muted-foreground/20 sm:h-24" />
        </div>
      </Container>
    </section>
  );
}
