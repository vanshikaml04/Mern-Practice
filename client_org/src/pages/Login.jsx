import React, { useState } from "react";
import { useAuth } from "../store/Auth";

const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const { storeTokenInLS } = useAuth();

  const handleInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(user);
    try {
      const response = await fetch(
        "http://localhost:4000/api/auth/using-login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: user.email,
            password: user.password,
          }),
        }
      );

      const data = await response.json();
      console.log(data);

      if (!response.ok) {
        setErrors({ general: data.extraDetails });
        return;
      } else {
        storeTokenInLS(data.token);
        alert("Login successful!");
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <div>
      <h1>Login Page</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label>
          <br />
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleInput}
            placeholder="Enter email"
          />
        </div>

        <br />

        <div>
          <label>Password</label>
          <br />
          <input
            type="password"
            name="password"
            value={user.password}
            onChange={handleInput}
            placeholder="Enter password"
          />
        </div>

        <br />
        {errors.general && <p style={{ color: "red" }}>{errors.general}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
