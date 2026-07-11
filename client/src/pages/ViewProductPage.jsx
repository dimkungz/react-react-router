import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ViewProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const getProduct = async () => {
    try {
      const response = await axios.get(
        `http://localhost:4001/products/${productId}`,
      );
      setProduct(response.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsError(true);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h1>Request failed</h1>;
  if (!product) return null;

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>Product Title: {product.name}</h2>
        <p>Product Price: {product.price}</p>
        <p>Product Description: {product.description}</p>
      </div>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
