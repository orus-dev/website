"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { Icon, type IconName } from "./icon";

type ProductCardProps = {
  name: string;
  icon: IconName;
  summary: string;
  preview: string;
  status: string;
  children: ReactNode;
};

export function ProductCard({ name, icon, summary, preview, status, children }: ProductCardProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-line bg-surface hover:border-primary/24 hover:bg-hover motion-safe:transition-colors has-focus-visible:outline-2 has-focus-visible:outline-accent has-focus-visible:outline-offset-3 tablet:max-cards:grid tablet:max-cards:grid-cols-[1fr_48%]">
      <div className="p-6 pb-0 max-[361px]:px-[18px] tablet:max-cards:self-center tablet:max-cards:pb-6 cards:p-[clamp(18px,2vw,30px)] cards:pb-0">
        <h3 className="text-[clamp(20px,1.6vw,24px)] leading-[1.3] font-[490] tracking-[-.032em]">
          <button
            type="button"
            aria-haspopup="dialog"
            aria-controls={icon + "-info"}
            onClick={() => dialog.current?.showModal()}
            className="flex w-full items-center gap-2 after:absolute after:inset-0 focus-visible:outline-none wide:gap-3"
          >
            <Icon name={icon} className="size-[26px] shrink-0 stroke-[1.5]" />
            {name}
            <Icon name="arrow" className="ml-auto size-[23px] -rotate-45 text-muted group-hover:text-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
          </button>
        </h3>
        <p className="mt-[13px] text-muted tablet:text-[15px] cards:text-[clamp(14px,1.12vw,16px)] cards:max-wide:min-h-[3.1em]">
          {summary}
        </p>
      </div>
      <Image
        src={preview}
        width={360}
        height={170}
        alt=""
        className="pointer-events-none mt-[26px] h-auto w-full self-end mask-b-from-40% motion-safe:transition-transform motion-safe:duration-350 motion-safe:group-hover:-translate-y-[5px] cards:mt-3 wide:mt-7 light:hue-rotate-180 light:invert"
      />
      <dialog
        ref={dialog}
        id={icon + "-info"}
        aria-labelledby={icon + "-name"}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[92%] max-w-[530px] rounded-[20px] border border-line bg-canvas text-primary backdrop:bg-ink/60 backdrop:backdrop-blur-[6px]"
      >
        <form method="dialog" className="absolute top-[15px] right-[15px]">
          <button aria-label="Close" className="rounded-full p-2.5 hover:bg-hover">
            <Icon name="close" />
          </button>
        </form>
        <div className="copy p-[clamp(24px,4vw,42px)] max-[461px]:[&_p]:text-base">
          <Icon name={icon} className="size-[38px] stroke-[1.4]" />
          <h2 id={icon + "-name"} className="mt-4 mb-1.5">{name}</h2>
          <span className="text-sm text-muted">{status}</span>
          {children}
        </div>
      </dialog>
    </article>
  );
}
