import React, { useContext } from "react";
import "./SlideProduct.css";

// Routes

import { Link } from "react-router";

// MUI Icon
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import ShareIcon from "@mui/icons-material/Share";
import DoneIcon from "@mui/icons-material/Done";
import { CartContext } from "../../../Context/UserContexts/CartContext";

export default function Product({ data }) {
  const {
    cartItems,
    addCartItem,
    removeCartItem,
    favorites,
    addFavoriteItem,
    removeFavoriteItem,
  } = useContext(CartContext);

  const isInCart = cartItems.some((i) => i.id === data.id);
  const isInFavorites = favorites.some((i) => i.id === data.id);

  return (
    <div className={`product-card ${isInCart ? "in-cart" : ""}`}>
      {/* Discount */}
      <span className="discount">{data.discountPercentage}%</span>
      <Link to={`/product/${data.id}`} style={{ textDecoration: "none" }}>
        <span className="status-cart">
          <DoneIcon /> في السلة
        </span>
        {/* Image */}
        <div className="img-product">
          <img src={data.thumbnail} alt={data.title} />
        </div>

        {/* Title */}
        <h3 className="title">{data.title}</h3>

        {/* Rating */}
        <div className="rating">⭐ ({data.rating})</div>

        {/* Price */}
        <div className="price">
          <span className="new-price">${data.price}</span>
          <span className="old-price">
            ${(data.price / (1 - data.discountPercentage / 100)).toFixed(2)}
          </span>
        </div>
      </Link>

      {/* Add to cart */}
      <button
        className={` ${isInCart ? "main-add-btn-incart" : "add-btn"}`}
        onClick={() => {
          isInCart ? removeCartItem(data.id) : addCartItem(data);
        }}
      >
        {isInCart ? " ازالة من السلة" : "اضافة للسلة"}
      </button>

      <div className="Icons">
        <span>
          <AddShoppingCartIcon
            className={`${isInCart ? "btn-add-tocart" : ""}`}
            onClick={() => {
              isInCart ? removeCartItem(data.id) : addCartItem(data);
            }}
          />
        </span>
        <span>
          <FavoriteBorderIcon
            className={` ${isInFavorites ? "btn-in-favorite" : ""}`}
            onClick={() => {
              isInFavorites
                ? removeFavoriteItem(data.id)
                : addFavoriteItem(data);
            }}
          />
        </span>
      </div>
    </div>
  );
}
