import dotenv from "dotenv";
import express from "express";

dotenv.config(); // configures the .env file
const app = express();
const port = process.env.PORT; // using dotenv to dynamically use port

console.log("hello world");

app.get("/", (req, res) => {
    res.send("Hello world!");
});

app.get("/a", (req, res) => {
    res.send("This is a");
});

app.listen(port, () => { // with this you can use localhost:port on whatever browser
    console.log(`App listening on port ${port}`);
});

/*
const x = 1;
export const y = 0;

export default function defaultFunc() {
    console.log("This is a default function being exported")
}

function efunc1() {
    console.log("Hello world from efunc1");
}

function efunc2() {
    console.log(`2 from efunc2, in script2.js, and here is x: ${x}`);
}

function efunc3() {
    console.log(`test`);
}

export {efunc1, efunc2};
*/