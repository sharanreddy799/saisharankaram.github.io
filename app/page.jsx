import Link from "next/link";
import Photo from "@/components/Photo";
import Socials from "@/components/Socials";

const Home = () => {
  return (
    <section className="h-full flex-grow ">
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          {/**text */}
          <div className="text-center xl:text-left order-2 xl:order-none">
            <span className="text-xl">Software Engineer</span>
            <h1 className="h1 mb-6">
              Hello, I'm
              <br /> <span className="text-accent">Sai Sharan Karam</span>
            </h1>
            <p className="max-w-[500px] mb-4 text-white/80">
              Mid-level Software Engineer based in Seattle, WA, open to new
              roles and relocating. I build ML infrastructure and distributed
              systems with Python, Java, Spring Boot, Apache Spark, Azure, and
              Microsoft Fabric. At Auger I owned 0-to-1 delivery of the ML
              platform and data pipelines.
            </p>
            <p className="max-w-[500px] mb-9 text-white/80">
              Springer ACR&apos;24:{" "}
              <Link
                href="https://link.springer.com/chapter/10.1007/978-3-031-56950-0_14"
                className="text-accent underline"
              >
                Unified Replication Model Using Trees
              </Link>
            </p>
            {/**Buttons and socials */}
            <div className="flex flex-col xl:flex-row items-center gap-8">
              {/* <a href="https://drive.google.com/file/d/1IkpnNwp14_bVko2oe5mSsNsF7Rbb46bR/view?usp=share_link" download>
                <Button
                  variant="outline"
                  size="lg"
                  className="uppsercase flex item-center gap-2"
                >
                  <span>Download CV</span>
                  <FiDownload className="text-xl" />
                </Button>
              </a> */}
              <div className="mb-8 xl:mb-0">
                <Socials
                  containerStyles="flex gap-6"
                  iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center 
                  items-center text-accent text-base hover:bg-accent hover:text-primary 
                  hover:transition-all duration-500"
                />
              </div>
            </div>
          </div>

          {/**Photo */}
          <div className="order-1 xl:order-none mb-8 xl:mb-8">
            <Photo />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
