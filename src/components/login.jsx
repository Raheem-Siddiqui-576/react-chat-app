// components/LoginUI.jsx
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useState,useEffect } from "react";
import { supabase } from "../config/config";
import { useFunc } from "../context-api/context";
function LoginUI() {

  useEffect(()=>{
redirect()
  
},[])
let use =useNavigate()
function redirect(){
let getData=localStorage.getItem("email")||null
if(getData){
  nav("/allPublic")
}
}

  let {setUid}=useFunc()
  let nav=useNavigate()
  let [email,setEmail]=useState("")
  let [password,setPassword]=useState("")
  let login=async()=>{
    event.preventDefault()
  let {data,error}=await supabase.auth.signInWithPassword({
    email,
    password
  })
  if(error){
    toast.warning("invalid credential",{
      position:"top-center",
      autoClose:"2000"
    })
  }
  else{
    console.log(data)
    let id=data.user.id
    localStorage.setItem("user_id",id)
    localStorage.setItem("email",data.user.email) 
    setUid(id)
    
    toast.success("login successfully",{
      position:"top-center",
      autoClose:"2000"

    })
  nav("/allPublic")
    }

  }
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand-icon">💬</div>
          <h1>Welcome back</h1>
          <p>Sign in to continue chatting</p>
        </div>

        <form className="form">
          <div className="field">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com" value={email}
              onChange={(e)=>{setEmail(e.target.value)}}
            />
          </div>

          <div className="field">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e)=>{setPassword(e.target.value)}}
            />
          </div>

          <button type="submit" className="btn btn-primary" onClick={login}>
            Sign in
          </button>
        </form>
        <p className="auth-footer">
          No account? <Link to="/">Create one</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginUI;