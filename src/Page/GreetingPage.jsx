import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

const GreetingPage = () => {
  
   const location = useLocation();
  const navigate = useNavigate();

//   const movie = propMovie || location.state?.movie;

//   const formattedRating =  typeof movie?.rating === "number" ? movie.rating.toFixed(2) : "N/A";

  return (
    <section className="mx-auto max-w-xl mt-12 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
        Welcome back
      </p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">
        Hey  ---shweta---, ready for showtime?
      </h1>

      

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Browse Movies
        </button>
        
      </div>
    </section>
  );
}

export default GreetingPage
