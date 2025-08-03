import React, { useState } from "react";
import { auth } from "../config/firebase.jsx";
import { signInWithEmailAndPassword } from "firebase/auth";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { Link } from "react-router-dom";

export const SignUpNlogIn = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const signUp = (e) => {
    e.preventDefault();
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage);
      });
  };

  const logIn = (e) => {
    e.preventDefault();
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user);
        console.log("Signin successfully!");
        
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage);
      });
  };
  return (
    <>
      <h1>SignUp</h1>
      <form onSubmit={signUp} action="">
        <input
          type="text"
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />{" "}
        <br />
        <br />
        <input
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
        />{" "}
        <br />
        <br />
        <input
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />{" "}
        <br />
        <br />
        <button>Submit</button>
      </form>

      <h1>LogIn</h1>
      <form onSubmit={logIn} action="">
        <input
          type="email"
          onChange={(e) => setLoginEmail(e.target.value)}
          placeholder="Enter email"
        />{" "}
        <br />
        <br />
        <input
          type="password"
          onChange={(e) => setLoginPassword(e.target.value)}
          placeholder="Enter password"
        />{" "}
        <br />
        <br />
        <button>Submit</button>
      </form>

      <br /> <br />
      <Link to="/databasescreens">Go to Database Screens</Link>
    </>
  );
};
