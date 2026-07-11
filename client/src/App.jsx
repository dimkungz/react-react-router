import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage.jsx";
import ViewProductPage from "./pages/ViewProductPage.jsx";
import CreateProductPage from "./pages/CreateProductPage.jsx";
import EditProductPage from "./pages/EditProductPage.jsx";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/view/:productId" element={<ViewProductPage />} />
          <Route path="/product/create" element={<CreateProductPage />} />
          <Route path="/product/edit/:productId" element={<EditProductPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
