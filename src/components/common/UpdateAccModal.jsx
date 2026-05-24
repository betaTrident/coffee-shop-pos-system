import React, { useState, useEffect } from "react";
import { updateUserProfile } from "@/services/userService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function UpdateAccModal({ onClose, user, onUpdate }) {
  const [username, setUsername] = useState("");

  useEffect(() => {
    if (user) {
      setUsername(user.username);
    }
  }, [user]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const updatedUser = await updateUserProfile(user.user_id, {
        username,
      });

      console.log("Update user data: ", updatedUser);
      onUpdate(updatedUser);
      onClose();
    } catch (err) {
      console.log("Error updating user: ", err);
    }
  };

  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
    return () => setIsVisible(false);
  }, []);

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
        <h3 className="text-xl font-bold text-gray-900 mb-6">Update Account</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="text-left flex flex-col gap-1.5">
            <label className="block text-sm font-semibold text-gray-700">Username</label>
            <Input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border-gray-300 focus-visible:ring-orange-500"
              required
            />
            <p className="text-left text-xs text-gray-400 mt-2 leading-relaxed">
              Passwords are managed securely through Firebase Authentication.
            </p>
          </div>

          <div className="flex gap-3 justify-end mt-4">
            <Button type="button" variant="outline" className="w-1/2" onClick={onClose}>
              Close
            </Button>
            <Button type="submit" className="w-1/2">
              Save
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateAccModal;
