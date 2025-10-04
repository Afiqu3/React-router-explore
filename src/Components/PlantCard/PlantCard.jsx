import React from "react";
import { Link, useNavigate } from "react-router";

const PlantCard = ({ plant }) => {
  const { id, name, description, image, category, price } = plant;
  const navigate = useNavigate();
  return (
    <div className="card bg-white shadow-sm p-3 h-110">
      <figure className="mb-2 overflow-hidden">
        <img
          className="rounded-lg h-50 w-full object-cover"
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
        {/* <Link
          state={plant}
          to={`/plant-details/${id}`}
          className="btn bg-[#15803D] w-full text-white rounded-full"
          // onclick="loadPlantDetails(${plant.id})"
        >
          View Details
        </Link> */}
        <button
          onClick={() => navigate(`/plant-details/${id}`, { state: plant })}
          className="btn bg-[#15803D] w-full text-white rounded-full"
          // onclick="loadPlantDetails(${plant.id})"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default PlantCard;
