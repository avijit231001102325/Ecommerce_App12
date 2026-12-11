
import React from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  setCategory,
} from "../features/products/productSlice";

function Home() {
  const dispatch = useDispatch();

  const { category } = useSelector(
    (state) => state.products
  );

  const handleCategoryChange = (newCategory) => {
    dispatch(setCategory(newCategory));
  };

  return (
    <div>
      <h1>My Ecommerce Store</h1>

      <h3>Select Category</h3>

      <button onClick={() => handleCategoryChange("all")}>
        All
      </button>

      <button onClick={() => handleCategoryChange("electronics")}>
        Electronics
      </button>

      <button onClick={() => handleCategoryChange("fashion")}>
        Fashion
      </button>

      <h3>Selected Category: {category}</h3>
    </div>
  );
}

export default Home;
