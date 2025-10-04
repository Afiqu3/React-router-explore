import { ShoppingCart } from "lucide-react";
import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { CartContext } from "../../Provider/CartContext";

const Links = ({ nav }) => {
  const { cart } = useContext(CartContext);
  return (
    <li className="hover:text-blue-500">
      <NavLink
        to={nav.path}
        className={`p-2 rounded-2xl`}
        style={({ isPending }) => ({
          color: isPending ? "gray" : "black",
        })}
      >
        {nav.name === 'cart' ? <div className="relative"><ShoppingCart></ShoppingCart><span className="absolute -top-3 -right-2.5">{cart.length}</span></div> : nav.name}
      </NavLink>
    </li>
  );
};

export default Links;
