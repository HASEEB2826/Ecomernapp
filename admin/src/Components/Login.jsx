import axios from "axios";
import { useState } from "react";
import { BackendUrl } from "../App";
import { toast } from "react-toastify";

export const Login = ({ setToken }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handelFormsubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(BackendUrl + "/api/auth/admin", {
        email,
        password,
      });

      if (res.data.success) {
        setToken(res.data.token);
        toast.success("Admin has been login");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handelFormsubmit}
      className="flex items-center justify-center min-h-screen"
    >
      <div className="flex flex-col gap-3 max-w-2xl bg-slate-100 shadow-xl px-8 py-8">
        <p className="text-3xl font-semibold">Admin Panel</p>

        <div className="min-w-72 mb-2">
          <p className="font-semibold mb-2">Email Address</p>
          <input
            type="text"
            className="border border-gray-300 w-full px-4 py-2 outline-none"
            placeholder="youremail@gmail.com"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>

        <div className="min-w-72 mb-2">
          <p className="font-semibold mb-2">Enter password</p>
          <input
            type="text"
            className="border border-gray-300 w-full px-4 py-2 outline-none"
            placeholder="your password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>

        <button className="bg-slate-500 py-2 rounded-md shadow-md uppercase text-white hover:bg-slate-300 transition-all ease-in-out">
          Login
        </button>
      </div>
    </form>
  );
};
