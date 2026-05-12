import React from "react";
import "./TermsModal.scss";

interface TermsModalProps {
  show: boolean;
  onClose: () => void;
  onAgree?: () => void;
  mode?: "login" | "signup";
}

const TermsModal: React.FC<TermsModalProps> = ({ show, onClose, onAgree, mode = "login" }) => {
  if (!show) return null;

  return (
    <div className="terms-overlay">
      <div className="terms-modal">
        <h2>📜 Terms & Conditions</h2>
        <p className="update-date">Effective Date: October 2025</p>

        <div className="terms-content">
          <h3>1. Acceptance of Terms</h3>
          <p>
            By registering, logging in, or using any part of the Platform, you acknowledge that you have read,
            understood, and agreed to these Terms. If you do not agree, please discontinue the use of our services
            immediately.
          </p>

          <h3>2. Platform Overview</h3>
          <p>
            Smart Circular Marketplace is an eco-friendly e-commerce platform designed to promote sustainable
            consumption through circular trade, enabling users and manufacturers to list, sell, and recycle used or
            surplus products. The platform integrates AI-driven tools for pricing, waste analysis, and environmental
            impact estimation.
          </p>

          <h3>3. User Eligibility</h3>
          <p>
            You must be at least 18 years old to create an account. By using the Platform, you confirm that all
            information provided during registration is accurate, current, and complete. Businesses or manufacturers
            must have valid registration details and company identifiers.
          </p>

          <h3>4. Account Responsibility</h3>
          <p>
            You are responsible for maintaining the confidentiality of your login credentials. Any actions performed
            using your account will be considered your responsibility. If you suspect unauthorized access, please notify
            our support team immediately. We reserve the right to suspend or terminate any account engaging in
            fraudulent, illegal, or harmful activities.
          </p>

          <h3>5. Listing and Transactions</h3>
          <p>
            All listings must be accurate and transparent regarding product condition, origin, and pricing. AI-based
            price predictions and resale value insights are informational only and not guaranteed. Users are solely
            responsible for the accuracy of their listings and for fulfilling all transactions made through the
            Platform.
          </p>

          <h3>6. Data Collection and Privacy</h3>
          <p>
            We collect basic user information such as names, contact details, and activity logs to enhance platform
            experience. Sensitive data (like payment information) is encrypted and handled according to applicable data
            protection laws. Your data will never be sold or shared with third parties for marketing purposes without
            consent.
          </p>

          <h3>7. Intellectual Property</h3>
          <p>
            All designs, logos, algorithms, text, and visual content on this site are the intellectual property of Smart
            Circular Marketplace. Users may not copy, reproduce, or modify any part of the Platform without written
            permission. Product images and descriptions uploaded by sellers remain their own intellectual property.
          </p>

          <h3>8. Prohibited Activities</h3>
          <p>
            You agree not to upload or sell counterfeit, stolen, or restricted goods; use the Platform to spread
            malware, spam, or misleading advertisements; violate intellectual property or privacy rights of others; or
            attempt to reverse-engineer, hack, or disrupt the system infrastructure. Violations may result in account
            suspension and legal action.
          </p>

          <h3>9. AI and Predictive Tools Disclaimer</h3>
          <p>
            Our AI-based sustainability and pricing features are predictive in nature and should not be treated as
            professional or financial advice. We make no guarantees about accuracy, valuation, or sustainability impact
            estimates.
          </p>

          <h3>10. Fees and Payments</h3>
          <p>
            Some premium features or analytics tools may require a subscription or service fee. All payments are
            processed securely through trusted third-party gateways. Refunds are only possible in cases of technical or
            service-related issues, reviewed on a case-by-case basis.
          </p>

          <h3>11. Environmental Responsibility</h3>
          <p>
            Smart Circular Marketplace encourages recycling and reuse of electronic goods, packaging, and materials.
            Manufacturers are urged to integrate sustainable production and take-back policies. By using this Platform,
            you agree to support environmentally responsible behavior wherever possible.
          </p>

          <h3>12. Termination of Access</h3>
          <p>
            We may suspend or permanently terminate your account if you breach these Terms, engage in unlawful or
            fraudulent activity, or when required by law. Upon termination, your access to all services, including stored
            data, will be revoked.
          </p>

          <h3>13. Limitation of Liability</h3>
          <p>
            Smart Circular Marketplace operates on an “as-is” and “as-available” basis. We do not guarantee
            uninterrupted or error-free operation. We are not liable for indirect damages, lost profits, or any harm
            caused by misuse of the Platform.
          </p>

          <h3>14. Amendments and Updates</h3>
          <p>
            We reserve the right to modify these Terms at any time. Changes will be communicated via our website or
            email. Continued use of the Platform after updates implies acceptance of the revised Terms.
          </p>

          <h3>15. Governing Law</h3>
          <p>
            These Terms are governed by and construed under the laws of India. Any disputes shall fall under the
            jurisdiction of Chennai, Tamil Nadu courts (or the applicable region of your registered address if
            specified).
          </p>

          <h3>16. Contact Information</h3>
          <p>
            For inquiries, complaints, or feedback, you may contact us at: <br />
            📧 <a href="mailto:support@ecocircle.com">support@ecocircle.com</a> <br />
            🌐 <a href="https://www.ecocircle.com" target="_blank" rel="noopener noreferrer">
              www.ecocircle.com
            </a>
          </p>
        </div>

        <div className="terms-actions">
          {mode === "signup" ? (
            <>
              <button className="decline-btn" onClick={onClose}>
                Decline
              </button>
              <button
                className="accept-btn"
                onClick={() => {
                  if (onAgree) onAgree();
                  onClose();
                }}
              >
                Agree
              </button>
            </>
          ) : (
            <button className="ok-btn" onClick={onClose}>
              OK
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TermsModal;
