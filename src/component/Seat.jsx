import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';

const Seat = ({ seatNumber, id, seatStatus, seatType, price, numberOfSeat }) => {
const [selected , setSelected] = useState(false);
  const handleClick = () => {
    // if (seatStatus === 'BOOKED') return;
    if(seatStatus === 'AVAILABLE'){
      setSelected(true)
    }

  };

  console.log("status :" + seatStatus )

  // useEffect(() => {

  //   const handlePay = async () => {
  //     try {
  //       const url = `http://localhost:8080/api/movie/seat/booking`;
  //       const response = await axios.get(url, {
  //         params: {
  //           id: id
  //         }

  //       });

  //       setData(response.data);


  //     } catch (e) {
  //       console.error("shweta erron yaha hai : " + e)
  //     }
  //   }

  //   handlePay();
  // }, [id]);


  return (
    <div  >

      <div>
        <div  onClick={handleClick}
        

          className={`h-8 w-8 bottom-1.5 m-1 items-center text-center font-bold 
          transition-colors duration-300 select-none
         border-green-500  border-2 rounded-[4px]  



         ${ selected ? 'pointer-events-none bg-green-500 ' : 'cursor-pointer  bg-none '}`} >

          {seatNumber}
        </div>

        
      </div>


    </div>
  )
}

export default Seat
