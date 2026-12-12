import React, { useState } from 'react'
import SearchTab from './SearchTab'
import { useNavigate } from 'react-router-dom'

const Nevbar = () => {

    const navigate = useNavigate();

    const [isOpen, setIsOpen] = useState(false);



    const handleProfileClick = (path) => {

        navigate(path);
    }

    return (
        <div className=' fixed bg-white h-22 w-full  flex justify-between p-8 border-b-2  
        
        place-items-center   shadow-md '>

            {/* //homepege */}
            <div className='flex items-center  gap-10  '>
                <button className='text-3xl '><i className="ri-arrow-left-long-fill"
                    onClick={() => {
                        navigate('/')
                    }}></i></button>
                <div className=' bg-blackS h-11  w-11  text-amber-50 border-radi rounded-full font-semibold '>logo</div>
            </div>

            {/* //post movie
            <div className='flex items-center  gap-10  '>to add movie page
                <button className='text-3xl '><i className="ri-arrow-left-long-fill"
                    onClick={() => {
                        navigate('/postMovie')
                    }}></i></button>
                <div className=' bg-blackS h-11  w-11  text-amber-50 border-radi rounded-full font-semibold '>logo</div>
            </div> */}


            <SearchTab />

            <button className=' bg-black h-11  w-72  text-amber-50 border-radi rounded-4xl  
           font-semibold   items-center '
            > Login/Sign in
            </button>


            {/* profile */}
            <div className=' bg-black h-11  w-11 text-amber-50 border-radi rounded-full 
            font-semibold   items-center '
                onClick={() => setIsOpen((prev) => !prev)}
            >profile image </div>


            {/* //profile dropdown */}
            {isOpen && (
                <div className="absolute right-0 z-10 mt-50 w-44 rounded-md border border-gray-200 bg-white shadow-lg">
                    <div
                        onClick={() => handleProfileClick('/postMovie')}
                        className="cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    > Post Movie </div>

                    <div
                        // onClick={() => handleOptionClick('/delete-movie')}
                        className="cursor-pointer px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                    > Delete Movie </div>

                    <div
                        // onClick={() => handleOptionClick('/update-movie')}
                        className="cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >  Update Movie  </div>
                </div>
            )}

        </div>


    )
}

export default Nevbar