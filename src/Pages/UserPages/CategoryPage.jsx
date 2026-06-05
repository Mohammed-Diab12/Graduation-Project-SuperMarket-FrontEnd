import React from "react";
import Category from "../../Components/UserComponents/CategoryComponents/Category";
import PageTransition from "../../Components/UserComponents/PageTransition";

function CategoryPage() {
  return (
    <PageTransition>
      <div>
        <Category />
      </div>
    </PageTransition>
  );
}

export default CategoryPage;
