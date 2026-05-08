import plants from "../data/plants";
import PlantCard from "./PlantCard";

const PlantGallery = () => {
  return (
    <section className="bg-[#0d160f] min-h-screen px-10 py-32">

        
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-40 gap-x-10 max-w-7xl mx-auto">
        
        {plants.map((plant) => (
          <PlantCard
            key={plant.id}
            image={plant.image}
            name={plant.name}
            description={plant.description}
            price={plant.price}
          />
        ))}

      </div>

    </section>
  );
};

export default PlantGallery;