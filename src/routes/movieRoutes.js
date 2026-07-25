// const express= require ('express')
// const movieRouter= express.Router()



// const { 
//     getMovieApi,
//     getObjectMovieId,
//     getMovie,
//     timeMiddleware,
//     checkMovieIdMiddleware,
//     tokenMidlleware,
//     loggerMiddleware,
// } = require ("../controllers/movieController.js")

// movieRouter.get ('/daftarmovie', getMovieApi)
// // movieRouter.get (`/daftaramovie/:id`, getObjectMovieId)
// // movieRouter.get ('/daftarmovie', timeMiddleware,)



// module.exports = {movieRouter}

const express= require ('express')
const movieRouter= express.Router()


const {readMovie, readMovieById, createMovie, updateMovie, deleteMovie} = require ('../controllers/movieController.js')
const {authJWT} = require ('../middleware/auth.js')


movieRouter.get ('/movie', readMovie)
movieRouter.get ('/movie/:id', readMovieById)
// movieRouter.get ()

movieRouter.post (`/movie`, createMovie,)
movieRouter.put ('/movie/:id', updateMovie)
movieRouter.delete ('/movie/:id', deleteMovie)



module.exports = movieRouter