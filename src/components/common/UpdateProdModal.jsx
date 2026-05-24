import React, { useEffect, useState } from "react";
import { updateProduct } from "@/services/productService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function UpdateProductModal({ closeModal, showSuccessfullySaveModal, productToUpdate, updateProductList }) {
  const [isVisible, setIsVisible] = useState(false);
  const [noChanges, setNoChanges] = useState(false);
  const [product, setProduct] = useState({
    prod_name: productToUpdate?.prod_name || "",
    prod_price: productToUpdate?.prod_price || "",
    prod_category: productToUpdate?.prod_category || "",
  });

  useEffect(() => {
    setIsVisible(true);

    if (productToUpdate) {
      setProduct({
        prod_name: productToUpdate.prod_name,
        prod_price: productToUpdate.prod_price,
        prod_category: productToUpdate.prod_category,
      });
    }

    return () => setIsVisible(false);
  }, [productToUpdate]);

  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      if (
        product.prod_name === productToUpdate.prod_name &&
        String(product.prod_price) === String(productToUpdate.prod_price) &&
        product.prod_category === productToUpdate.prod_category
      ) {
        setNoChanges(true);
        return;
      }

      const updatedProduct = await updateProduct(productToUpdate._id, {
        prod_name: product.prod_name,
        prod_price: product.prod_price,
        prod_category: product.prod_category,
      });

      updateProductList(updatedProduct);
      showSuccessfullySaveModal();
      closeModal();
    } catch (err) {
      console.error("Error updating product: ", err);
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
        <h3 className="text-xl font-bold text-gray-900 mb-6">Update Product Details</h3>

        <div className="mb-4 text-left">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Product Name</label>
          <Input
            type="text"
            name="prod_name"
            value={product.prod_name}
            onChange={handleUpdateChange}
            placeholder="Enter product name"
            className="border-gray-300 focus-visible:ring-orange-500"
          />
        </div>

        <div className="mb-4 text-left">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Price</label>
          <Input
            type="number"
            name="prod_price"
            value={product.prod_price}
            onChange={handleUpdateChange}
            placeholder="0.00"
            className="border-gray-300 focus-visible:ring-orange-500"
          />
        </div>

        <div className="mb-4 text-left">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Product Category</label>
          <select
            className="flex h-9 w-full rounded-md border border-gray-300 bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            name="prod_category"
            value={product.prod_category}
            onChange={handleUpdateChange}
          >
            <option value="">Select category</option>
            <option value="Coffee">Coffee</option>
            <option value="Non-Coffee">Non-Coffee</option>
          </select>
        </div>

        {noChanges && <p className="text-red-500 text-xs my-3">No changes have been made</p>}

        <div className="flex gap-3 justify-end mt-6">
          <Button variant="outline" className="w-1/2" onClick={closeModal}>
            Cancel
          </Button>
          <Button className="w-1/2" onClick={handleSave}>
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}

export default UpdateProductModal;
