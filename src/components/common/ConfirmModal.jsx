import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

function ConfirmModal({ closeModalConfirmModal, showSuccessfullySaveModal, deleteProduct }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    return () => setIsVisible(false);
  }, []);

  const ModalSaveChanges = () => {
    setIsVisible(false);
    setTimeout(() => {
      deleteProduct();
      closeModalConfirmModal();
      showSuccessfullySaveModal();
    }, 300);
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
        <h3 className="text-xl font-bold text-gray-900 mb-3">Confirm Deletion</h3>
        <p className="text-sm text-gray-500 mb-6">Are you sure you want to delete this product? This action cannot be undone.</p>

        <div className="flex gap-3 justify-end mt-6">
          <Button variant="outline" className="w-1/2" onClick={closeModalConfirmModal}>
            No
          </Button>
          <Button variant="destructive" className="w-1/2" onClick={ModalSaveChanges}>
            Yes, Delete
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
