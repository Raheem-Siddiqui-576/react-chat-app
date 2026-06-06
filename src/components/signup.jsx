// components/SignupUI.jsx
import { Link, UNSAFE_ErrorResponseImpl, useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
import { supabase } from "../config/config";
import { toast } from "react-toastify";

function SignupUI() {
   let nav=useNavigate()
  useEffect(()=>{
  redirect()
  },[])
let [userName, setUserName] =useState("")
  let [email, setEmail] =useState("")
  let [password, setPassword] =useState("")
  function redirect(){
let getData=localStorage.getItem("email")||null
if(getData){
  nav("/allPublic")
}
}

  let signIn=async()=>{
  const {data,error}=await supabase.auth.signUp({
  email,
  password
})
if(error){
  toast.warning("invalid credential",{
    position:"top-center",
     autoClose: 2000,
  })
}
else{
 
  let uid =data.user.id
  const {error} =await supabase.from("user_data").insert([{
    id:uid,
    name:userName
  }])
  toast.success("signUp succesfully",{
    position:"top-center",
    autoClose:"2000"
  })
  nav("/login")
  
  if(error){
    console.log(error)
  }
}

  }

return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand-icon">💬</div>
          <h1>Create account</h1>
          <p>Join and start messaging</p>
        </div>

        <form className="form">
          <div className="field">
            <label>Full name</label>
            <input
              type="text"
              placeholder="Enter your name" value={userName}
              onChange={(e)=>{setUserName(e.target.value)}}
            />
          </div>

          <div className="field">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email} onChange={(e)=>{setEmail(e.target.value)}}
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

          <button type="button" className="btn btn-primary" onClick={signIn}>
            Create account
          </button>
        </form>
        <p className="auth-footer">
          Have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export default SignupUI;