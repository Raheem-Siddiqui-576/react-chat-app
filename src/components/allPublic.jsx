// components/UsersUI.jsx
import { useNavigate, Link } from "react-router-dom";
import { useEffect , useId, useState } from "react";
import { supabase } from "../config/config";
import { toast } from "react-toastify";
function UsersUI() {
  let nav=useNavigate()
  let [user,setUser]=useState([])
  let [loginUser,setLoginUser]=useState([])
  let uid=localStorage.getItem("user_id")

  useEffect(()=>{
  getUser()
  getLoginUser()
  redirect()
   },[])
   let redirect=()=>{
    let getData=localStorage.getItem("email")||null
    if(getData==null){
     nav("/login")
    }
   }
  let getUser=async()=>{
   let {data,error}=await supabase.from("user_data").select("*").neq("id",uid)
   
   if(error){
    console.log(error)
   }
   else{
   setUser(data)    
   }
  }
  let getLoginUser=async()=>{
   let {data,error}=await supabase.from("user_data").select("*").eq("id",uid)
   if(error){
    console.log(error)
   }
   else{
    let firstCharacter=data[0].name[0]

    setLoginUser([data[0].name,firstCharacter]) 
  }
  }
  let room=async(user)=>{
  
    localStorage.setItem("receiverName",user.name)
   let {data:mainData,error}=await supabase.from("chat_room").select("*")
  .or(
    `and(sender_id.eq.${uid},reciver_id.eq.${user.id}),and(sender_id.eq.${user.id},reciver_id.eq.${uid})`
  ).maybeSingle()
  if(error){
    console.log(error)
  }  
  else if(mainData){
    toast.success("Room already exists",{
      position:"top-center",
      autoClose:"2000"
    })
    nav(`/chats/${mainData.id}`)
   return
  }
  if(!mainData){
    let {data,error}=await supabase.from("user_data").select("*").eq("id",uid)
   
     let {data:value,error:errorValue}=await supabase.from("chat_room").insert([{
      sender_id:uid,
      reciver_id:user.id,
      sender_name:data[0].name,
      reciever_name:user.name
    }]).select()
     if(errorValue){
      console.log(errorValue)
    }
    else{
     toast.success("Room create Successfully",{ 
      position:"top-center",
      autoClose:"2000"
    })
     nav(`/chats/${value[0].id}`)
     return
  }
    
  }
  
  
}
 return (
    <div className="users-page">
      <div className="page-header">
        <div className="header-left">
          <h1>Messages</h1>
          <p>Select someone to start a conversation</p>
        </div>
        <div className="header-right">
          <div className="user-avatar">{loginUser[1]}</div>
          <span className="user-name">{loginUser[0]}</span>
        </div>
      </div>

      <div className="user-list-container">
        {user.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-avatar-circle">
              {user.name.charAt(0)}
            </div>
            <div className="user-info">
              <strong>{user.name}</strong>
              <span>{user.email}</span>
            </div>
            <div className="chat-arrow" onClick={()=>{room(user)}}>→</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UsersUI;