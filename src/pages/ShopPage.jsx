import React, { useState } from "react";
import Cards from "../components/Cards";
import img1 from "../assets/download (1).jpeg";
import axios from "axios";

export default function ShopPage() {
  axios
    .get("https://fakestoreapi.com/products")
    .then((res) => {
      setPhones(res.data);
      console.log(res.data);
    })
    .catch((err) => {
      console.log(err);
    });
  const [phones, setPhones] = useState([]);
  return (
    <div className="container grid gap-3 grid-cols-3">
      {phones.map((el, index) => {
        return <Cards key={index} el={el} index={index} />;
      })}
    </div>
  );
}
