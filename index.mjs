import express from 'express';
import solarSystem from 'npm-solarsystem';

//express is an api engine
//it lets you make your own APIs
const app = express();

//EJS is a way to dynmaically build htmlpages
//and easily substitute data into them
app.set("view engine", "ejs");
app.use(express.static("public"));

//the nine planets (Pluto included), used by the navbar partial and the planet route
//app.locals is available in every view automatically
app.locals.planets = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"];

//public folder
//shows up in your "local server" AKA: "http://localhost:3000/"
app.get('/', async (req, res) => {
   let url = "https://pixabay.com/api/?key=20426927-497d14db9c234faf7d0df8317&per_page=50&orientation=horizontal&q=space%20planet";

   try {
      let response = await fetch(url);
      let data = await response.json();

      //pick 4 random pictures out of the results
      let planetPics = [];
      for (let pic of data.hits) {
         for (let name of app.locals.planets) {
            if (pic.tags.toLowerCase().includes(name.toLowerCase())) {
               planetPics.push(pic);
               break;
            }
         }
      }
      let mixed = planetPics.sort(() => Math.random() - 0.5);
      res.render('home.ejs', {images: mixed.slice(0, 4), errorMessage: ""});
   } catch (err) {
      //any failure (no internet, bad status, bad json) still renders the page with the navbar
      console.log(err);
      res.render('home.ejs', {images: [], errorMessage: "could not request random images"});
   }
});

//one route and one view (planet.ejs) for all of the planets
app.get('/planetInfo', (req, res) => {
   let planet = req.query.planet; //planet from the navbar link
   let planetData;

   //solarSystem.getMars(), solarSystem.getJupiter(), etc.
   if (planet == "Mercury") {
      planetData = solarSystem.getMercury();
   } else if (planet == "Venus") {
      planetData = solarSystem.getVenus();
   } else if (planet == "Earth") {
      planetData = solarSystem.getEarth();
   } else if (planet == "Mars") {
      planetData = solarSystem.getMars();
   } else if (planet == "Jupiter") {
      planetData = solarSystem.getJupiter();
   } else if (planet == "Saturn") {
      planetData = solarSystem.getSaturn();
   } else if (planet == "Uranus") {
      planetData = solarSystem.getUranus();
   } else if (planet == "Neptune") {
      planetData = solarSystem.getNeptune();
   } else if (planet == "Pluto") {
      planetData = solarSystem.getPluto();
   } else {
      res.send("Planet not found");
      return;
   }

   res.render('planet.ejs', {name: planet, planetData: planetData});
});

app.listen(3000, () => {
   console.log('server started');
});
