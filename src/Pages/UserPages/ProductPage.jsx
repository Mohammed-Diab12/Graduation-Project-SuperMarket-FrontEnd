import PageTransition from "../../Components/UserComponents/PageTransition";
import CategorySlide from "../../Components/UserComponents/ProductPage/CategorySlide";
import Product from "../../Components/UserComponents/ProductPage/Product";

export default function ProductPage() {
  return (
    <PageTransition>
      <div>
        <Product />
        <CategorySlide />
      </div>
    </PageTransition>
  );
}
