import ProductCard from "./ProductCard";

function ProductList() {
  return (
    <div className="card-container">
      <ProductCard image="/sources/sofa.jpg" name="Sofa" price="$200" />
      <ProductCard image="/sources/chair.jpg" name="Chair" price="$80" />
    </div>
  );
}

export default ProductList;