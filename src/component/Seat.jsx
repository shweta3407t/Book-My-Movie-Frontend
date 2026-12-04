import React, { useState } from 'react'
import { useLocation } from 'react-router-dom';

const Seat = ({ seatNumber, id, seatStatus, seatType, price, numberOfSeat }) => {

   


 
   const [clickCount , setClickCount] = useState(0);
        const [isDisabled , setIsDisable ]  = useState( false);
        

  //  const colorClasses = [
  //   'bg-blue-500 hover:bg-blue-600 text-white',   // 0 clicks (initial)
  //   'bg-green-500 hover:bg-green-600 text-white', // 1st click
  //   'bg-purple-500 text-white opacity-75',        // 2nd click (disabled)
  // ];



        const handleClick = ( e) => {
          e.stopPropagation()

          setIsDisable(true)

          if( clickCount == 1) return ;
          setClickCount((prev) => prev+1);
          console.log("clicked" + clickCount)
        }



  return (
    <div className=''>

      <div>
        <div 
         onClick={handleClick} 

        className={ `h-8 w-8 bottom-1.5 m-1 items-center text-center font-bold 
          transition-colors duration-300 select-none
         border-green-500  border-2 rounded-[4px]  
        
        ${isDisabled ? 'pointer-events-none bg-green-500   ' : 'cursor-pointer'}` } >
           

            
      
          {seatNumber}
        </div>
      </div>
    </div>
  )
}

export default Seat
