import { useState ,createContext,useContext } from "react";

let Context=createContext()
export let ContextApi=({children})=>{
let [uid,setUid]=useState(null)
    
return(
 <Context.Provider value={{uid,setUid}}>
    {children}
 </Context.Provider>
 )
}
export const useFunc=()=>{
    return useContext(Context)
}