import React, { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router";

export const CartContext = createContext();

function CartToast({ t, item, label, labelColor, borderColor, faded }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        background: "#e4e4e4",
        border: `1.7px solid ${borderColor}`,
        borderRadius: "16px",
        padding: "12px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.10)",
        direction: "rtl",
        minWidth: "280px",
        maxWidth: "320px",
        opacity: t.visible ? 1 : 0,
        transform: t.visible ? "translateY(0)" : "translateY(16px)",
        transition: "all 0.3s ease",
        fontFamily: "Almarai",
      }}
    >
      {item?.thumbnail && (
        <img
          src={item.thumbnail}
          alt={item.title}
          style={{
            width: "70px",
            height: "70px",
            objectFit: "contain",
            borderRadius: "10px",
            border: "1px solid #f0f0f0",
            background: "var(--bg-main)",
            padding: "4px",
            flexShrink: 0,
            opacity: faded ? 0.4 : 1,
          }}
        />
      )}
      <div style={{ flex: 1, overflow: "hidden" }}>
        {item?.title && (
          <p
            style={{
              margin: 0,
              marginBottom: "10px",
              fontWeight: 700,
              fontSize: "15px",
              color: "var(--text-main)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {item.title}
          </p>
        )}
        <p
          style={{
            margin: item?.title ? "4px 0 0" : 0,
            fontSize: "14px",
            color: labelColor,
            fontWeight: 600,
            marginBottom: "9px",
          }}
        >
          {label}
        </p>
        <Link to="/cart">
          <button
            style={{
              border: "none",
              backgroundColor: labelColor,
              color: "var(--bg-main)",
              padding: "6px 15px",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "13px",
              fontFamily: "Almarai",
            }}
          >
            الذهاب للسلة
          </button>
        </Link>
      </div>
    </div>
  );
}

export default function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const items = localStorage.getItem("cartItems");
    return items ? JSON.parse(items) : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const items = localStorage.getItem("favoriteItems");
    return items ? JSON.parse(items) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("favoriteItems", JSON.stringify(favorites));
  }, [favorites]);

  const addCartItem = (item) => {
    setCartItems((preItem) => {
      if (preItem.some((i) => i.id === item.id)) {
        return preItem;
      }
      return [...preItem, item];
    });
    toast.custom(
      (t) => (
        <CartToast
          t={t}
          item={item}
          label="✓ تمت الإضافة إلى السلة"
          labelColor="#4caf50"
          borderColor="var(--primary-dark)"
          icon="🛒"
        />
      ),
      { duration: 2500 },
    );
  };

  const removeCartItem = (id) => {
    const removedItem = cartItems.find((item) => item.id === id);
    setCartItems((prev) => prev.filter((item) => item.id !== id));

    if (removedItem) {
      toast.custom(
        (t) => (
          <CartToast
            t={t}
            item={removedItem}
            label="✕ تمت الإزالة من السلة"
            labelColor="#e53935"
            borderColor="var(--danger-color)"
            faded
          />
        ),
        { duration: 2500 },
      );
    }
  };
  const clearCart = () => {
    setCartItems([]);
    toast.custom(
      (t) => (
        <CartToast
          t={t}
          item={null}
          label="تمت إزالة جميع المنتجات من السلة"
          labelColor="#888"
          borderColor="#e8e8e8"
        />
      ),
      { duration: 3000 },
    );
  };
  // Favorites

  const addFavoriteItem = (item) => {
    setFavorites((preItem) => {
      if (preItem.some((i) => i.id === item.id)) {
        return preItem;
      }
      return [...preItem, item];
    });
    toast.success(`${item.title} تم اضافته الى المفضلة`);
  };

  const removeFavoriteItem = (id) => {
    const removedItem = favorites.find((item) => item.id === id);
    setFavorites((prev) => prev.filter((item) => item.id !== id));

    if (removedItem) {
      toast.error(`${removedItem.title} تم الازالة من المفضلة`);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addCartItem,
        removeCartItem,
        clearCart,
        favorites,
        addFavoriteItem,
        removeFavoriteItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
