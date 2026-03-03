// src/App.tsx
import UserMenu from "./UserMenu";
import Button from "./Button";
import Product from './Product';
import { useState } from "react";


export default function App() {
  const [clicks, setClicks] = useState(0);

  
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
     setClicks(clicks + 1);
    console.log("Clicked!");
    console.log(event.target);
  };
  return (
    <>
      <Button
        variant="primary"
        text={`Login ${clicks}`}
        onClick={handleClick}
      />
      <Button
        variant="secondary"
        text="Follow"
      />
      <Button
        variant="secondary"
  text="Follow"
  onClick={handleClick}
      />
       <UserMenu name="Nataliia" />
      <h1>Best selling</h1>

      <Product
        name="Tacos With Lime"
          imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?w=640"
        price={10.99}
        isAvailable={true}
      />
      <Product
        name="Fries and Burger"
        imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?w=640"
        price={14.29}
      isAvailable={false}
      />
      
    </>
  );
}
