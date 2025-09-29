const Razorpay = require("razorpay");
const PaymentModel = require("../Models/PaymentModel.js");
const crypto = require("crypto");

const razorpay = new Razorpay({
    key_id: "rzp_test_RMAseZ2jJRi5Lb",
    key_secret: "7bBwgh7cRUIcoKz2aAmMfzCF",
});

const CreateOrder = async (req, res) => {
    try {
        const { userID, amount } = req.body;
        if (!userID || !amount) {
            return res.status(400).json({
                message: "User Id or Amount is Required"
            })
        }

        const order = await razorpay.orders.create({
            amount: amount * 100,
            currency: "INR",
            payment_capture: 1,
        });

        const data = new PaymentModel({
            Amount: order.amount,
            orderId: order.id,
            userID: userID,
        });

        await data.save();

        return res.status(200).json({
            success: true,
            orderId: order.id,
            amount: order.amount,
            keyId: razorpay.key_id,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: err.message });
    }
};


const VerifyOrder = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const generated_signature = crypto
        .createHmac("sha256", razorpay.key_secret)
        .update(razorpay_order_id + "|" + razorpay_payment_id)
        .digest("hex");

    try {
        if (generated_signature === razorpay_signature) {
            await PaymentModel.findOneAndUpdate(
                { orderId: razorpay_order_id },
                { Status: "Success", PaymentId: razorpay_payment_id }
            );
            return res.status(200).json({ success: true, message: "Payment Successful" });
        } else {
            await PaymentModel.findOneAndUpdate(
                { orderId: razorpay_order_id },
                { Status: "Failed", PaymentId: razorpay_payment_id }
            );
            return res.status(400).json({ success: false, message: "Invalid signature" });
        }
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, message: err.message });
    }
};

module.exports = {
    CreateOrder,
    VerifyOrder
}