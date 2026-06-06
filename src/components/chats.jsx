// components/ChatUI.jsx
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../config/config";
import { renderToReadableStream } from "react-dom/server";
import { useNavigate } from "react-router-dom";
function ChatUI() {
let {roomid}=useParams()
let [data,setData]=useState(null)
let [message,setMessage]=useState("")  
let [chatArray,setChatArray]=useState([])
let [receiverName,setReceiverName]=useState("")
let [loginId,setLoginId]=useState("")
let nav=useNavigate()
useEffect(()=>{
 if(!roomid)
  return
  getData(roomid)
  redirect()
  let fetch=localStorage.getItem("receiverName")
  let data=localStorage.getItem("user_id")
  setReceiverName(fetch)
  getMessage()
  getLoginUser(data)
   const channel = supabase
    .channel("chat-room")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "messages",
      filter:`room_id=eq.${roomid}`
      },
      (payload) => {
        if (payload.new.room_id == roomid) {
          setChatArray((prev) => [...prev, payload.new]);
        }
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
},[])
let redirect=()=>{
    let getData=localStorage.getItem("email")||null
    if(getData==null){
     nav("/login")
    }
   }
 let getData=async(id)=>{
  let {data:dataVal,error}=await supabase.from("chat_room").select("*").eq("id",id)
   if(error){
    console.log(error)
   }
   else{
   
    setData({
      senderName:dataVal[0].sender_name,
      receiverName :dataVal[0].reciever_name,
      chatRoomId:roomid,
     })
    
   }
 }
 let getMessage=async()=>{
 let {data,error}=await supabase.from("messages").select("*").eq("room_id", roomid) 
 if(error){
  console.log(error)
 }
 else{
 setChatArray(data)
 }
}
let getLoginUser= async (loginId)=>{
  let {data , error}=await supabase.from("user_data").select('*').eq("id",loginId)
  if(error){
    console.log(error)
  }
  else{
       
    setLoginId(data[0].name)

  }
}
 let sendButt=async()=>{
  event.preventDefault()
  
  let {data:dataVal,error}=await supabase.from("messages").insert([{
    sender_name: loginId,
    reciever_name:data.receiverName,
    room_id:roomid,
    messages:message?message:"false"
  }])
  if(error){
    console.log(error)
  }

  setMessage("")
 }
 
       
  return (
    <div className="chat-container">
      <div className="chat-header">
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
        <div className="receiver-avatar">
          
        </div>
        <div className="receiver-info">
          <h3>{receiverName}</h3>
          <small>Online</small>
        </div>
        </div>
        
        <div><button className="logout" onClick={()=>{
          localStorage.removeItem("email")
          localStorage.removeItem("receiverName")
          localStorage.removeItem("user_id")
          nav("/login")
        }}>Logout</button></div>
      </div>

      {/* Messages Area */}
      <div className="messages-area">
        {chatArray.map((msg) => (
         <div
            key={msg.id}
            className={`message-wrapper ${msg.sender_name==loginId ? "my-message" : "other-message"}`}
           >
            <div className="message-bubble">
              {msg.messages}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <form className="input-area">
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit" onClick={()=>{sendButt()}}>➤</button>
      </form>
    </div>
  );
}

export default ChatUI;