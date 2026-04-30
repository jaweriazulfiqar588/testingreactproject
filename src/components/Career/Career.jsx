import { useState } from "react";


const Card = ({ title }) => {
  const [count, setCount] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);

  return (
    <div
      className="card"
      onClick={() => setCount(count + 1)}
      style={{
        backgroundColor: "gray",
        border: "1px solid black",
        textAlign: "center",
        padding: "10px",
        margin: "10px",
      }}
    >
      <h2>
        {title} <br/> {count|| null}
      </h2>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setHasLiked(!hasLiked);
        }}
        style={{
          backgroundColor: "transparent",
        }}
      >
        {hasLiked ? "🤓" : "Like🙄"}
      </button>
    </div>
  );
};

const Products = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
      }}
    >
      <Card title="Action & Marvel" />
      <Card title="Drama & Thriller" />
      <Card title="Animated" />
    </div>
  );
};

export default Products;