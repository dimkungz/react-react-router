import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ViewProductPage() {
  const params = useParams();
  const [product, setProduct] = useState(null);

  const viewProduct = async () => {
    const viewedProduct = await axios.get(`http://localhost:4001/products/${params.id}`);
    setProduct(viewedProduct.data.data);
  }

  useEffect(() => {
    viewProduct();
  }, []);

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>Name: {product?.name}</h2>
        <p>{product?.price} THB</p>
        <p>{product?.description}</p>
      </div>
      <Link to="/">
        <button>Back to Home</button>
      </Link>
    </div>
  );
}

export default ViewProductPage;
