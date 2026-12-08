import Image from "next/image";
import type { ReactNode } from "react";

import Container from "@/components/common/Container";
import Reveal from "@/components/common/Reveal";

type ProfileHeroProps = {
  imageSrc: string;
  mobileCard?: ReactNode;
};

export default function ProfileHero({
  imageSrc,
  mobileCard,
}: ProfileHeroProps) {
  return (
    <section
      aria-labelledby="profile-title"
      className="relative isolate grid grid-cols-1 grid-rows-[auto_1fr_1fr] lg:grid-rows-[auto]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 col-start-1 row-start-1 row-end-3 overflow-hidden rounded-b-2xl lg:row-end-2 lg:rounded-none"
      >
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          draggable={false}
          className="select-none object-cover object-center"
        />

        <div className="hero-background-overlay" />
      </div>

      <Container className="relative z-10 col-start-1 row-start-1 w-full">
        <div className="flex flex-col justify-center pb-4 pt-24 sm:pb-5 sm:pt-28 lg:min-h-[600px] lg:pb-16 lg:pt-36">
          <h1
            id="profile-title"
            className="m-0! max-w-3xl font-heading text-3xl! font-semibold! leading-tight! tracking-tight text-primary-foreground! drop-shadow-sm sm:text-5xl! lg:text-6xl!"
          >
            <span className="block overflow-hidden py-1 lg:py-2">
              <Reveal as="span" animation="up" visible duration={0.7}>
                <span className="relative inline-block pb-5 text-secondary">
                  Hồ sơ cá nhân
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 24"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute bottom-0 left-0 h-5 w-full text-primary"
                    fill="none"
                  >
                    <path
                      d="M4 17 Q60 3 120 13 T236 9"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="4 5"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </span>
              </Reveal>
            </span>
          </h1>

          <Reveal
            animation="up"
            visible
            delay={0.15}
            duration={0.7}
            className="mt-3 max-w-lg sm:mt-4"
          >
            <p className="m-0! text-pretty text-sm! leading-6! text-primary-foreground/90! sm:text-base! sm:leading-7!">
              Xem thông tin cá nhân và những chỗ ở bạn đã đặt.
            </p>
          </Reveal>
        </div>
      </Container>

      {mobileCard && (
        <div className="relative z-10 col-start-1 row-start-2 row-end-4 mx-auto w-full max-w-lg px-3 lg:hidden">
          {mobileCard}
        </div>
      )}
    </section>
  );
}
