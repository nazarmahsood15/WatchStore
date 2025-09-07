import mongoose from "mongoose";





export default function connectDB(){
    mongoose.connect("mongodb://localhost:27017/watch").then(function(connectioin){
        console.log(connectioin);
        console.log("db connect successfull")
    })
}