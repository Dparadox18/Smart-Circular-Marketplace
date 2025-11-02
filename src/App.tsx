import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import LandingPage from "./pages/LandingPage";
import SellItem from "./pages/SellItem"; // ✅ Sell Item page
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

  // ✅ Routes where header/footer are hidden
  const hideHeaderRoutes = ["/login", "/signup", "/landing", "/sell"];
  const hideFooterRoutes = ["/login", "/signup", "/landing", "/sell"];

  const hideHeader = hideHeaderRoutes.includes(location.pathname);
  const hideFooter = hideFooterRoutes.includes(location.pathname);

  return (
    <div className="app">
      {/* ✅ Conditional Header */}
      {!hideHeader && <Header />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* 🏠 Home Page */}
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

          {/* 🔐 Login Page */}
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

          {/* 🆕 Signup Page */}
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

          {/* 🚀 Landing Page */}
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

          {/* 💻 Sell Item Page */}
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
        </Routes>
      </AnimatePresence>

      {/* ✅ Conditional Footer */}
      {!hideFooter && <Footer />}
    </div>
  );
};

export default App;
