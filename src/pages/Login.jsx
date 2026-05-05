import { useState } from "react";

export default function Login() {

  const [isSignup, setIsSignup] =
    useState(false);

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  async function handleLogin(e) {

    e.preventDefault();

    try {

      const res = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),

        }
      );

      const data = await res.json();

      if (data.token) {

        localStorage.setItem(
          "token",
          data.token
        );

        alert("Login successful");

        window.location.href = "/";

      } else {

        alert(data);

      }

    } catch (error) {

      console.log(error);

      alert("Something went wrong");

    }

  }

  async function handleSignup(e) {

    e.preventDefault();

    try {

      const res = await fetch(
        "http://localhost:5000/api/auth/signup",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name,
            email,
            password,
          }),

        }
      );

      const data = await res.json();

      if (data.token) {

        alert("Account created");

        setIsSignup(false);

      } else {

        alert(data);

      }

    } catch (error) {

      console.log(error);

      alert("Something went wrong");

    }

  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="bg-white w-full max-w-sm p-8 rounded-2xl shadow-sm">

        <h2 className="text-2xl font-semibold text-center mb-6">

          {isSignup
            ? "Create Account"
            : "Login"}

        </h2>

        <form
          onSubmit={
            isSignup
              ? handleSignup
              : handleLogin
          }
        >

          {isSignup && (

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="w-full border p-3 rounded-lg mb-4 outline-none"
              required
            />

          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full border p-3 rounded-lg mb-4 outline-none"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full border p-3 rounded-lg mb-4 outline-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg hover:opacity-90 transition"
          >

            {isSignup
              ? "Sign Up"
              : "Login"}

          </button>

        </form>

        <p className="text-sm text-center mt-5">

          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}

          <span
            onClick={() =>
              setIsSignup(!isSignup)
            }
            className="ml-1 underline cursor-pointer"
          >

            {isSignup
              ? "Login"
              : "Sign up"}

          </span>

        </p>

      </div>

    </div>

  );

}