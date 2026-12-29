import React, { useEffect, useState } from 'react'
import Movie from '../component/Movie'
import axios from 'axios';
import AdMovie from '../component/AdMovie';
import { useNavigate } from 'react-router-dom';

const DisplayMovie = () => {


  const size = 20;

  // 1. Initialize as numbers (0), not arrays ([0])
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [hasPrevious, setHasPrevious] = useState(false);
  const [hasNext, setHasNext] = useState(false)
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    const displayImage = async (page) => {

      try {
        setIsLoading(true)
        const url = `http://localhost:8080/api/movie/search/all`;

        const response = await axios.get(url, {
          params: {
            page: page,
            size: size
          }
        });

        const imageResponse = response.data;
        setData(imageResponse.Movies);

        setTotalPages(imageResponse.totalPages);
        setHasNext(imageResponse.hasNext);
        setHasPrevious(imageResponse.hasPrevious);

      } catch (e) {
        console.error("Error fetching data:", e);
      }
      finally {
        setIsLoading(false);
      }
    };

    displayImage(currentPage);

  }, [currentPage])


  const handleNextPage = () => {

    if (currentPage < totalPages - 1 || hasNext) {
      setCurrentPage((prev) => prev + 1)
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 0 || hasPrevious) {
      setCurrentPage((prev) => prev - 1)
    }
  }

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber - 1)
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)



  if (isLoading) return <p className='text-blue-700 text-5xl'>Loading. Image ..</p>;

  return (
    <div >
      {/* movie in row  */}
      <div className=' flex flex-row overflow-y-auto  '>
        {
          data.map((singleMovie) => (
            <AdMovie name={singleMovie.name}
              dateTime={singleMovie.movieDataTime}
              thumbnailUrl={singleMovie.posterThumbnailUrl}
              language={singleMovie.language}
              id={singleMovie.id}
              key={singleMovie.id}

            />
          ))}
      </div>

      {/* movie col */}
      <div className='flex flex-col pl-[30px] pr-[30px] overflow-x-auto  mt-5  align-bottom  '>

        <div className='font-extrabold pl-4 text-[30px] '>Recommended Movies</div>
        <div className=' flex justify-center '>
          <div className=' flex  flex-wrap  w-300' >
            {
              data.map((singleMovie) => (
                < Movie name={singleMovie.name}
                  dateTime={singleMovie.movieDataTime}
                  thumbnailUrl={singleMovie.posterThumbnailUrl}
                  language={singleMovie.language}
                  id={singleMovie.id}
                  rating={singleMovie.rating}
                  key={singleMovie.id}

                />
              ))}

          </div>
        </div>
      </div>


      {/* pagination */}

      <div className='bg-mist-50 fixed  bottom-0 left-0 w-full h-16 flex items-center justify-center gap-4 z-40 shadow-inner'>
        {/* prev button */}
        <button
          onClick={handlePrevPage}
          disabled={!hasPrevious || isLoading}
          className='bg-red-600 h-11 w-72 text-amber-50 rounded-4xl font-semibold items-center disabled:opacity-50'
        >
          <i className="ri-arrow-left-double-fill"></i> Previous
        </button>

        {/* page buttons */}
        {pages.map((number) => (
          <button
            key={number}
            onClick={() => handlePageClick(number)}
            className={`${currentPage === number - 1 ? ' bg-red-600 ring-2 bg-red-900' : 'bg-red-600'} h-11 w-11 text-amber-50 rounded-full font-semibold items-center`}
            disabled={isLoading}
          >
            {number}
          </button>
        ))}

        {/* next button */}
        <button
          onClick={handleNextPage}
          disabled={!hasNext || isLoading}
          className='bg-red-600 h-11 w-72 text-amber-50 rounded-4xl font-semibold items-center disabled:opacity-50'
        >
          Next <i className="ri-arrow-right-double-fill"></i>
        </button>
      </div>

    </div>
  )
}

export default DisplayMovie  