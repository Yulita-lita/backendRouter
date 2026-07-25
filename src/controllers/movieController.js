// let movies = [
//     {id : 1, title : "Spider-Man", year : 2002},
//     {id : 2, title : "John Wick", year : 2014},
//     {id : 3, title : "The Avengers", year : 2012},
//     {id : 4, title : "Logan", year : 2014},
// ]

// const loggerMiddleware = (req, res, next) => {
//   console.log ("Ada request masuk")
//   next ()
// }

// const tokenMidlleware = (req, res, next) => {
//   let { token } = req.query

//   if (token === "12345") {
//     next ()
//   } else {
//     res.status (401). json ({
//       message : "Token tidak valid"
//     })
//   }
// }

// const checkMovieIdMiddleware = (req, res, next) => {
//   let { id } = req.params
//   let result = movies.find (item => item.id === Number (id))

//   if (result) {
//     next ()
//   } else {
//     res.status (400).json ({messeage: "Movie tidak ditemukan"})
//   }
// }
// const timeMiddleware = (req, res, next) => {
//   console.log (new Date())
//   next()
// }
// const getMovie = (req, res) => {
//   let result = ""
//   movies.forEach(function(item, index){
//     result += `<h1>  ${item.id} ${item. title} ${item.year}</h1>` 
//   })
//   res.send(result);

// };

// const getObjectMovieId = (req, res) => {
//   let {id} = req.params;
//   let hasil = movies.find((item) => {
//    return item.id === Number(id)
//   })
//   if(!hasil) {
//     return res.send("<h1>Movie Tidak Ditemukan</hi>")
//   }

//   res.send(hasil)

// }

// const getMovieApi = (req, res) => {
//     let {title, year} = req.query
//     if(title === undefined){
//         title = ""
//     }
//     let result = movies.filter((item, index) => {
//         return (item.title.toLocaleLowerCase().includes(title.toLocaleLowerCase()) && (!year || item.year == year)
//       )
//     })
//     res.json(result)
// };

// const getObjectMovieIdApi = (req, res) => {
//   let {id} = req.params;
//   let hasil = movies.find((item) => {
//    return item.id === Number(id)
//   })
//   if(!hasil) {
//     return res.send("<h1>Movie Tidak Ditemukan</hi>")
//   }
//   res.json(hasil)
// }

// module.exports =
// {
//     getObjectMovieIdApi,
//     getMovieApi,
//     getObjectMovieId,
//     getMovie,
//     timeMiddleware,
//     checkMovieIdMiddleware,
//     tokenMidlleware,
//     loggerMiddleware,
// }

const connectionPool = require ('../config/db.js')

const readMovie = (req, res) => {
  let queryText= "SELECT * FROM tb_movie"

  connectionPool.query (queryText, (err, data) =>{
    if (err){
      console.log (err)
      return
    }
    
    res.json (data)
  })
}

const readMovieById = (req, res) => {
  let {id} =req.params
  let queryText= `SELECT * FROM tb_movie WHERE id_tb_movie = ${id}`

  connectionPool.query (queryText, (err, data) =>{
    if (err){
      console.log (err)
      return
    }
    
    res.json (data)
  })
}

const createMovie = (req, res) => {
  let {title, year}=req.body
  let queryText = `INSERT INTO tb_movie (title_tb_movie, year_tb_movie)
  VALUE ("${title}", ${year})`

  connectionPool.query (queryText, (err,data) =>{
    if (err) {
      console.log (err)
      return
    }

    res.json ({'Message' : "Berhasil"})
  })
}

const updateMovie = (req, res) => {
  let {title, year} = req.body
  let {id} = req.params 
  let queryText = `UPDATE tb_movie
                   SET title_tb_movie = '${title}',  year_tb_movie = ${year}
                   WHERE id_tb_movie = ${id}`

  connectionPool.query (queryText, (err, data) =>{
    if (err) {
      console.log (err)
      return;
    }

    res.json ({'Message' : "Berhasil"})
  })
}

const deleteMovie = (req, res) => {
  let {id} = req.params
  let queryText = `DELETE FROM tb_movie WHERE id_tb_movie = ${id}`


  connectionPool.query (queryText, (err, data) =>{
    if (err){
      console.log (err)
      return
    }
    
    res.json (data)
  })
}
module.exports= {readMovie, readMovieById, createMovie, updateMovie, deleteMovie}