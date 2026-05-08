import tree from "../assets/images/bgimg.png";
import Navbar from "./Navbar";
import play from "../assets/icons/play.png";
import PlantGallery from "./PlantsGallery";

const HeroSection = () => {
  return (
    <>
      {" "}
      <section className=" h-screen overflow-hidden">
        {/* Background Image */}
        <img
          src={tree}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-[center_5%]"
        />

        {/* Navbar */}
        <div className="relative z-20">
          <Navbar />
        </div>

        <div className="relative z-10 px-10 pt-28 max-w-3xl text-gray-300">
          <h1 className="text-8xl font-bold leading-none  ">
            Earth&apos;s Exhale
          </h1>

          <p className="mt-6 text-lg  max-w-xl">
            “Earth Exhale” symbolizes the purity and vitality of the Earth’s
            natural environment and its essential role in sustaining life.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex items-center gap-5">
            <button className="px-8 py-3 border border-white text-gray-200 rounded-xl hover:bg-white hover:text-black transition">
              Buy Now
            </button>

            <button className="w-16 h-16 border border-white rounded-full flex items-center justify-center">
              <img src={play} alt="" className="w-8 h-7 " />
            </button>

            <span className="text-gray-300 text-2xl font-indie">
              Live Demo...
            </span>
          </div>
        </div>
      </section>
      <section>
        <PlantGallery />
      </section>
    </>
  );
};

export default HeroSection;
