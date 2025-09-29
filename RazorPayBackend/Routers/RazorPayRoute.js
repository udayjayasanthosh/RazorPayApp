const express=require("express");
const RazorPayRoute=express.Router();
const { CreateOrder, VerifyOrder } = require("../Controllers/RazorPayController.js");

RazorPayRoute.post("/createOrder",CreateOrder);
RazorPayRoute.post("/verifyOrder",VerifyOrder);

module.exports=RazorPayRoute;