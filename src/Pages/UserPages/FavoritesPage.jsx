import React from "react";
import PageTransition from "../../Components/UserComponents/PageTransition";
import FavoritesProducts from "../../Components/UserComponents/FavoritesComponents/FavoritesProducts";

export default function FavoritesPage() {
  return (
    <PageTransition>
      <div>
        <FavoritesProducts />
      </div>
      ;
    </PageTransition>
  );
}
