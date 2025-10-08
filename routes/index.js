import express from "express"
import fs, { read } from "fs"

const router = express.Router()


router.get("/", (req, res) => {
    res.render("index.njk", {
        title: "Hej och välkommen till min sida där du kan hitta filmer och spel!",
         "Klicka på länkarna ovan för att se alla filmer eller spel."
    })
})

router.get("/about", (req, res) => {
    res.render("about.njk", {
        title: "Om oss - Information",
        message: "Detta är ett skolarbete av Viktor. Här kan du hitta information om olika filmer och spel. Hoppas du hittar något du gillar!"
    })
})

const {movies} = JSON.parse(fs.readFileSync("./data/movies.json"))

const {games} = JSON.parse(fs.readFileSync("./data/games.json"))

router.get("/movies", (req, res) => {
    res.render("movies.njk", {
        title: "Alla filmer",
        message: "Här är en lista på alla filmer i vår samling. Klicka på en film för att se mer information.",
        movies
    })
})

router.get("/movies/:id", (req, res) => {
    console.log(req.params)
    const movie = movies.find(m => m.id === +req.params.id)
    if (movie) {
        res.render("movie.njk", {
            title: movie.title,
            movie
        })
    } else {
        res.status(404).json({error: "Movie not found"})
    }
})

router.get("/games", (req, res) => {
    res.render("games.njk", {
        title: "Alla spel",
        games
    })
})

router.get("/games/:id", (req, res) => {
    console.log(req.params)
    const game = games.find(m => m.id === +req.params.id)
    if (game) {
        res.render("game.njk", {
            title: game.title,
            game
        })
    } else {
        res.status(404).json({error: "games not found"})
    }
})

export default router