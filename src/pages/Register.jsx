import React, { useState } from "react";
import { storage } from "../utils/storage";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

export default function Register(){
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const res = storage.register({ name, email, password });
    if(!res.ok){ alert(res.message); return; }
    alert("Account created & logged in");
    navigate("/");
  }

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <div className="h2">Create account</div>
        <input className="input" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required />
        <input className="input" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <div className="row" style={{marginTop:10}}>
          <button className="btn" type="submit">Register</button>
          <Link to="/login" className="btn ghost" style={{alignSelf:'center'}}>Login</Link>
        </div>
      </form>
    </div>
  );
}
