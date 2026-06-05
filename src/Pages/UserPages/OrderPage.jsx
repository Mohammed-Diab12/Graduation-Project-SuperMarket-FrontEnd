import React from "react";
import PageTransition from "../../Components/UserComponents/PageTransition";
import Order from "../../Components/UserComponents/OrderComponents/Order";

function OrderPage() {
  return (
    <PageTransition>
      <div>
        <Order />
      </div>
    </PageTransition>
  );
}

export default OrderPage;
