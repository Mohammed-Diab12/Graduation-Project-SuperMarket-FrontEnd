import React from "react";
import Cart from "../../Components/UserComponents/CartCompnents/Cart";
import PageTransition from "../../Components/UserComponents/PageTransition";

export default function CartPage() {
  return (
    <PageTransition>
      <div>
        <Cart />
      </div>
    </PageTransition>
  );
}
