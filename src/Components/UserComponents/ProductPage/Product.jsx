import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import { CartContext } from "../../../Context/UserContexts/CartContext";

// MUI
import {
  Container,
  Grid,
  Typography,
  Button,
  Box,
  Rating,
  CircularProgress,
} from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import RemoveShoppingCartTwoToneIcon from "@mui/icons-material/RemoveShoppingCartTwoTone";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

import "./Product.css";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState("");

  const [quantities, setQuantities] = useState(() => {
    const saved = localStorage.getItem("cartQuantities");
    if (saved) return JSON.parse(saved);
    const init = {};
    cartItems.forEach((item) => (init[item.id] = 1));
    return init;
  });

  const {
    cartItems,
    addCartItem,
    removeCartItem,
    favorites,
    addFavoriteItem,
    removeFavoriteItem,
  } = useContext(CartContext);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setActiveImg(res.data.thumbnail);
        setLoading(false);
      })
      .catch((error) => {
        console.log("ProductPage API Error :", error);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    localStorage.setItem("cartQuantities", JSON.stringify(quantities));
  }, [quantities]);

  const getQty = (id) => quantities[id] || 1;

  const increaseQty = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 1) + 1 }));
  };

  const decreaseQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) - 1),
    }));
  };

  const handleRemove = (id) => {
    removeCartItem(id);
    setQuantities((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  if (loading)
    return (
      <Box className="loader-container">
        <CircularProgress sx={{ color: "#27a863" }} />
      </Box>
    );

  if (!product)
    return <h1 className="error-msg">نعتذر، لم يتم إيجاد المنتج</h1>;

  const isInCart = cartItems.some((i) => i.id === product.id);
  const isInFavorites = favorites.some((i) => i.id === product.id);

  console.log(isInCart);

  return (
    <Container maxWidth="lg" className="product-page-wrapper">
      {/*  الصور (الجهة اليسرى) */}
      <Grid item size={6} md={6}>
        <Box className="image-gallery">
          <Box className="main-image-container">
            <img src={activeImg} alt={product.title} />
          </Box>

          <Box className="thumbnails-container">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                className={activeImg === img ? "active-thumb" : ""}
                onClick={() => setActiveImg(img)}
                alt="thumbnail"
              />
            ))}
          </Box>
        </Box>
      </Grid>

      {/*  التفاصيل (الجهة اليمين) */}
      <Grid item size={6} md={6} className="product-details">
        <Typography variant="h4" className="product-title">
          {product.title}
        </Typography>

        <Box
          sx={{
            my: 1,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Rating
            value={product.rating}
            precision={0.5}
            readOnly
            size="small"
            sx={{ direction: "ltr" }}
          />
          <Typography variant="body2" color="text.secondary">
            ({product.rating})
          </Typography>
        </Box>

        <Typography variant="h5" className="product-price">
          ${product.price}
        </Typography>

        <Typography variant="body1" sx={{ my: 1 }}>
          التوفر:{" "}
          <span className="green-text">
            {product.stock > 0 ? "متوفر في المخزن" : "نفذت الكمية"}
          </span>
        </Typography>

        <Typography variant="body1" sx={{ my: 1 }}>
          القسم : <span className="green-text">{product.category}</span>
        </Typography>

        <Typography variant="body1">
          العلامة التجارية : <span className="green-text">{product.brand}</span>
        </Typography>

        <Typography variant="body2" className="product-description">
          {product.description}
        </Typography>

        <Typography variant="h6" className="stock-warning">
          أسرع! متبقي فقط {product.stock} قطع في المخزن.
        </Typography>
        {/* Quntity */}
        <Box className="purchase-actions">
          <Box className="quantity-counter">
            <button
              onClick={() => decreaseQty(product.id)}
              disabled={getQty(product.id) <= 1}
              className="q-btn"
            >
              <RemoveIcon fontSize="small" />
            </button>
            <span className="q-number">{quantities[product.id] || 1}</span>
            <button
              className="q-btn"
              onClick={() => increaseQty(product.id)}
              disabled={getQty(product.id) === product.stock}
            >
              <AddIcon fontSize="small" />
            </button>
          </Box>

          <Button
            variant="contained"
            className={`add-to-cart-btn ${isInCart ? "remove-from-cart-btn" : ""}`}
            startIcon={
              isInCart ? (
                <RemoveShoppingCartTwoToneIcon sx={{ ml: 1 }} />
              ) : (
                <AddShoppingCartIcon sx={{ ml: 1 }} />
              )
            }
            fullWidth
            onClick={() => {
              isInCart ? handleRemove(product.id) : addCartItem(product);
            }}
          >
            {isInCart ? " ازالة من السلة" : "اضافة للسلة"}
          </Button>

          <IconButton
            className={`wishlist-btn  ${isInFavorites ? "remove-from-favorites-btn" : ""}`}
          >
            <FavoriteBorderIcon
              onClick={() => {
                isInFavorites
                  ? removeFavoriteItem(product.id)
                  : addFavoriteItem(product);
              }}
            />
          </IconButton>
        </Box>
      </Grid>
    </Container>
  );
}

function IconButton({ children, className }) {
  return <button className={className}>{children}</button>;
}
