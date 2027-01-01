import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import Seat from '../component/Seat';

const DisplaySeats = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const id = location.state?.id;

    const numberOfSeat = location.state?.numberOfSeat;
    const [data, setData] = useState([]);
    const [enablePay, setEnablePay] = useState(false);

    useEffect(() => {
        const getAllSeat = async () => {
            try {
                const url = `http://localhost:8080/api/movie/seat/display`;
                const response = await axios.get(url, {
                    params: {
                        movieId: id
                    }
                });
                setData(response.data);
            } catch (e) {
                console.error("shweta error yaha hai : " + e)
            }
        }
        getAllSeat()
    }, [id])

    const [selectedSeats, setSelectedSeats] = useState([]);
    const allSeatPrice = selectedSeats.reduce((total, seat) => total + seat.price, 0);

    

    const handleToggleSeat = (id, price) => {

        setSelectedSeats((prev) => {

            const isAlreadySelected = prev.some((seat) => seat.id === id)
              
            if (isAlreadySelected) { //remove is selected already  
                 setEnablePay(false);
                return prev.filter((seat) => seat.id !== id);
            }
            if (prev.length > numberOfSeat - 1) {
                setEnablePay(false);
                setEnablePay(true);
                return [...prev.slice(1), { id: id, price: price }];
            }

            if (selectedSeats.length == numberOfSeat - 1  ) {
                setEnablePay(true)
            }

            if (   selectedSeats.length <  numberOfSeat - 1 ) {
                setEnablePay(false)

                selectedSeats.length  
            }
 
            return [...prev, { id: id, price: price }];
        }
        );
    };

    const navigateToPayment = () => {
        if (!enablePay) return;
        navigate(  {
            state: {
                selectedSeats: selectedSeats,
                allSeatPrice: allSeatPrice
            }
        });
    }



    return (
        <div className='flex justify-center items-center border-b-gray-200 border-b-2 mt-10 flex-col  '  >


            <div className='flex flex-col gap-2  mb-9 overflow-x-auto p-4   w-160 '>
                {data?.map((seatInArray, rowIndex) => (
                    <div key={rowIndex} className="seat-row   flex flex-row gep-2 "
                    >
                        {seatInArray?.map((seat) => (
                            <Seat
                                key={seat.id}
                                id={(seat.id)}
                                seatNumber={seat.seatNumber}
                                seatType={seat.seatType}
                                price={seat.price}
                                seatStatus={seat.seatStatus}
                                isSelected={selectedSeats.some((s) => s.id === seat.id)} // Derived from parent state
                                onToggle={handleToggleSeat}

                            />
                        ))}
                    </div>
                ))}
            </div>

            <div style={{ margin: '0 auto', maxWidth: '360px' }}>
                <svg viewBox="0 0 400 40" width="100%" height="40">
                    <path
                        d="M 20 30 Q 200 5 380 30"
                        fill="none"
                        stroke="#90caf9"
                        strokeWidth="6"
                        strokeLinecap="round"
                    />
                    <path
                        d="M 20 30 Q 200 5 380 30 L 365 38 Q 200 15 35 38 Z"
                        fill="rgba(144, 202, 249, 0.25)"
                    />
                </svg>
                <p style={{ fontSize: '12px', color: '#666', marginTop: '4px' }} className='text-center'>
                    All eyes this way please!
                </p>
            </div>



            <div className='border-b-2 border-gray-200   border-t-gray-200  shadow-inner shadow-t-md border-b-2'>


                <div className='flex   flex-col justify-center  inline-2xs  place-content-center  fixed  items-baseline-last '>
                    <div className=' flex flex-row text-center pt-3 items-baseline border-mist-400 gap-25 justify-center font-bold'>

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




                    {/* <div className={`h-10  w-130 bg-fuchsia-800 transition-all text-2xl rounded-4xl mt-3 text-white items-center 
              text-center pt-1 font-bold  
              
              ${enablePay ? '' : 'hidden'}`}
                        onClick={() => { navigateToPayment() }}
                    >
                        <i className="ri-check-fill"></i>
                        Pay {allSeatPrice}</div> */}

   <div className={`h-10  w-130 bg-fuchsia-800 transition-all text-2xl rounded-4xl mt-3 text-white items-center 
              text-center pt-1 font-bold  
              
              ${enablePay ? '' : 'hidden'}`}
                        onClick={() => { navigateToPayment() }}
                    >
                        <i className="ri-check-fill"></i>
                        Pay {allSeatPrice}</div>



                </div>
            </div>



        </div>
    )
}

export default DisplaySeats




