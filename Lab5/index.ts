export default function Lab5(app) { 
  app.get("/lab5/welcome", (req, res) => {
    res.send("Welecome to Lab 5");
  }); 
}