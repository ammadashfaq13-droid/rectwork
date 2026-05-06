type ProductCardProps = {
  image: string;
  name: string;
  price: string;
};

function ProductCard({ image, name, price }: ProductCardProps) {
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{price}</p>
    </div>
  );
}

export default ProductCard;