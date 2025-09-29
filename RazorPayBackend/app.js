const express=require("express");
const cors=require("cors");
const bodyparser=require("body-parser");
const app=express();
const RazorPayRoute=require("./Routers/RazorPayRoute.js");

app.use(bodyparser.json());
app.use(cors());
app.use("/Payment",RazorPayRoute);


app.listen(3000,()=>{
    console.log("app is running at port 3000");
})