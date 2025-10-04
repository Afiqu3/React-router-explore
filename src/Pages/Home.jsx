// import React, { useEffect, useState } from "react";
import PlantCard from "../Components/PlantCard/PlantCard";
import { useLoaderData } from "react-router";

const Home = () => {
  //   const [plants, setPlants] = useState([]);
  //   useEffect(() => {
  //     fetch("https://openapi.programming-hero.com/api/plants")
  //       .then((res) => res.json())
  //       .then((data) => setPlants(data?.plants));
  //   }, []);
  const { plants } = useLoaderData();
  return (
    <div className="grid sm:grid-cols-3 grid-cols-1 gap-6 max-w-7xl mx-auto my-10">
      {plants.map((plant) => (
        <PlantCard key={plant.id} plant={plant}></PlantCard>
      ))}
    </div>
  );
};

export default Home;
