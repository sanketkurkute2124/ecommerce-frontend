import React from "react";
import "./CheckoutSteps.css";

const CheckoutSteps = ({ currentStep }) => {
  const steps = [
    { id: "cart", label: "Cart" },
    { id: "address", label: "Address" },
    { id: "payment", label: "Payment" },
    { id: "summary", label: "Summary" },
    { id: "success", label: "Done" },
  ];

  return (
    <div className="checkout-container">
      {steps.map((step, i) => {
        const isActive = currentStep === step.id;
        const isCompleted =
          steps.findIndex((s) => s.id === currentStep) > i;

        return (
          <div key={step.id} className="checkout-step">
            <div
              className={`step-circle 
                ${isActive ? "active" : ""} 
                ${isCompleted ? "completed" : ""}`}
            >
              {isCompleted ? "✔" : i + 1}
            </div>

            <p className={`step-label 
                ${isActive ? "active-text" : ""} 
                ${isCompleted ? "completed-text" : ""}`}
            >
              {step.label}
            </p>

            {i !== steps.length - 1 && (
              <div
                className={`step-line ${
                  isCompleted ? "completed-line" : ""
                }`}
              ></div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CheckoutSteps;
