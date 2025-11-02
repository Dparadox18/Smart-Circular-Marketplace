import React from "react";
import { useNavigate } from "react-router-dom";
import "./Main.scss";

const Main: React.FC = () => {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate("/landing"); // Navigate to LandingPage.tsx route
  };

  return (
    <div className="main-container">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Building a Smarter Circular Economy</h1>
          <p>
            Welcome to <strong>EcoCircle Marketplace</strong> — a next-generation
            platform connecting manufacturers, recyclers, and consumers for a sustainable future.
          </p>
          <button className="cta-btn" onClick={handleExploreClick}>
            Explore Marketplace
          </button>
        </div>
        <div className="hero-graphic">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3063/3063822.png"
            alt="Circular Economy"
          />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about">
        <div className="about-img">
          <img
            src="https://cdn-icons-png.flaticon.com/512/706/706164.png"
            alt="About us"
          />
        </div>
        <div className="about-content">
          <h2>About Us</h2>
          <p>
            EcoCircle Marketplace bridges the gap between waste producers and
            recyclers, promoting responsible production and reusability in
            industries. Our mission is to revolutionize sustainability with smart
            trade and transparent data sharing.
          </p>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="reviews">
        <h2>What People Say</h2>
        <div className="review-cards">
          <div className="review-card">
            <p>
              "Amazing initiative! Helped us connect with eco-friendly suppliers
              easily."
            </p>
            <h4>- GreenWorks Pvt. Ltd.</h4>
          </div>
          <div className="review-card">
            <p>
              "A great step toward reducing industrial waste — efficient and
              smart!"
            </p>
            <h4>- EcoMakers Inc.</h4>
          </div>
          <div className="review-card">
            <p>
              "Love how easy it is to trade recyclable materials securely."
            </p>
            <h4>- CircularTech Co.</h4>
          </div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section id="partners" className="partners">
        <h2>Our Partners</h2>
        <div className="partner-logos">
          <img src="/src/assets/partners/tata.png" alt="Tata" />
          <img src="/src/assets/partners/siemens.png" alt="Siemens" />
          <img src="/src/assets/partners/bosch.png" alt="Bosch" />
          <img src="/src/assets/partners/samsung.png" alt="Samsung" />
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
};

export default Main;
