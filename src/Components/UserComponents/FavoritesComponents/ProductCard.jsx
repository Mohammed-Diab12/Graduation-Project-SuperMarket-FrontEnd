import React, { useContext } from "react";
import "../HomeComponent/SlideProduct.css";
import "./ProductCard.css";

import { Link } from "react-router";

// MUI Icon
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import DoneIcon from "@mui/icons-material/Done";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { CartContext } from "../../../Context/UserContexts/CartContext";

export default function ProductCard({ data }) {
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
    <div
      className={`product-card fav-product-card ${isInCart ? "in-cart" : ""}`}
      style={{ height: "90%", fontFamily: "Almarai" }}
    >
      {/* Heart badge top-right */}
      <span className="fav-heart-badge">
        <FavoriteIcon style={{ fontSize: 14 }} />
        مفضلة
      </span>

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
        <h3 className="title" style={{ fontSize: "18px" }}>
          {data.title}
        </h3>

        {/* Rating */}
        <div className="rating">⭐ ({data.rating})</div>
      </Link>

      {/* Price */}
      <div className="price">
        <span className="new-price">${data.price.toFixed(2)}</span>
        <span className="old-price">
          ${(data.price / (1 - data.discountPercentage / 100)).toFixed(2)}
        </span>
      </div>

      {/* Buttons row */}
      <div className="fav-card-actions">
        {/* Add/remove from cart */}
        <button
          className={`fav-cart-btn ${isInCart ? "fav-cart-btn--in" : ""}`}
          onClick={() =>
            isInCart ? removeCartItem(data.id) : addCartItem(data)
          }
        >
          <AddShoppingCartIcon style={{ fontSize: 17 }} />
          {isInCart ? "في السلة" : "أضف للسلة"}
        </button>

        {/* Remove from favorites */}
        <button
          className="fav-remove-btn"
          onClick={() => removeFavoriteItem(data.id)}
          title="إزالة من المفضلة"
        >
          <DeleteOutlineIcon style={{ fontSize: 18 }} />
        </button>
      </div>

      {/* Side icons */}
      <div className="Icons">
        <span>
          <AddShoppingCartIcon
            className={`${isInCart ? "btn-add-tocart" : ""}`}
            onClick={() =>
              isInCart ? removeCartItem(data.id) : addCartItem(data)
            }
          />
        </span>
        <span>
          <FavoriteBorderIcon
            className={`${isInFavorites ? "btn-in-favorite" : ""}`}
            onClick={() =>
              isInFavorites
                ? removeFavoriteItem(data.id)
                : addFavoriteItem(data)
            }
          />
        </span>
      </div>
    </div>
  );
}
