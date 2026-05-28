
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import CheckoutSteps from "../components/CheckoutSteps";

const AddressPage = () => {
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showNewForm, setShowNewForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [addressForm, setAddressForm] = useState({
    AddressLine1: "",
    AddressLine2: "",
    City: "",
    State: "",
    PostalCode: "",
    Country: "India",
  });
  const [cartSummary, setCartSummary] = useState(null);

  const navigate = useNavigate();
  const customerId = localStorage.getItem("customerId");

  useEffect(() => {
    fetchAddresses();
    fetchCartSummary();
  }, []);

  // Fetch addresses
  const fetchAddresses = async () => {
    try {
      const res = await api.get(
        `/api/Addresses/GetAddressesByCustomer/${customerId}`
      );
      if (res.data.Success) {
        setAddresses(res.data.Data);
        if (res.data.Data.length > 0) setSelectedAddressId(res.data.Data[0].Id);
        else setShowNewForm(true);
      }
    } catch (err) {
      console.error(err);
      setShowNewForm(true);
    } finally {
      setLoading(false);
    }
  };

  // Fetch cart summary
  const fetchCartSummary = async () => {
    try {
      const res = await api.get(`/api/Carts/GetCart/${customerId}`);
      if (res.data.Success) setCartSummary(res.data.Data);
    } catch (err) {
      console.error(err);
    }
  };

  // Handle input change
  const handleInputChange = (e) =>
    setAddressForm({ ...addressForm, [e.target.name]: e.target.value });

  // Save new address
  const handleSaveAddress = async () => {
    try {
      const payload = { CustomerId: Number(customerId), ...addressForm };
      const res = await api.post(`/api/Addresses/CreateAddress`, payload);
      if (res.data.Success) {
        fetchAddresses();
        setShowNewForm(false);
        setSelectedAddressId(res.data.Data.Id);
        setAddressForm({
          AddressLine1: "",
          AddressLine2: "",
          City: "",
          State: "",
          PostalCode: "",
          Country: "India",
        });
      } else alert("Failed to save address");
    } catch (err) {
      console.error(err);
      alert("Error saving address");
    }
  };

  // Edit address
  const handleEditClick = (addr) => {
    setEditingAddressId(addr.Id);
    setAddressForm({ ...addr });
  };

  // Update address
  const handleUpdateAddress = async () => {
    try {
      const payload = {
        AddressId: editingAddressId,
        CustomerId: Number(customerId),
        ...addressForm,
      };
      const res = await api.put(`/api/Addresses/UpdateAddress`, payload);
      if (res.data.Success) {
        alert("Address updated successfully");
        fetchAddresses();
        setEditingAddressId(null);
        setAddressForm({
          AddressLine1: "",
          AddressLine2: "",
          City: "",
          State: "",
          PostalCode: "",
          Country: "India",
        });
      } else alert("Failed to update address");
    } catch (err) {
      console.error(err);
      alert("Error updating address");
    }
  };

  // Delete address (DELETE verb with body)
  const handleDeleteAddress = async (addressId) => {
    if (!window.confirm("Are you sure you want to delete this address?")) return;

    try {
      const payload = {
        CustomerId: Number(customerId),
        AddressId: addressId,
      };

      const res = await api.delete(`/api/Addresses/DeleteAddress`, {
        data: payload,
      });

      if (res.data.Success) {
        alert(res.data.Data.Message);

        const updated = addresses.filter((a) => a.Id !== addressId);
        setAddresses(updated);

        // Auto-select another address if deleted
        if (selectedAddressId === addressId) {
          setSelectedAddressId(updated.length > 0 ? updated[0].Id : null);
        }

        if (updated.length === 0) setShowNewForm(true);
      } else {
        alert("Failed to delete address");
      }
    } catch (err) {
      console.error("Error deleting address:", err);
      alert("Error deleting address");
    }
  };

  // Continue to payment
  const handleContinue = () => {
    if (!selectedAddressId) {
      alert("Please select or add an address first.");
      return;
    }

    const selectedAddress = addresses.find((a) => a.Id === selectedAddressId);
    localStorage.setItem("selectedAddress", JSON.stringify(selectedAddress));
    localStorage.setItem("selectedAddressId", selectedAddressId);
    navigate("/payment");
  };

  if (loading) return <div className="text-center mt-5 fs-4">Loading...</div>;

  return (
    <div className="container py-4">
      <CheckoutSteps currentStep="address" />
      <div className="row g-4 position-relative">
        {/* Vertical line for desktop */}
        <div
          className="d-none d-md-block"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: "50%",
            width: "2px",
            backgroundColor: "#dee2e6",
            zIndex: 1,
          }}
        />

        {/* Left: Addresses */}
        <div className="col-12 col-md-6 pe-md-5">
          <h3 className="mb-4 text-primary fw-bold">Delivery Address</h3>

          {addresses.map((addr) => (
            <div
              key={addr.Id}
              className={`card shadow-sm mb-3 p-3 ${
                selectedAddressId === addr.Id ? "border-primary" : "border-light"
              }`}
              style={{
                cursor: "pointer",
                position: "relative",
                backgroundColor:
                  selectedAddressId === addr.Id ? "#f0f8ff" : "#fff",
              }}
            >
              <input
                type="radio"
                style={{ position: "absolute", top: "15px", left: "15px" }}
                checked={selectedAddressId === addr.Id}
                onChange={() => setSelectedAddressId(addr.Id)}
              />

              <div style={{ marginLeft: "35px" }}>
                <strong>{addr.AddressLine1}</strong>, {addr.AddressLine2}
                <br />
                {addr.City}, {addr.State}, {addr.PostalCode}, {addr.Country}
              </div>

              {/* Edit */}
              <button
                className="btn btn-outline-secondary btn-sm"
                style={{ position: "absolute", top: "15px", right: "50px" }}
                onClick={() => handleEditClick(addr)}
              >
                Edit
              </button>

              {/* Delete */}
              <button
                className="btn btn-outline-danger btn-sm fw-bold"
                style={{ position: "absolute", top: "15px", right: "10px" }}
                onClick={() => handleDeleteAddress(addr.Id)}
              >
                ✖
              </button>
            </div>
          ))}

          {/* Add / Edit form */}
          {(showNewForm || editingAddressId) && (
            <div className="card shadow-sm p-4 mt-4">
              <h5 className="mb-3 text-primary fw-bold">
                {editingAddressId ? "Edit Address" : "Add New Address"}
              </h5>

              <div className="row g-2">
                {[
                  "AddressLine1",
                  "AddressLine2",
                  "City",
                  "State",
                  "PostalCode",
                  "Country",
                ].map((field) => (
                  <div key={field} className="col-12 col-md-6">
                    <input
                      type="text"
                      name={field}
                      placeholder={field.replace(/([A-Z])/g, " $1").trim()}
                      value={addressForm[field]}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                ))}
              </div>

              <button
                className="btn btn-success mt-3 w-100 fw-bold"
                onClick={editingAddressId ? handleUpdateAddress : handleSaveAddress}
              >
                {editingAddressId ? "Update Address" : "Save Address"}
              </button>
            </div>
          )}

          {!editingAddressId && !showNewForm && (
            <button
              className="btn btn-outline-primary mt-4 w-100 fw-bold"
              onClick={() => setShowNewForm(true)}
            >
              + Add New Address
            </button>
          )}
        </div>

        {/* Right: Price details */}
        <div className="col-12 col-md-6 ps-md-5">
          <div className="card shadow-sm p-4">
            <h4 className="mb-3">Price Details</h4>
            <hr />
            {cartSummary ? (
              <>
                <div className="d-flex justify-content-between py-1 border-bottom">
                  <span>Base Price</span>
                  <span>₹{cartSummary.TotalBasePrice.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between py-1 border-bottom">
                  <span>Discount</span>
                  <span>₹{cartSummary.TotalDiscount.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between py-1 mt-2 fw-bold">
                  <span>Total Amount</span>
                  <span>₹{cartSummary.TotalAmount.toFixed(2)}</span>
                </div>
                <button className="btn btn-primary w-100 mt-3 fw-bold" onClick={handleContinue}>
                  Continue to Payment
                </button>
              </>
            ) : (
              <p>Loading cart summary...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddressPage;
