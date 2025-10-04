import React, { useContext } from "react";
import { CartContext } from "../Provider/CartContext";

const Cart = () => {
  const { cart } = useContext(CartContext);
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto my-10">
      {cart.map((c) => (
        <div key={c.id} className="card w-96 bg-base-100 card-xs shadow-sm p-4">
          <div className="card-body">
            <h2 className="card-title">{c.name}</h2>
            <p>
              {c.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cart;
