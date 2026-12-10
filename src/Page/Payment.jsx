import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';

const Payment = () => {
    const location = useLocation();
    const selectedSeats = location.state?.selectedSeats
    const [data, setData] = useState([])


    const count = selectedSeats.length;

    const [id, setId] = useState();



    useEffect(() => {


        const handlePayment = async () => {
            if (selectedSeats.length === 0) return;

            try {
                const url = `http://localhost:8080/api/movie/seat/booking`;
                const responseArray = [];


                for (let i = 0; i < selectedSeats.length; i++) {
                    const seatId = selectedSeats[i].id;

                    console.log("Booking seat id:", seatId);

                    const response = await axios.put(url, {
                        params: {
                            id: seatId
                        }
                    });
                    responseArray.push(response.data)
                }

            
                setData(responseArray);
 
            } catch (e) {
                console.error("shweta error yaha hai : " + e)
            }
        }

        console.log("booking payment  response  : " + data[1])

        handlePayment();
    }, [selectedSeats]);

    return (
        <div>sssss
            {data.map((item , index) => (
                <div key={index}>{JSON.stringify(item)}</div>
            )) } 
        </div>
    )
}

export default Payment
