import React, { useState } from 'react'
import { useLocation } from 'react-router-dom';

const Seat = ({ seatNumber, id, seatStatus, seatType, price }) => {

  console.log("seatnumber :" + seatNumber)

  return (
    <div className=''>

      <div>
        <div className=' h-8 w-8 bottom-1.5 m-1  items-center text-center font-bold border-green-500  border-2 rounded-[4px]  '>
          {seatNumber } {seatType} 
        </div>
      </div>
    </div>
  )
}

export default Seat
