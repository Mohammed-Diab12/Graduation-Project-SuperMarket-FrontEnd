import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

import axios from "axios";
import SlideProduct from "../HomeComponent/SlideProduct";

export default function CategorySlide() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loading2, setLoading2] = useState(true);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  useEffect(() => {
    if (!loading) {
      axios
        .get(`https://dummyjson.com/products/category/${product.category}`)
        .then((res) => {
          setCategory(res.data);
          setLoading2(false);
        });
    }
  }, [loading]);

  if (!loading) {
    console.log(category);
  }

  if (loading2) return "loading...";

  return (
    <div style={{ marginBottom: "50px" }}>
      <SlideProduct
        key={product.category}
        title={product.category}
        productsOfSilde={category.products}
      />
    </div>
  );
}
