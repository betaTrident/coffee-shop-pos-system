import React, { useState, useEffect } from "react";
import DateTime from "@/components/layout/DateTime";
import { MdManageAccounts } from "react-icons/md";
import UpdateAccModal from "@/components/common/UpdateAccModal";
import Successfully from "@/components/common/Successfully";
import { getUserByUserId } from "@/services/userService";
import { Button } from "@/components/ui/button";

function Accounts() {
  const [isUpdAccountModalVisible, setisUpdAccountModalVisible] = useState(false);
  const [isSuccessfullyModal, setSuccessfullyModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [adminData, setAdminData] = useState(null);
  const [staffData, setStaffData] = useState(null);

  const fetchUserData = async (user_id) => {
    try {
      const userData = await getUserByUserId(user_id);
      console.log("Fetched user data:", userData);
      setSelectedUser(userData);

      if (user_id === 12134) {
        setAdminData(userData);
      } else if (user_id === 14563) {
        setStaffData(userData);
      }
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchUserData(12134);
    fetchUserData(14563);
  }, []);

  const openUpdAccModal = async (user_id) => {
    setSelectedUser(null);
    fetchUserData(user_id);
    setisUpdAccountModalVisible(true);
  };

  const closeUpdAccModal = () => {
    setisUpdAccountModalVisible(false);
  };

  const handleUpdate = (updatedUserData) => {
    if (updatedUserData.user_id === 12134) {
      setAdminData(updatedUserData);
    } else if (updatedUserData.user_id === 14563) {
      setStaffData(updatedUserData);
    }
    setSuccessfullyModalVisible(true);
  };

  const hideSuccessfullyModal = () => {
    setSuccessfullyModalVisible(false);
  };

  return (
    <div className="main">
      <div className="topbar-con">
        <h2>Account</h2>
        <DateTime />
      </div>

      <div className="accs-parent-div w-full h-full flex flex-col gap-6 pr-6">
        {/* Admin Card */}
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-bold text-gray-800">Admin Account</h3>
          <div className="flex w-full bg-white border border-gray-200 rounded-xl p-6 shadow-sm items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-orange-500 bg-orange-50 p-3 rounded-full">
                <MdManageAccounts className="w-16 h-16" />
              </div>
              {adminData ? (
                <div className="flex flex-col gap-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-400">Username:</span>
                    <span className="text-base font-bold text-gray-800">{adminData.username}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-400">Role:</span>
                    <span className="text-sm font-medium bg-orange-100 text-orange-800 px-2.5 py-0.5 rounded-full capitalize">
                      {adminData.role}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-gray-500">Loading Admin Data...</p>
              )}
            </div>
            <div>
              <Button onClick={() => openUpdAccModal(12134)} className="h-10 px-6 font-semibold shadow-sm">
                Update
              </Button>
            </div>
          </div>
        </div>

        {/* Staff Card */}
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-bold text-gray-800">Staff Account</h3>
          <div className="flex w-full bg-white border border-gray-200 rounded-xl p-6 shadow-sm items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-orange-500 bg-orange-50 p-3 rounded-full">
                <MdManageAccounts className="w-16 h-16" />
              </div>
              {staffData ? (
                <div className="flex flex-col gap-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-400">Username:</span>
                    <span className="text-base font-bold text-gray-800">{staffData.username}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-400">Role:</span>
                    <span className="text-sm font-medium bg-gray-100 text-gray-800 px-2.5 py-0.5 rounded-full capitalize">
                      {staffData.role}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-gray-500">Loading Staff Data...</p>
              )}
            </div>
            <div>
              <Button onClick={() => openUpdAccModal(14563)} className="h-10 px-6 font-semibold shadow-sm">
                Update
              </Button>
            </div>
          </div>
        </div>
      </div>

      {isUpdAccountModalVisible && selectedUser && (
        <UpdateAccModal user={selectedUser} onClose={closeUpdAccModal} onUpdate={handleUpdate} />
      )}

      {isSuccessfullyModal && <Successfully onConfirm={hideSuccessfullyModal} />}
    </div>
  );
}

export default Accounts;
