import axios from 'axios';
import React, { useState } from 'react'

const ManageRating = () => {

    const [ratingResponse, setRatingResponse] = useState();

    const sendRating = async () => {
        try {
            const url = `http://localhost:8080/api/movie/rating`;

            const response = await axios.post(url);
            setRatingResponse(response.data);
            console.log(":post movie response :" + ratingResponse)
        } catch (e) {
            console.error("Error fetching data:", e);
        }
    }

    
    const [selectedStar, setSelectedStar] = useState(0);

    const handleToggle = (starNumber) => {
        setSelectedStar(starNumber)
        console.log("star number  : " +  starNumber)
        console.log("selectedStar : " +  selectedStar)
    }

    return (

        <div className='flex  justify-center pt-20   '>

            <div className=' h-170 w-120 bg-white rounded-2xl justify-around flex   flex-col  shadow-2xl'>



                <div className='h-15 w-40 bg-blue-800 text-white text-2xl ml-40 font-extrabold rounded-4xl text-center pt-3'>RATE US</div>

                <div className='flex flex-col'>
                    <div className=' text-5xl text-gray-500 h-20 text-center pt-4   '>Overall Rating </div>


                    <div className='h-30 w-30    ml-40 text-9xl text-center'>22{ratingResponse}</div>

                </div>


                <div>
                     <div className="text-7xl h-25 w-100 ml-10 flex flex-row tracking-normal justify-between pt-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <i
                            key={star}
                            onClick={() => handleToggle(star)}
                            className={`cursor-pointer ${star <= selectedStar 
                                ? "ri-star-fill text-amber-500"
                                : "ri-star-line text-gray-300"
                                }`}
                        ></i>
                    ))}
                </div>
                <div className='text-red-600 text-2xl underline text-center' onClick={() =>{handleToggle(0)}}>Clear rating</div>
                </div>

                <div className='h-15 pt-2.5 ml-20 rounded-4xl  w-80 font-medium bg-black text-white text-3xl text-center 
                ' onClick={()=>{sendRating()}}>submit</div>

            </div>

        </div>
    )
}

export default ManageRating
