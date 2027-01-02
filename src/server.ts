import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import app from "./app";

mongoose.connect(process.env.MONGO_URL as string, {})
    .then((data) => {
        console.log("MONGOdb yaxshi ishladi");
        const PORT = process.env.PORT ?? 3003;
        app.listen(PORT, function () {
            console.info(`The server is running succesfully on port: ${PORT}`);
            console.info(`Admin project on http//localhost:${PORT}/admin \n`);
        });
    })
    .catch((err) => {
        console.log("erron on connection", err);
    })






//console.log("PORT:", process.env.MONGO_URL)





/*import dotenv from "dotenv";
dotenv.config();

console.log("PORT:", process.env.PORT); */











































// Architectural pattern: MVC, Dependency Injection, MVP

// Design pattern: Middleware, Decorator









/*
console.log("EXECUTED");

import moment from 'moment';
const currentTime = moment().format("YYYY MM DD");
console.log(currentTime);

const person: string = "DAVID";
const count: number = 100; 
*/