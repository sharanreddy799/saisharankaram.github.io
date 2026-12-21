import Image from "next/image";

const Portrait = () => {
  return (
    <figure className="relative mx-auto w-full max-w-[320px]">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-accent/50 bg-black shadow-[0_0_0_1px_rgba(213,226,255,0.15),0_0_48px_rgba(213,226,255,0.18)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-[radial-gradient(ellipse_at_top,rgba(213,226,255,0.35),transparent_70%)]"
        />
        <Image
          src="/assets/photo.png"
          alt="Portrait of Sai Sharan Karam"
          width={512}
          height={512}
          priority
          className="relative h-auto w-full object-contain"
        />
        <figcaption className="absolute inset-x-3 bottom-3 z-10">
          <p className="rounded-full border border-white/20 bg-black/75 px-3 py-1.5 text-center font-mono text-[11px] leading-snug text-ink backdrop-blur-sm">
            Seattle, WA · Open to relocating
          </p>
        </figcaption>
      </div>
    </figure>
  );
};

export default Portrait;
