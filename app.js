const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

// Home page
app.get("/", function(req, res) {
    res.sendFile(__dirname + "/ex5.html");
});

// BMI calculation
app.post("/calculate", function(req, res) {

    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    const bmi = weight / (height * height);

    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
    } 
    else if (bmi < 24.9) {
        category = "Normal weight";
    } 
    else if (bmi < 29.9) {
        category = "Overweight";
    } 
    else {
        category = "Obese";
    }

    res.send(`
        <h2>Your BMI is: ${bmi.toFixed(2)}</h2>
        <h3>Category: ${category}</h3>
        <br>
        <a href="/">Back</a>
    `);
});

// Server
app.listen(3000, function() {
    console.log("Server running at http://localhost:3000");
});