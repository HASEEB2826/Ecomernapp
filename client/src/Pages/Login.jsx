import React, { useContext, useState } from "react";
import { shopContext } from "../shopContext/Shopcontext";
import axios from "axios";
import { toast } from "react-toastify";

export const Login = () => {
  const [currentState, setcurrentState] = useState("Login");

  const { BackendUrl, token, setToken, navigate } = useContext(shopContext);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handelFormsubmit = async (e) => {
    e.preventDefault();

    try {
      if (currentState === "Signup") {
        const res = await axios.post(BackendUrl + "/api/auth/signup", {
          username,
          email,
          password,
        });

        console.log(res);

        if (res.data.success) {
          toast.success("New user has been created");
          setToken(localStorage.setItem("token", res.data.token));
        } else {
          toast.error("Some error has been occured");
        }
      } else {
        const res = await axios.post(BackendUrl + "/api/auth/login", {
          email,
          password,
        });

        if (res.data.success) {
          toast.success("User has been login");
          setToken(localStorage.setItem("token", res.data.token));
          navigate("/");
        } else {
          toast.error(res.data.message);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handelFormsubmit}
      className="max-w-md mx-auto items-center flex flex-col gap-3 px-8 py-8"
    >
      <div className="inline-flex items-center gap-3 mb-5">
        <p className="font-semibold text-3xl text-gray-800">{currentState}</p>
        <p className="bg-[#414114] sm:w-16 w-12 h-[1.5px] sm:h-[2px]"></p>
      </div>
      {currentState === "Login" ? (
        ""
      ) : (
        <input
          type="text"
          placeholder="Enter username"
          className="border border-gray-300 w-full px-4 py-2 rounded-md"
          onChange={(e) => setUsername(e.target.value)}
          value={username}
        />
      )}
      <input
        type="text"
        placeholder="Enter email"
        className="border border-gray-300 w-full px-4 py-2 rounded-md"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
      />
      <input
        type="text"
        placeholder="Enter password"
        className="border border-gray-300 w-full px-4 py-2 rounded-md"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
      />

      <div className="flex items-center justify-between w-full">
        <p>forget your password?</p>

        {currentState === "Login" ? (
          <p
            className="hover:underline cursor-pointer"
            onClick={() => setcurrentState("Signup")}
          >
            Signup
          </p>
        ) : (
          <p
            className="hover:underline cursor-pointer"
            onClick={() => setcurrentState("Login")}
          >
            Login
          </p>
        )}
      </div>

      <button
        type="submit"
        className="bg-slate-800 text-white px-10 py-2 rounded-md hover:bg-slate-600 mt-2"
      >
        {currentState}
      </button>
    </form>
  );
};
