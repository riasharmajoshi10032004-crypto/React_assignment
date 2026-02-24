import { useState } from "react"


function App(){
  const[showpassword,setshowpassword]=useState(false)
  return(
    <>
   
    <input type={showpassword?"text":"password"} placeholder="Enter password"/>
    <button onClick={()=>{setshowpassword(!showpassword)}}>{showpassword?"hide":"show"}</button>
    </>

  )
}
export default App;
