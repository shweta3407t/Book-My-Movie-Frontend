import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';
import Seat from '../component/Seat';

const DisplaySeats = () => {

    const location = useLocation();

    const numberOfSeat = location.state?.numberOfSeat;

    const [data, setData] = useState([]);

    useEffect(() => {
        const getAllSeat = async () => {
            try {
                const url = `http://localhost:8080/api/movie/seat/display`;
                const response = await axios.get(url);

                setData(response.data);

            } catch (e) {
                console.error("shweta error yaha hai : " + e)
            }
        }


        getAllSeat()

    }, [])


    //  const [clickCount , setClickCount] = useState(0);
    //   const isDisabled = clickCount  >=  numberOfSeat;
     
    //   const handleClick = () => {
    //     if(isDisabled) return ;
    //     setClickCount((prev) => prev+1);
    //     console.log("clicked" + clickCount)
    //   }





    return (
        <div className='flex justify-center items-center    flex-col mt-20  '  >


            <div className='flex flex-col gap-2  mb-9 overflow-x-auto p-4  w-160 '>
                {data?.map((seatInArray, rowIndex) => (
                    <div key={rowIndex} className="seat-row   flex flex-row gep-2   ">
                        {seatInArray?.map((seat) => (
                            <Seat
                                key={seat.id}
                                seatNumber={seat.seatNumber}
                                seatType={seat.seatType}
                                price={seat.price}
                                seatStatus={seat.seatStatus}
                                numberOfSeat={numberOfSeat}

                            /> 
                        ))}
                    </div>
                ))}
            </div>



            <div className=' flex flex-row text-center  gap-25 justify-center font-bold'>

                <div>
                    <div className=' h-8 w-8 bottom-1.5 m-1 bg-gray-500 items-center text-center font-bold 
                 border-green-500  border-2  rounded-[4px] '  > </div> <p>BOOKED</p>
                </div>

                <div>
                    <div className=' h-8 w-8 bottom-1.5 m-1 items-center text-center font-bold 
                 border-green-500  border-2  rounded-[4px] '  > </div> <p>AVAILABLE</p>
                </div>



                <div>
                    <div className=' h-8 w-8 bottom-1.5 m-1 items-center  bg-green-500 text-center font-bold 
                 border-green-500  border-2  rounded-[4px] '  > </div> <p>SELECTED</p>
                </div>


                <div>
                    <div className=' h-8 w-8 bottom-1.5 m-1  items-center text-center font-bold 
                 border-green-500  border-2  bg-red-500 rounded-[4px] '  > </div> <p>BLOCKED</p>
                </div>
            </div>


        </div>
    )
}

export default DisplaySeats




