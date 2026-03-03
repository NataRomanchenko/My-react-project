// src/components/Product.tsx

// src/components/Product.tsx

interface ProductProps {
  name: string;
  imgUrl: string;
  price: number;
  isAvailable: boolean;
};

export default function Product({ name, imgUrl, price, isAvailable }: ProductProps)  {
  return (
    <div>
      <h2>{name}</h2>

      <img src={imgUrl} alt={name} width="480" />
      <p>Price: {price} credits</p>
      
      {isAvailable ? (
        <button>Buy</button>
      ) : (
        <p style={{ color: "gray" }}>❌ Sold out</p>
      )}
    </div>
  );
};      
