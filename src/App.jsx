
// // import React from "react";
// // import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// // import OrderSuccess from "./pages/OrderSuccess";
// // import ProductList from "./pages/ProductList";
// // import CartPage from "./pages/CartPage";
// // import RegisterPage from "./pages/RegisterPage";
// // import LoginPage from "./pages/LoginPage";

// // // Check if customer logged in
// // const isLoggedIn = () => {
// //   return localStorage.getItem("customerId") !== null;
// // };

// // function App() {
// //   return (
// //     <Router>
// //       <Routes>
        
// //         {/* Default page → Login */}
// //         <Route path="/" element={<Navigate to="/login" />} />

// //         {/* Login */}
// //         <Route path="/login" element={<LoginPage />} />

// //         {/* Registration */}
// //         <Route path="/register" element={<RegisterPage />} />

// //         {/* Products (protected) */}
// //         <Route
// //           path="/products"
// //           element={isLoggedIn() ? <ProductList /> : <Navigate to="/login" />}
// //         />

// //         {/* Cart (protected) */}
// //         <Route
// //           path="/cart"
// //           element={isLoggedIn() ? <CartPage /> : <Navigate to="/login" />}
// //         />

// //         {/* Order Success (protected) */}
// //         <Route
// //           path="/order-success"
// //           element={isLoggedIn() ? <OrderSuccess /> : <Navigate to="/login" />}
// //         />

// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;


// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// import OrderSuccess from "./pages/OrderSuccess";
// import ProductList from "./pages/ProductList";
// import CartPage from "./pages/CartPage";
// import RegisterPage from "./pages/RegisterPage";
// import LoginPage from "./pages/LoginPage";
// import AddressPage from "./pages/AddressPage"; // <-- Import AddressPage
// import PaymentPage from "./pages/PaymentPage";
// import SummaryPage from "./pages/SummaryPage";

// // Check if customer logged in
// const isLoggedIn = () => localStorage.getItem("customerId") !== null;

// function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Default page → Login */}
//         <Route path="/" element={<Navigate to="/login" />} />

//         {/* Login */}
//         <Route path="/login" element={<LoginPage />} />

//         {/* Registration */}
//         <Route path="/register" element={<RegisterPage />} />

//         {/* Products (protected) */}
//         <Route
//           path="/products"
//           element={isLoggedIn() ? <ProductList /> : <Navigate to="/login" />}
//         />

//         {/* Cart (protected) */}
//         <Route
//           path="/cart"
//           element={isLoggedIn() ? <CartPage /> : <Navigate to="/login" />}
//         />

//         {/* Address (protected) */}
//         <Route
//           path="/address"
//           element={isLoggedIn() ? <AddressPage /> : <Navigate to="/login" />}
//         />

//         {/* Order Success (protected) */}
//         <Route
//           path="/order-success"
//           element={isLoggedIn() ? <OrderSuccess /> : <Navigate to="/login" />}
//         />

//         <Route
//         path="/payment"
//         element={isLoggedIn() ? <PaymentPage /> : <Navigate to="/login" />}
//         />
      
//        <Route path="/summary" element={<SummaryPage />} />
        
//       </Routes>
//     </Router>
//   );
// }

// export default App;



import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import OrderSuccess from "./pages/OrderSuccess";
import ProductList from "./pages/ProductList";
import CartPage from "./pages/CartPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import AddressPage from "./pages/AddressPage";
import PaymentPage from "./pages/PaymentPage";
import SummaryPage from "./pages/SummaryPage";
import ProductDetails from "./pages/ProductDetails";
import ProtectedRoute from "./components/ProtectedRoute";

// Check if customer logged in
const isLoggedIn = () => localStorage.getItem("customerId") !== null;

function App() {
  return (
    <Router>
      <Routes>

        {/* Default page → Login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Public Pages */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Pages */}
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <ProductList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/products/:productId"
          element={
            <ProtectedRoute>
              <ProductDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/address"
          element={
            <ProtectedRoute>
              <AddressPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment"
          element={
            <ProtectedRoute>
              <PaymentPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/summary"
          element={
            <ProtectedRoute>
              <SummaryPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/success"
          element={
            <ProtectedRoute>
              <OrderSuccess />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Router>
  );
}

export default App;

