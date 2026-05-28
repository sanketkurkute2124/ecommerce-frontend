import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import CheckoutSteps from "../components/CheckoutSteps";
const SummaryPage = () => {
  const navigate = useNavigate();

  const customerId = localStorage.getItem("customerId");
  const selectedAddressId = localStorage.getItem("selectedAddressId");
  const storedAddress = JSON.parse(localStorage.getItem("selectedAddress") || "null");
  const storedPaymentMethod = localStorage.getItem("selectedPaymentMethod") || "Not selected";

  const [address, setAddress] = useState(storedAddress);
  const [cart, setCart] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(storedPaymentMethod);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSummaryData();
  }, []);

  const loadSummaryData = async () => {
    try {
      await fetchAddress();
      await fetchCartItems();
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  };

  // Fetch selected Address
  const fetchAddress = async () => {
    if (!selectedAddressId || address) return;

    const res = await api.get(
      `/api/Addresses/GetAddressById/${selectedAddressId}`
    );
    if (res.data.Success) setAddress(res.data.Data);
  };

  // Fetch Cart Items
  const fetchCartItems = async () => {
    const res = await api.get(`/api/Carts/GetCart/${customerId}`);
    if (res.data.Success) setCart(res.data.Data);
  };

  if (loading) return <div className="text-center mt-5 fs-4">Loading Summary...</div>;

  return (
    <div className="container py-4">
        <CheckoutSteps currentStep="summary" />
      <h2 className="text-primary fw-bold mb-4">Order Summary</h2>

      <div className="row g-4">

        {/* Products Summary */}
        <div className="col-md-6">
          <div className="card shadow-sm p-3">
            <h4 className="fw-bold mb-3">🛍 Products</h4>
            <hr />

            {cart?.Items?.length > 0 ? (
              cart.Items.map((item) => (
                <div key={item.ProductId} className="d-flex mb-3 p-2 border rounded">
                  <img
                    src={item.ImageUrl || "https://via.placeholder.com/80"}
                    alt={item.ProductName}
                    width={70}
                    height={70}
                    className="rounded me-3"
                  />
                  <div>
                    <h6 className="fw-bold">{item.ProductName}</h6>
                    <p className="m-0">Qty: {item.Quantity}</p>
                    <p className="fw-bold text-success m-0">₹{item.Price}</p>
                  </div>
                </div>
              ))
            ) : (
              <p>No products found!</p>
            )}

            <hr />
            <h5>Total: ₹{cart?.TotalAmount}</h5>
          </div>
        </div>

        {/* Address Summary */}
        <div className="col-md-6">
          <div className="card shadow-sm p-3 mb-3">
            <h4 className="fw-bold mb-3">📍 Delivery Address</h4>
            <hr />
            {address ? (
              <>
                <p className="m-0"><strong>{address.AddressLine1}</strong></p>
                <p className="m-0">{address.AddressLine2}</p>
                <p className="m-0">{address.City}, {address.State}</p>
                <p className="m-0">{address.PostalCode}, {address.Country}</p>
              </>
            ) : (
              <p>No address selected</p>
            )}
          </div>

          {/* Payment Summary */}
          <div className="card shadow-sm p-3">
            <h4 className="fw-bold mb-3">💳 Payment Method</h4>
            <hr />
            <p className="fw-semibold">{paymentMethod || "Not selected"}</p>
          </div>

          {/* Place Order */}
          <button
            className="btn btn-primary w-100 mt-3 fw-bold"
            onClick={() => navigate("/success")}
          >
            ✔ Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default SummaryPage;
