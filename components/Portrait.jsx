import Image from "next/image";

const Portrait = () => {
  return (
    <figure className="relative mx-auto w-[min(100%,280px)] lg:w-[320px]">
      <Image
        src="/assets/photo.png"
        alt="Bitmoji of Sai Sharan Karam"
        width={512}
        height={512}
        priority
        className="bitmoji-blend h-auto w-full"
      />
    </figure>
  );
};

export default Portrait;
