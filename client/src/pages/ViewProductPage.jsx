import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const results = await axios(
          `http://localhost:4001/products/${productId}`
        );
        setProduct(results.data.data);
        setIsLoading(false);
      } catch (error) {
        setIsError(true);
        setIsLoading(false);
      }
    };

    getProduct();
  }, [productId]);

  return (
    <div>
      <h1>View Product Page</h1>
      {isLoading ? <h1>Loading ....</h1> : null}
      {isError ? <h1>Request failed</h1> : null}
      {product ? (
        <div className="view-product-container">
          <img src={product.image} alt={product.name} width="250" height="250" />
          <h2>{product.name}</h2>
          <p>Price: {product.price}</p>
          <p>{product.description}</p>
        </div>
      ) : null}
      <Link to="/">
        <button>Back to Home</button>
      </Link>
    </div>
  );
}

export default ViewProductPage;
