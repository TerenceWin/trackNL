import express from 'express';
import bodyParser from 'body-parser';

const app = express(); 
const PORT = 3000; 

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

const year = new Date().getFullYear();

app.get("/", (req, res) => {
    res.render("index.ejs", {
        title: "TrackNL",
        year: year});
}); 

app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
}); 