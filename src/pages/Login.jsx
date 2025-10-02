import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { storage } from "../utils/storage";
import "./Auth.css";

export default function Login(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const res = storage.login({ email, password });
    if(!res.ok){ alert(res.message); return; }
    navigate("/");
  }

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <div className="h2">Sign in</div>
        <input className="input" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <div className="row" style={{marginTop:10}}>
          <button className="btn" type="submit">Login</button>
          <Link to="/register" className="btn ghost" style={{alignSelf:'center'}}>Register</Link>
        </div>
      </form>
    </div>
  );
}  