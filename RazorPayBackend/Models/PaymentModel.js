const mongoose=require("mongoose");

const Payment = new mongoose.Schema({
    orderId: {
        type: String,
        required: true,
    },
    userID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true, 
    },
    Amount: {
        type: Number,
        required: true, 
    },
    Status: {
        type: String,
        default: null,
    },
    PaymentId:{
        type:String
    }
});

const PaymentModel = mongoose.model("payments", Payment); 
module.exports = PaymentModel;
