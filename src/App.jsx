import { useState } from 'react'
import SignupUI from './components/signup'
import LoginUI from './components/login'
import UsersUI from './components/allPublic'
import ChatUI from './components/chats'
import { Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
 
  return (
    <Routes>
    <Route path='/' element={<SignupUI/>}/>
    <Route path='/login' element={<LoginUI/>}/>
    <Route path='/allPublic' element={<UsersUI/>}/>
    <Route path='/chats/:roomid' element={<ChatUI/>}/>
    </Routes>
  )
}

export default App
