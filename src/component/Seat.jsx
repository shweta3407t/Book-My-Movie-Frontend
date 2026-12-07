import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';

const Seat = ({ seatNumber, id, seatStatus,isSelected ,  seatType, price, numberOfSeat  , onToggle}) => {
  
   const isAvailable = seatStatus === 'AVAILABLE' ;

   console.log("pricedddddddddddddddddd : "+ price + "seat :" + seatNumber)

   const handleClick = () => {
    if (!isAvailable) return; // Prevent clicking booked/blocked seats
    onToggle(id , price);
   
  };

   const getStatusStyle = () => {
    if (seatStatus === 'BOOKED') return 'bg-gray-500 border-gray-500 cursor-not-allowed';
    if (seatStatus === 'BLOCKED') return 'bg-red-500 border-red-500 cursor-not-allowed';
    if (isSelected) return 'bg-green-500 text-white border-green-500 cursor-pointer';
    return 'border-green-500 cursor-pointer hover:bg-green-100';
  };
 
 

  return (
    <div>
       <div onClick={handleClick}  
        
          className={`h-8 w-8 bottom-1.5 m-1 items-center  text-center font-bold transition-colors duration-300 select-none
         border-green-500  border-2 rounded-sm  
         ${getStatusStyle()}
         `} >
          {seatNumber}
       
     </div>
    </div>
     
  )
}

export default Seat
