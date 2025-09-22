import { React,useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Button from "./components/Button.jsx";
// import Input from "./components/Input.jsx";
import {Otp} from "./components/Otp.jsx"

// function HomePage() {
//  const[dob,setDob] = useState("");
//   return (
//     <div className="h-screen bg-blue-500">
//       <h2>
//         <span className=" text-2xl font-bold text-customBlue ">Webinar</span>
//         <span className=" text-2xl font-bold text-white ">.gg</span>
//       </h2>
//       <h3 className="text-white font-bold">Verify Your Age</h3>
//       <p className="text-md font-medium">Please Confirm your age.Do not worry data will not get stolen</p>

//       <Input 
//       type="date" 
//       placeholder="Enter your birth date"
//       onChange = {(e) =>{setDob(e.target.value)}}
//       >

//       </Input>


//       <Button
//        disabled={!dob}

//       > 
//       Continue
//       </Button> 


//     </div>
//   );
// }

function App() {
  return (
    <div className="h-screen bg-blue-500 flex items-center justify-center">
      <Otp number={6} />
    </div>
  );
}

export default App;
