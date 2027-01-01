import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';

const Payment = ({selectedSeats , allSeatPrice}) => {
    // const location = useLocation();
    // const selectedSeats = location.state?.selectedSeats || []
    // const allSeatPrice = location.state?.allSeatPrice;

    console.log("All seat price : " + allSeatPrice);
    const [isPaymentStart, setIsPaymentStart] = useState(false);

    selectedSeats.for

    const [bookingResponseData, setBookingResponse] = useState([])

    useEffect(() => {
        const handleSeatBooking = async () => {
            if (selectedSeats.length === 0 || !isPaymentStart) return;
            try {
                const responseArray = [];

                for (let i = 0; i < selectedSeats.length; i++) {
                    const setId = selectedSeats[i].id;

                    const url = `http://localhost:8080/api/movie/seat/booking`;
                    const response = await axios.put(url, null, {
                        params: {
                            id: setId
                        }
                    });

                    console.log("i : " + i + " response : " + response.data)
                    responseArray.push(response.data)
                }
                setBookingResponse(responseArray);

            } catch (e) {
                console.error("shweta error yaha hai : " + e)
            }
        }


        handleSeatBooking();
    }, [selectedSeats]);

    console.log("Razor response  :" + bookingResponseData.orderId)


 useEffect(() =>{

    const handlePayment = async () => {
        setIsPaymentStart(true);

        try {
            // 1. Check if Razorpay SDK loaded from index.html
            if (!window.Razorpay) {
                alert("Razorpay SDK failed to load. Please refresh the page.");
                setIsPaymentStart(false);
                return;
            }


            // 2. Create Order on Spring Boot Backend
            const url = `http://localhost:8080/api/payments/create-order`;//https://api.razorpay.com/v1/orders
            const { data: orderData } = await axios.post(url, null, {
                params: {
                    amount: allSeatPrice,
                    currency: "INR"
                }

            }
            );

            console.log("payment ===== response  :" + bookingResponseData.orderId)



            // 3. Configure Razorpay Modal Options
            const options = {
                key: orderData.keyId, // rzp_test_... from backend
                amount: orderData.amountInPaise,
                currency: orderData.currency,
                name: "BookMyMovie",
                description: `Booking for ${selectedSeats.length} seat(s)`,
                order_id: orderData.orderId,

                // 4. Handler called automatically after user completes payment
                handler: async function (response) {
                    try {
                        const url = "http://localhost:8080/api/payments/verify";
                        const verifyRes = await axios.post(url,
                            {
                                razorpayOrderId: response.razorpay_order_id,
                                razorpayPaymentId: response.razorpay_payment_id,
                                razorpaySignature: response.razorpay_signature,
                            }
                        );

                        if (verifyRes.data.status === "SUCCESS") {
                            alert("Payment Successful! Booking Confirmed.");
                            if (onPaymentSuccess) {
                                onPaymentSuccess(verifyRes.data);
                            }
                        } else {
                            alert("Payment verification failed.");
                        }
                    } catch (err) {
                        console.error("Verification error:", err);
                        alert("Error verifying payment on server.");
                    }
                },
                theme: {
                    color: "#3399cc",
                },
            };

            // 5. Open Razorpay Checkout Popup
            const paymentObject = new window.Razorpay(options);
            paymentObject.on("payment.failed", function (response) {
                alert(`Payment failed: ${response.error.description}`);
            });
            paymentObject.open();
        } catch (error) {
            console.error("Order creation error:", error);
            alert("Could not initiate payment. Please try again.");
        } finally {
            setIsPaymentStart(false);
        }
    } 
    handlePayment() 
  }, [allSeatPrice]);

  return ;

    // return (
 

    //     // <button
    //     //     onClick={handlePayment}
    //     //     disabled={isPaymentStart || selectedSeats.length === 0}
    //     //     className="h-10  w-130 bg-fuchsia-800 transition-all text-2xl rounded-4xl mt-3 text-white items-center 
    //     //       text-center pt-1 font-bold  "
    //     // >
    //     //     {isPaymentStart ? "Processing..." : `Pay ₹ ${allSeatPrice}`}
    //     // </button>

    // )
};

export default Payment
