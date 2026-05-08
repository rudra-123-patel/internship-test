import { ShoppingBag } from "lucide-react";

const PlantCard = ({ image, name, description, price }) => {
  return (
    <div className="relative w-[360px] h-[520px] rounded-[48px] border border-white/15 bg-white/5 backdrop-blur-xl overflow-visible shadow-2xl">
      
      {/* plant image */}
      <img
        src={image}
        alt={name}
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[310px] h-[310px] object-contain drop-shadow-2xl"
      />

      {/* content */}
      <div className="absolute bottom-0 left-0 w-full px-10 pb-10 text-gray-300">
        <h2 className="text-4xl leading-tight font-normal">
          {name}
        </h2>

        <p className="mt-4 text-2xl leading-snug">
          {description}
        </p>

        <div className="mt-6 flex items-center justify-between">
          <h3 className="text-4xl font-normal">
            Rs. {price}/-
          </h3>

          <button className="w-14 h-14 rounded-xl border border-white/40 flex items-center justify-center hover:bg-white/10 transition">
            <ShoppingBag className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;