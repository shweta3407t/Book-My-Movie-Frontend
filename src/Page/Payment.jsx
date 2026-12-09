import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';

const Payment = () => {
    const location = useLocation();
    const selectedSeats = location.state?.selectedSeats
    const [data, setData] = useState()

    const [id, setId] = useState();
    const count = selectedSeats.length;
    const i = 0;

    while (i <= count) {
        const obj = selectedSeats[i]
        console.log("id :" + obj.id)
        setId(obj.id)

        i++;
    }

    useEffect(() => {
        const handlePayment = async () => {
            try {
                const url = `http://localhost:8080/api/movie/seat/booking`;



                const response = await axios.put(url, {
                    params: {
                        id: id
                    }
                });
                setData(response.data);
            } catch (e) {
                console.error("shweta error yaha hai : " + e)
            }
        }

        console.log("booking payment  response  : " + data)

        handlePayment();

    }, [id]);
    return (
        <div>
            payyyyyyyyyyyyyyyyy data : {data}
        </div>
    )
}

export default Payment
