import React from "react";
import {  NavLink, useNavigate } from "react-router-dom";
import { FaArrowRight, FaCamera } from "react-icons/fa6";
import { IoHome, IoDocumentText } from "react-icons/io5";
import { FaUser, FaHospital } from "react-icons/fa";
import { PiCrosshairDuotone } from "react-icons/pi";
import { Badge } from "@/components/ui/badge"
import { MdOutlineHome } from "react-icons/md";

const Insurance: React.FC = () => {
  
  const navigate = useNavigate(); 
  const handleConfirm = () => {
    navigate("/Hospital"); // ✅ triggers route change
  };


  return (
    <div className="whole-container">
      <div className="flex items-center justify-center-safe -mt-5 pb-5">
        <h1 className="font-bold text-lg">Emergency Booking</h1>
      </div>




      <div className="flex flex-col mt-5">
        <h3  className="font-bold text-2xl mb-4">Personal Details</h3>

        <div className="flex flex-col bg-white shadow-md w-1max h-max  p-3 rounded-2xl">
          
          <div className="flex flex-row items-center mb-4">
            <h4 className="text-3xl font-bold text-sky-400 mx-3"><MdOutlineHome/></h4>
            <div className="flex flex-col mx-3">
                <h4 className="text-md opacity-60">Residential Address</h4>
                <h4 className="text-lg font-bold">#123, Sunshine Apartments, Green Valley, Banglore, 560001</h4>
            </div>
          </div>

          <div className="flex flex-row items-center  mb-4">
            <h4 className="text-3xl font-bold text-sky-400 mx-3"><PiCrosshairDuotone /></h4>
            <div className="flex flex-col mx-3">
                <h4 className="text-md opacity-60">Current location</h4>
                <h4 className="text-lg font-bold">Near City Park, Banglore</h4>
            </div>
          </div>
        </div>
      </div>  

      
      <div className="flex flex-col mt-5">
        <h3  className="font-bold text-2xl mb-4">Emergency Contacts</h3>

        <div className="flex flex-col bg-white shadow-md w-1max h-max  p-3 rounded-2xl">
          
          <div className="flex flex-row items-center mb-4 ">
            <div className="flex flex-col mx-3 w-100 border-b-2 pb-2">
              <h4 className="text-md opacity-60">Primary Contact</h4>
                <h4 className="text-lg font-bold">Arun Sharma</h4>
                <h4 className="text-md opacity-60">Brother</h4>
                <h4 className="text-md opacity-60">+91 98765 43210</h4>
            </div>
          </div>

          <div className="flex flex-row items-center  mb-4">
            <div className="flex flex-col mx-3">
                <h4 className="text-md opacity-60">Alternate Contact</h4>
                <h4 className="text-lg font-bold">Sunita Sharma</h4>
                <h4 className="text-md opacity-60">Mother</h4>
                <h4 className="text-md opacity-60">+91 98765 43211</h4>
            </div>
          </div>
        </div>
      </div>    

      <div className="flex flex-row w-full mt-5 gap-3">
        <button className="flex text-md font-bold bg-red-600 text-white p-1 px-3 py-3 w-100 justify-center mt-5 mb-3  rounded-xl items-center cursor-pointer shadow-md" onClick={handleConfirm}>Confirm</button>
      </div>
       
                 
      {/* bottom spacer */}
      <div>
                                    <div className="spacer-2"></div>
                                    <div className="spacer-2"></div>
                                    <div className="spacer-2"></div>
                                    <div className="spacer-2"></div>
                                    <div className="spacer-2"></div>
                                    <div className="spacer-2"></div>
      </div>
      {/* Bottom Navbar */}
      <div className="flex flex-row w-full fixed h-15 bg-white bottom-0 left-0">
                         <NavLink to="/home" className={({ isActive }) =>`flex flex-col mx-8 justify-center items-center transition-colors duration-200 ${ isActive ? "text-sky-500" : "text-sky-800/70 hover:text-sky-800" }` }>
                              <p className="text-2xl"><IoHome /></p>
                              <p className="text-sm">Home</p>
                        </NavLink>


                           <NavLink to="/profile" className={({ isActive }) => `flex flex-col mx-5 justify-center items-center transition-colors duration-200 ${isActive ? "text-sky-500" : "text-sky-800/70 hover:text-sky-800" }`}> 
                                <p className="text-2xl "><FaUser /></p>
                                <p className="text-sm ">Profile</p>
                          </NavLink>

                           <NavLink to="/insurance" className={({ isActive }) => `flex flex-col mx-5 justify-center items-center transition-colors duration-200 ${isActive ? "text-sky-500" : "text-sky-800/70 hover:text-sky-800" }`}> 
                                <p className="text-2xl "><IoDocumentText /></p>
                                <p className="text-sm">Insurance</p>
                          </NavLink>

                           <NavLink to="/hospital" className={({ isActive }) => `flex flex-col mx-5 justify-center items-center transition-colors duration-200 ${isActive ? "text-sky-500" : "text-sky-800/70 hover:text-sky-800" }`}> 
                                <p className="text-2xl"><FaHospital /></p>
                                <p className="text-sm">Hospitals</p>
                          </NavLink>
      </div>
      </div>
          
          
  );
};

export default Insurance;
