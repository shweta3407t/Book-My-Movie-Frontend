import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';

const Payment = () => {
    const location = useLocation();
    const selectedSeats = location.state?.selectedSeats || []
    const [data, setData] = useState([])


    useEffect(() => {
        const handlePayment = async () => {
            if (selectedSeats.length === 0) return;
            try {
                const responseArray = [];

                for (let i = 0; i < selectedSeats.length; i++) {
                    const setId = selectedSeats[i].id;

                    const url = `http://localhost:8080/api/movie/seat/booking`;
                    const response = await axios.put(url, null, {
                        params: {
                            id: setId
                        }
                    });

                    console.log("i : " + i + " response : " + response.data)
                    responseArray.push(response.data)
                }
                setData(responseArray);

            } catch (e) {
                console.error("shweta error yaha hai : " + e)
            }
        }


        handlePayment();
    }, [selectedSeats]);


    const [paymentResponseData, setPaymentResponseData] = useState([]);

    const paymentController = async () => {
        for (let i = 0; i < selectedSeats.length; i++) {
            const seatId = selectedSeats[i].id;
            const amount = selectedSeats[i].price;

            const url = `http://localhost:8080/api/payment/create-order`;
            const response = await axios.put(url, null, {
                params: {
                    seatId: seatId,
                    amount: amount,
                    currency: "INR"
                }
            });

            setPaymentResponseData("payment data" + response.data);
            console.log(paymentResponseData);
        }

        return (
            <div>sssss
                <div className='h-20 w-20 bg-pink-400 text-white ' type='button' onCanPlay={paymentController}>pay </div>
            </div>
        )
    }

}
export default Payment
