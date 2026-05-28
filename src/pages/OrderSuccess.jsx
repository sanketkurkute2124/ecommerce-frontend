import React, { useEffect, useState } from "react";
import Confetti from "react-confetti";

const OrderSuccess = () => {
  const [showConfetti, setShowConfetti] = useState(true);

  // Stop confetti after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: "90vh", position: "relative" }}
    >
      {showConfetti && <Confetti width={window.innerWidth} height={window.innerHeight} />}

      {/* Animated Tick */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/845/845646.png"
        alt="success"
        width="150"
        className="animated-tick"
      />

      <h2 className="text-success fw-bold mt-3 animate-text">
        Order Placed Successfully!
      </h2>

      <p className="mt-3 fs-5 text-center animate-text-delay">
        Thank you for shopping with us 🎉  
      </p>

      <button
        className="btn btn-primary mt-3 animate-btn"
        onClick={() => (window.location.href = "/products")}
      >
        Continue Shopping
      </button>

      {/* CSS Animations */}
      <style>{`
        .animated-tick {
          animation: pop 0.6s ease-out forwards;
        }

        @keyframes pop {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.3); opacity: 1; }
          100% { transform: scale(1); }
        }

        .animate-text {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-text-delay {
          opacity: 0;
          animation: fadeInUp 1s ease-out forwards;
          animation-delay: 0.4s;
        }

        .animate-btn {
          opacity: 0;
          animation: fadeInUp 1s ease-out forwards;
          animation-delay: 0.8s;
        }

        @keyframes fadeInUp {
          0% { transform: translateY(20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default OrderSuccess;
