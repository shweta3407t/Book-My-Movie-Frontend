import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Movie from '../component/Movie';
import { useLocation } from 'react-router-dom';

const SearchResponse = () => {

     const location =  useLocation();
  const keyword = location.state?.keyword;




  const size = 20;

  // 1. Initialize as numbers (0), not arrays ([0])
  const [currentPage, setCurrentPage] =  useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [hasPrevious, setHasPrevious] = useState(false);
  const [hasNext, setHasNext] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);



  useEffect(() => {
    setCurrentPage(0);
   }, [keyword]);
  

   useEffect(() => {

    const displayMovie = async (page) => {

      try {

         if (!keyword || keyword === "") {
        setData([]);
         setTotalPages(1);
        setHasPrevious(false);
        setHasNext(false);
        return  
      }

        setIsLoading(true)
        const url = `http://localhost:8080/api/movie/search/keyword`;

        const response = await   axios.get(url, {
          params: {
            keyword : keyword ,
            page: page,
            size: size
          }
        });

        const data = response.data;
        setData(data.movies);
        setCurrentPage(data.currentPage);
        setTotalPages(data.totalPages);
        setHasNext(data.hasNext);
        setHasPrevious(data.hasPrevious);

      } catch (e) {
        console.error("Error fetching data:", e);
      }
      finally {
        setIsLoading(false);
      }
    }

    displayMovie(currentPage);

  }, [currentPage , keyword])


  const handleNextPage = () => {

    if (currentPage < totalPages - 1 || hasNext) {
      setCurrentPage((prev) => prev + 1)
    }
  }

  const handlePrevPage = () => {
    if (currentPage > totalPages - 1 || hasPrevious) {
      setCurrentPage((prev) => prev + 1)
    }
  }

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber - 1)
  }

  const pages =  Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div >
      {/* images */}
      <div>{
        data.map((singleMovie) => (

          < Movie name={singleMovie.name}
            dateTime={singleMovie.dateTime}
            thumbnailUrl={singleMovie.thumbnailUrl}
            language={singleMovie.language}
            key={singleMovie.id}

          />
        ))}

      </div>


      {/* pagination div */}
      <div className='bg-mist-50 fixed  bottom-0 left-0 w-full h-16 flex items-center justify-center gap-4 z-40 shadow-inner'>
        {/* prev button */}
        <button
          onClick={handlePrevPage}
          disabled={!hasPrevious || isLoading}
          className='bg-amber-500 h-11 w-72 text-amber-50 rounded-4xl font-semibold items-center disabled:opacity-50'
        >
          <i className="ri-arrow-left-double-fill"></i> Previous
        </button>

        {/* page buttons */}
        {pages.map((number) => (
          <button
            key={number}
            onClick={() => handlePageClick(number)}
            // 4. Fixed template literal syntax (${...}) and 0-indexed comparison
            className={`${currentPage === number - 1 ? 'bg-amber-700 ring-2 ring-amber-900' : 'bg-amber-500'} h-11 w-11 text-amber-50 rounded-full font-semibold items-center`}
            disabled={isLoading}
          >
            {number}
          </button>
        ))}

        {/* next button */}
        <button
          onClick={handleNextPage}
          disabled={!hasNext || isLoading}
          className='bg-amber-500 h-11 w-72 text-amber-50 rounded-4xl font-semibold items-center disabled:opacity-50'
        >
          Next <i className="ri-arrow-right-double-fill"></i>
        </button>
      </div> 

    </div>
  )
}

export default SearchResponse
