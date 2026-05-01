import Razorpay from "razorpay";

let razorpayInstance = null;

const getRazorpayInstance = () => {
    if (!razorpayInstance) {
        console.log("KEY ID:", process.env.RAZORPAY_KEY_ID);

        razorpayInstance = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET,
        });
    }

    return razorpayInstance;
};

export default getRazorpayInstance;