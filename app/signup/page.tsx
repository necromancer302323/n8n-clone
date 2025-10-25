"use client";
import axios from "axios";
import { getServerSession } from "next-auth";
import { useState } from "react";

export default  function Signup() {
  const [email, setEmail] = useState<string>();
  const [Password, setPassword] = useState<string>();

  return (
    <div>
      <input
        onChange={(e) => {
          setEmail(e.target.value);
        }}
        placeholder="Email"
      ></input>
      <input
        onChange={(e) => {
          setPassword(e.target.value);
        }}
        placeholder="Password"
      ></input>
      <button
        onClick={async () => {
          const res = await axios.post("http://localhost:3000/api/signup", {
            email: email,
            password: Password,
          });
          console.log(res.data);
        }}
      >
        Submit
      </button>
    </div>
  );
}
