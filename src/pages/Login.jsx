import React, { useState } from "react";
import loginlogo from "@/assets/CoffitoLogo.png";
import { loginWithPassword } from "@/services/authService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setUsernameError("");
    setPasswordError("");

    if (!username) {
      setUsernameError("Username is required.");
      return;
    }
    if (!password) {
      setPasswordError("Password is required.");
      return;
    }

    try {
      await loginWithPassword({
        username,
        password,
      });

      onLogin();
    } catch (err) {
      setError("Invalid credentials");
      console.error("Login error:", err);
    }
  };

  return (
    <div className="login-parent flex flex-col md:flex-row justify-center items-center min-h-screen bg-gray-50 p-6">
      <div className="loginlogo mb-8 md:mb-0 md:mr-16 max-w-[200px] md:max-w-xs">
        <img src={loginlogo} alt="Coffito Cafe" className="w-full h-auto object-contain" />
      </div>

      <div className="bg-white p-8 rounded-xl shadow-xl border border-gray-150 w-full max-w-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Login</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700">Username or Email</label>
            <Input
              type="text"
              placeholder="Enter username or email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={usernameError ? "border-red-500 focus-visible:ring-red-500" : "border-gray-300 focus-visible:ring-orange-500"}
            />
            {usernameError && (
              <p className="text-red-500 text-xs mt-0.5">{usernameError}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-sm font-semibold text-gray-700">Password</label>
            <Input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={passwordError ? "border-red-500 focus-visible:ring-red-500" : "border-gray-300 focus-visible:ring-orange-500"}
            />
            {passwordError && (
              <p className="text-red-500 text-xs mt-0.5">{passwordError}</p>
            )}
          </div>

          <Button type="submit" className="w-full h-10 mt-2">
            Log In
          </Button>

          {error && (
            <p className="text-red-500 text-sm mt-2 text-center bg-red-50 py-1.5 px-3 rounded border border-red-100">{error}</p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Login;
