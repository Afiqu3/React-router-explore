// import axios from "axios";
import React, { useContext } from "react";
// import React, { useContext, useEffect, useState } from "react";
import { useLocation } from "react-router";
// import { useLoaderData, useLocation, useParams } from "react-router";
import { CartContext } from "../Provider/CartContext";

const PlantDetails = () => {
  //   const { id } = useParams();
  //   const [plant, setPlant] = useState({});
  //   useEffect(() => {
  //     // fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
  //     //   .then((res) => res.json())
  //     //   .then((data) => setPlant(data?.plants));
  //     axios(`https://openapi.programming-hero.com/api/plant/${id}`)
  //       .then((data) => setPlant(data?.data?.plants));
  //   }, [id]);
  // const { plants } = useLoaderData();
  const location = useLocation();
  const { state } = location;
  const { setCart } = useContext(CartContext);
  //   console.log(state);

  //   const { name, description, image, category, price } = plants;
  const { name, description, image, category, price } = state;
  return (
    <div className="card bg-white max-w-3xl mx-auto shadow-sm p-3">
      <figure className="mb-2 overflow-hidden">
        <img
          className="rounded-lg h-full w-full object-cover"
          src={image}
          alt={name}
        />
      </figure>
      <div className="space-y-4">
        <h2 className="card-title">{name}</h2>
        <p className="text-sm h-15">{description}</p>
        <div className="flex justify-between items-center mt-15 h-7">
          <a className="btn bg-[#DCFCE7] rounded-full">{category}</a>
          <p>
             ${price}
          </p>
        </div>
        <div className=""></div>
        <button
          className="btn bg-[#15803D] w-full text-white rounded-full"
          onClick={() => setCart((prev) => [...prev, state])}
          //   onclick="loadPlantDetails(${plant.id})"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default PlantDetails;
