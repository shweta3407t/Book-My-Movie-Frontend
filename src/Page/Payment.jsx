import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';

const Payment = () => {
    const location = useLocation();
    const id = location.state?.id 
      const [data, setData] = useState([]); 

      useEffect(() => {
         const handlePayment = async () => {
            try {
                const url = `http://localhost:8080/api/movie/seat/booking`;
                const response = await axios.put(url , {
                    params : {
                        id : id
                    }
                });
                setData(response.data);
            } catch (e) {
                console.error("shweta error yaha hai : " + e)
            }
        }

        console.log("booking payment  response " + data)

        handlePayment();
 
     }, [id]);
  return (
    <div>
      payyyyyyyyyyyyyyyyy
    </div>
  )
}

export default Payment
