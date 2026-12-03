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

    })


     

    return (
        <div>booookkkkk

            <div>
                {data?.map((seatInArray, rowIndex) => (
                    <div key={rowIndex} className="seat-row">
                        {seatInArray?.map((seat) => (
                            <Seat
                                key={seat.id}
                                seatNumber={seat.seatNumber}
                                seatType={seat.seatType}
                                price={seat.price}
                                seatStatus={seat.seatStatus}
                               
                            />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DisplaySeats




