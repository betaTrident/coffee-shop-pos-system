import React, { useState, useEffect } from "react";
import { createProduct } from "@/services/productService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function AddProductModal({ closeModal, showSuccessfullySaveModal, addProductToTable }) {
  const [prodName, setProdName] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [prodCategory, setProdCategory] = useState("Coffee");
  const [error, setError] = useState({
    prodName: "",
    prodPrice: "",
    prodNameExists: false,
  });

  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
    return () => setIsVisible(false);
  }, []);

  const handleSaveProduct = async () => {
    let valid = true;
    let errors = { prodName: "", prodPrice: "", prodNameExists: false };

    if (!prodName) {
      errors.prodName = "Please fill in the product name";
      valid = false;
    }

    if (!prodPrice) {
      errors.prodPrice = "Please fill in the product price";
      valid = false;
    }

    setError(errors);

    if (valid) {
      try {
        const newProduct = await createProduct({
          prod_name: prodName,
          prod_price: prodPrice,
          prod_category: prodCategory,
        });

        addProductToTable(newProduct);
        setIsVisible(false);
        setTimeout(() => {
          closeModal();
          showSuccessfullySaveModal();
        }, 300);
      } catch (err) {
        console.error("Error adding product:", err);
        if (err.code === "PRODUCT_NAME_EXISTS") {
          setError((prevErrors) => ({
            ...prevErrors,
            prodNameExists: true,
            prodName: "",
          }));
        }
      }
    }
  };

  return (
    <div
      className={`w-full z-50 fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm ${
        isVisible ? "opacity-100" : "opacity-0"
      } transition-opacity duration-300`}
    >
      <div
        className={`bg-white border border-gray-200 p-6 rounded-xl shadow-2xl w-[320px] text-center transform ${
          isVisible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        } transition-all duration-300`}
      >
        <h3 className="text-xl font-bold text-gray-900 mb-6">Add Product Details</h3>

        <div className="mb-4 text-left">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Product Name</label>
          <Input
            type="text"
            className={
              error.prodName || error.prodNameExists ? "border-red-500 focus-visible:ring-red-500" : "border-gray-300 focus-visible:ring-orange-500"
            }
            placeholder="Enter product name"
            value={prodName}
            onChange={(e) => setProdName(e.target.value)}
          />
          {error.prodName && <p className="text-red-500 text-xs mt-1">{error.prodName}</p>}
          {error.prodNameExists && <p className="text-red-500 text-xs mt-1">Product name already exists</p>}
        </div>

        <div className="mb-4 text-left">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Price</label>
          <Input
            type="number"
            className={
              error.prodPrice ? "border-red-500 focus-visible:ring-red-500" : "border-gray-300 focus-visible:ring-orange-500"
            }
            placeholder="0.00"
            value={prodPrice}
            onChange={(e) => setProdPrice(e.target.value)}
          />
          {error.prodPrice && <p className="text-red-500 text-xs mt-1">{error.prodPrice}</p>}
        </div>

        <div className="mb-6 text-left">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Product Category</label>
          <select
            className="flex h-9 w-full rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            value={prodCategory}
            onChange={(e) => setProdCategory(e.target.value)}
          >
            <option value="Coffee">Coffee</option>
            <option value="Non-Coffee">Non-Coffee</option>
          </select>
        </div>

        <div className="flex gap-3 justify-end mt-6">
          <Button variant="outline" className="w-1/2" onClick={closeModal}>
            Cancel
          </Button>
          <Button className="w-1/2" onClick={handleSaveProduct}>
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}

export default AddProductModal;
