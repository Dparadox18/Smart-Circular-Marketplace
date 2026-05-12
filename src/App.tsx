import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import LandingPage from "./pages/LandingPage";
import SellItem from "./pages/SellItem";
import ProductSum from "./pages/ProductSum";
import History from "./pages/History";
import Manufacturer from "./pages/Manufacturer";
import CategoryPage from "./pages/CategoryPage";
import ManufacturerDashboard from "./pages/ManufacturerDashboard";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import "./styles/global.scss";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const App: React.FC = () => {
  const location = useLocation();

  // Hide Header/Footer on specific routes
  const hideHeaderRoutes = [
    "/login",
    "/signup",
    "/landing",
    "/sell",
    "/product-summary",
    "/history",
    "/manufacturer",
    "/category/laptops",
    "/category/mobiles",
    "/category/tv",
    "/manufacturer-dashboard",
  ];

  const hideFooterRoutes = [
    "/login",
    "/signup",
    "/landing",
    "/sell",
    "/product-summary",
    "/history",
    "/manufacturer",
    "/category/laptops",
    "/category/mobiles",
    "/category/tv",
    "/manufacturer-dashboard",
  ];

  const hideHeader = hideHeaderRoutes.includes(location.pathname);
  const hideFooter = hideFooterRoutes.includes(location.pathname);

  return (
    <div className="app">
      {/* Header */}
      {!hideHeader && <Header />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>

          {/* Home */}
          <Route
            path="/"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5 }}
              >
                <Home />
              </motion.div>
            }
          />

          {/* Login */}
          <Route
            path="/login"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5 }}
              >
                <Login />
              </motion.div>
            }
          />

          {/* Signup */}
          <Route
            path="/signup"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5 }}
              >
                <Signup />
              </motion.div>
            }
          />

          {/* Landing */}
          <Route
            path="/landing"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5 }}
              >
                <LandingPage />
              </motion.div>
            }
          />

          {/* Sell */}
          <Route
            path="/sell"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5 }}
              >
                <SellItem />
              </motion.div>
            }
          />

          {/* Product Summary */}
          <Route
            path="/product-summary"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5 }}
              >
                <ProductSum />
              </motion.div>
            }
          />

          {/* History */}
          <Route
            path="/history"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5 }}
              >
                <History />
              </motion.div>
            }
          />

          {/* ✅ Manufacturer Page */}
          <Route
            path="/manufacturer"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5 }}
              >
                <Manufacturer />
              </motion.div>
            }
          />

          <Route
            path="/manufacturer-dashboard"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5 }}
              >
                <ManufacturerDashboard />
              </motion.div>
            }
          />

          {/* ✅ Category Page (Dynamic) */}
          <Route
            path="/category/:name"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5 }}
              >
                <CategoryPage />
              </motion.div>
            }
          />

        </Routes>
      </AnimatePresence>

      {/* Footer */}
      {!hideFooter && <Footer />}
    </div>
  );
};

export default App;