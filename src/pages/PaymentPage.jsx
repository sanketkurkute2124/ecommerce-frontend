import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import CheckoutSteps from "../components/CheckoutSteps";

const PaymentPage = () => {
  const [cartSummary, setCartSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderId, setOrderId] = useState(() => localStorage.getItem("orderId"));

  const navigate = useNavigate();
  const customerId = localStorage.getItem("customerId");

  useEffect(() => {
    if (!orderId) {
      const generatedOrderId = `order_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem("orderId", generatedOrderId);
      setOrderId(generatedOrderId);
    }
    fetchCartSummary();
  }, []);

  const fetchCartSummary = async () => {
    try {
      const res = await api.get(`/api/Carts/GetCart/${customerId}`);
      if (res.data.Success) setCartSummary(res.data.Data);
    } catch (err) {
      console.error("Cart summary error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceOrder = async () => {
    setPlacingOrder(true);

    try {
      // ✅ COD FLOW
      if (paymentMethod === "COD") {
        await api.post("/api/Payment/VerifyPayment", {
          orderId,
          customerId,
          amount: cartSummary.TotalAmount,
          paymentMethod: "COD",
        });

        localStorage.setItem("selectedPaymentMethod", paymentMethod);
        navigate("/summary");
        return;
      }

      // ✅ RAZORPAY FLOW
      if (paymentMethod === "RazorPay") {
        const res = await api.post("/api/Payment/CreateRazorpayOrder", {
          orderId,
          customerId,
          amount: cartSummary.TotalAmount,
          paymentMethod: "RazorPay",
        });

        const order = res.data;

        const options = {
          key:
            import.meta.env.VITE_RAZORPAY_KEY ||
            "rzp_test_1DP5mmOlF5G5ag",
          amount: order.amount,
          currency: "INR",
          name: "E-Commerce App",
          description: "Order Payment",
          order_id: order.id,

          handler: async function (response) {
            await api.post("/api/Payment/VerifyPayment", {
              orderId,
              customerId,
              amount: cartSummary.TotalAmount,
              paymentMethod: "RazorPay",
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
            });

            localStorage.setItem("selectedPaymentMethod", paymentMethod);
            navigate("/summary");
          },

          prefill: {
            name: "Customer",
            email: "test@gmail.com",
          },

          theme: {
            color: "#0d6efd",
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      }
    } catch (err) {
      console.error(err);
      alert("Payment failed");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading)
    return <div className="text-center mt-5 fs-4">Loading...</div>;

  return (
    <div className="container py-4">
      <CheckoutSteps currentStep="payment" />

      <div className="row g-4">
        {/* LEFT SIDE */}
        <div className="col-md-6">
          <h3>Select Payment Method</h3>

          {["COD", "RazorPay"].map((method) => (
            <div
              key={method}
              className={`card p-3 mb-2 ${
                paymentMethod === method ? "border-primary" : ""
              }`}
              onClick={() => setPaymentMethod(method)}
              style={{ cursor: "pointer" }}
            >
              <input
                type="radio"
                checked={paymentMethod === method}
                readOnly
              />
              <strong className="ms-2">{method}</strong>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div className="col-md-6">
          <div className="card p-4">
            <h4>Price Details</h4>

            <div className="d-flex justify-content-between">
              <span>Total</span>
              <span>₹{cartSummary.TotalAmount}</span>
            </div>

            <button
              className="btn btn-primary w-100 mt-3"
              disabled={placingOrder}
              onClick={handlePlaceOrder}
            >
              {placingOrder ? "Processing..." : "Place Order"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;