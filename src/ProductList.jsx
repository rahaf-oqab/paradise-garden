
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../CartSlice";

const categories = {
  Succulents: [
    ["s1", "Aloe Vera", 25],
    ["s2", "Jade Plant", 30],
    ["s3", "Echeveria", 35],
    ["s4", "Haworthia", 28],
    ["s5", "String of Pearls", 40],
    ["s6", "Zebra Plant", 32]
  ],
  "Air Purifying": [
    ["a1", "Snake Plant", 45],
    ["a2", "Peace Lily", 50],
    ["a3", "Spider Plant", 35],
    ["a4", "Areca Palm", 60],
    ["a5", "Rubber Plant", 55],
    ["a6", "Boston Fern", 38]
  ],
  "Tropical Plants": [
    ["t1", "Monstera", 75],
    ["t2", "Calathea", 65],
    ["t3", "Bird of Paradise", 90],
    ["t4", "Philodendron", 58],
    ["t5", "Fiddle Leaf Fig", 85],
    ["t6", "Anthurium", 70]
  ]
};

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div>
      <nav>
        <a href="/">Home</a> |
        <a href="#plants"> Plants</a> |
        <a href="/cart"> Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</a>
      </nav>

      <h1 id="plants">Our Indoor Plants</h1>

      {Object.entries(categories).map(([category, plants]) => (
        <section key={category}>
          <h2>{category}</h2>
          <div className="plant-list">
            {plants.map(([id, name, price]) => {
              const added = cartItems.some((item) => item.id === id);

              return (
                <div key={id} className="plant-card">
                  <img
                    src={`https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=200&sig=${id}`}
                    alt={name}
                    width="150"
                  />
                  <h3>{name}</h3>
                  <p>${price}</p>
                  <button
                    disabled={added}
                    onClick={() =>
                      dispatch(addItem({ id, name, price }))
                    }
                  >
                    {added ? "Added to Cart" : "Add to Cart"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
