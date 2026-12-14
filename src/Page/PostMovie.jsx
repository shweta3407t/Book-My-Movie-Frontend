import axios from 'axios';
import React, { useState } from 'react'
import DisplaySeats from './DisplaySeats';
import { useNavigate } from 'react-router-dom';

const PostMovie = () => {

    //form data
    const [movieName, setMovieName] = useState('');
    const [language, setLanguage] = useState('');
    const [time, setTime] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);

    const [addMovieResponse, setAddMovieResponse] = useState(null);



    const isFormValid =
        movieName?.trim() !== '' &&
        language?.trim() !== '' &&
        time?.trim() !== ''

    //manage file function
    const manageFiles = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            setSelectedFile(e.target.files[0]);
        }
    }


    const [showResponse, setShowResponse] = useState(false)


    //upload function
    const uploadPosterImage = async (event) => {
        event.preventDefault()
        event.stopPropagation()
        setShowResponse(false)

        if (!selectedFile) {
            alert('Please select a file first!');
            return;
        }

        const formData = new FormData();
        formData.append('movieName', movieName);
        formData.append('language', language);
        formData.append('time', time);
        formData.append('poster', selectedFile)


        try {

            const url = `http://localhost:8080/api/movie/add`;

            const response = await axios.post(url, formData);
            setAddMovieResponse(response.data);
            console.log(":post movie response :" + addMovieResponse)
            setShowResponse(true)
        } catch (e) {
            console.error("Error fetching data:", e);

        } finally {
            // setShowResponse(false)
        }



    };




    return (
        <div className='  flex justify-center  flex-col items-center  mt-5'>
            <div className='text-center'> <h1 className='text-4xl  bg-amber-950 text-mauve-100 rounded-3xl h-12 w-2xl '>Movie Details</h1> </div>
            <div className=' flex  justify-baseline p-7   flex-col w-5/6  bg-mauve-300  border-pink-50 
             border-4  h-100 rounded-3xl  max-w-11/12 mt-12 '>

                <form className=' flex justify-evenly gap-9 text-2xl flex-col   '
                    onSubmit={async (event) => {
                        await uploadPosterImage(event);
                    }}>



                    <div className='  text-black   rounded-1.5xl'>
                        <label >Movie Name : </label>
                        <input className=' border-solid border-mist-500 border-2'
                            type='text'
                            placeholder='Enter movie name'
                            value={movieName}
                            onChange={(e) => {
                                setMovieName(e.target.value)
                            }} />

                    </div>



                    <div className='  text-black   rounded-1.5xl'>
                        <label >Language : </label>
                        <input className=' border-solid border-mist-500 border-2'
                            type='text'
                            placeholder='Enter movie language'
                            value={language}
                            onChange={(e) => {
                                setLanguage(e.target.value)
                            }} />
                    </div>


                    <div className='  text-black   rounded-1.5xl'>
                        <label >Time : </label>
                        <input className=' border-solid border-mist-500 border-2'
                            type='datetime-local'
                            placeholder='Enter movie time '
                            value={time}
                            onChange={(e) => {
                                setTime(e.target.value)
                            }} />
                    </div>


                    <div className='  text-black   rounded-1.5xl'>
                        <label >Movie poster : </label>
                        <input className='  border-solid border-mist-500 border-2'
                            type='file'
                            placeholder='Select movie poster'
                            accept="image/*"
                            onChange={manageFiles} />
                    </div>

                    <div className='  flex justify-center items-center p-5 flex-col gap-3 m-7  '>
                        <button className=' h-11  w-72   text-mist-50 pb-5  bg-amber-500     
                        shadow-md transition-all duration-150  active:scale-95 active:shadow-inner
                        rounded-4xl disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100'

                            disabled={!isFormValid}
                        >
                            upload Movie</button>

                    </div>
                </form>

                <div className={`text-3xl rounded-3xl bg-red-700 text-center text-white  
                    ${showResponse ? '' : 'hidden'} `}>{addMovieResponse}</div>
            </div>
        </div>
    )
}

export default PostMovie
