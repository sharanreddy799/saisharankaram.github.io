import Image from "next/image";

const Portrait = () => {
  return (
    <figure className="rise mx-auto w-full max-w-[280px] lg:max-w-none">
      <div className="border border-ink bg-black">
        <Image
          src="/assets/photo.png"
          alt="Bitmoji portrait of Sai Sharan Karam"
          width={512}
          height={512}
          priority
          className="h-auto w-full object-contain"
        />
      </div>
      <figcaption className="mt-3 font-serif text-sm italic leading-snug text-mist">
        Systems thinker
      </figcaption>
    </figure>
  );
};

export default Portrait;
