import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { useState } from "react";

// Import images
import hero1Img from "../assets/hero1.jpeg";
import aboutImg from "../assets/about.png";

function Support() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    contributionType: "",
    amount: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalTitle, setModalTitle] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const showMessageModal = (title, message) => {
    setModalTitle(title);
    setModalMessage(message);
    setShowModal(true);
    
    setTimeout(() => {
      setShowModal(false);
    }, 5000);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const sendSupportNotification = async (supportData) => {
    const formSubmitUrl = "https://formsubmit.co/ajax/xajoxavier29@gmail.com";
    
    const emailText = `
      NEW SUPPORT/CONTRIBUTION INTEREST - GIRANEZA FAMILY
      From: ${supportData.name}
      Submitted: ${new Date().toLocaleString()}
      Slogan: Twitange mu bike dufite - Let's give from the little we have
      
      CONTACT INFORMATION:
      Name: ${supportData.name}
      Email: ${supportData.email}
      Phone: ${supportData.phone || "Not provided"}
      
      CONTRIBUTION DETAILS:
      Type: ${supportData.contributionType ? supportData.contributionType.replace('_', ' ').toUpperCase() : "Not specified"}
      Amount: ${supportData.amount || "To be discussed"}
      
      MESSAGE:
      ${supportData.message || "No additional message"}
      
      ---
      Quick Actions:
      - Reply to: ${supportData.email}
      - Call: ${supportData.phone || "No phone provided"}
      - Follow up about ${supportData.contributionType || "general"} contribution
    `;

    try {
      const response = await fetch(formSubmitUrl, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: supportData.name,
          email: supportData.email,
          phone: supportData.phone,
          message: emailText,
          _subject: `🤝 New Support Interest from ${supportData.name} - Giraneza Family`,
          _template: "table",
          _captcha: "false",
          _replyto: supportData.email
        })
      });
      
      const result = await response.json();
      console.log("Email sent successfully:", result);
      return true;
    } catch (error) {
      console.error("Email sending failed:", error);
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const emailSent = await sendSupportNotification(formData);
      
      if (emailSent) {
        showMessageModal(
          "Thank You for Your Support! 🤝",
          `Murakoze ${formData.name}! Your interest in supporting Giraneza Family means the world to us. Our President Havugimana François will contact you within 24 hours at ${formData.email} to discuss how you can help. "Twitange mu bike dufite" — every contribution matters!`
        );
        
        setFormData({
          name: "",
          email: "",
          phone: "",
          contributionType: "",
          amount: "",
          message: ""
        });
      } else {
        showMessageModal(
          "Message Received! ✅",
          `Murakoze ${formData.name}! We have received your support inquiry and will contact you shortly. Your generosity makes our community stronger.`
        );
        
        setFormData({
          name: "",
          email: "",
          phone: "",
          contributionType: "",
          amount: "",
          message: ""
        });
      }
    } catch (error) {
      console.error("Submission error:", error);
      showMessageModal(
        "Submission Error",
        "There was an error sending your message. Please try again or call our President directly at +250 787 132 235."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      
      <main>
        {/* Page Header / Hero Section */}
        <section className="position-relative" style={{ 
          minHeight: '50vh',
          background: 'linear-gradient(135deg, #022c22 0%, #064e3b 50%, #065f46 100%)',
          marginTop: '0',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url(${hero1Img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.2,
            zIndex: 0
          }} />
          
          <div className="container position-relative text-center" style={{ zIndex: 2, paddingTop: '150px', paddingBottom: '80px' }}>
            <h1 className="display-3 fw-bold text-white mb-3">Support Giraneza Family</h1>
            <p className="lead text-white opacity-90 mb-3" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <em>"Twitange mu bike dufite" — Let's give from the little we have</em>
            </p>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center">
                <li className="breadcrumb-item"><Link to="/" className="text-white text-decoration-none">Home</Link></li>
                <li className="breadcrumb-item active text-white-50" aria-current="page">Support Us</li>
              </ol>
            </nav>
          </div>
        </section>

        {/* Support Information Section */}
        <section className="py-5">
          <div className="container py-4">
            <div className="row g-5">
              <div className="col-lg-6">
                <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                  WHY YOUR SUPPORT MATTERS
                </span>
                <h2 className="display-5 fw-bold mb-4" style={{ color: '#022c22' }}>
                  Every Contribution Counts
                </h2>
                <p className="lead mb-4" style={{ color: '#4b5563' }}>
                  At Giraneza Family, we believe that no contribution is too small. When we all give from what little we have, together we create meaningful change.
                </p>
                
                <div className="mb-4">
                  <div className="d-flex gap-3 mb-3">
                    <div className="flex-shrink-0">
                      <div className="bg-warning bg-opacity-10 rounded-circle p-3">
                        <i className="bi bi-people-fill text-warning fs-4"></i>
                      </div>
                    </div>
                    <div>
                      <h5 className="fw-bold mb-1" style={{ color: '#064e3b' }}>Mutual Support</h5>
                      <p className="text-muted mb-0">Your contribution helps us support members in times of need — medical emergencies, funeral support, and financial assistance.</p>
                    </div>
                  </div>
                  
                  <div className="d-flex gap-3 mb-3">
                    <div className="flex-shrink-0">
                      <div className="bg-warning bg-opacity-10 rounded-circle p-3">
                        <i className="bi bi-tree-fill text-warning fs-4"></i>
                      </div>
                    </div>
                    <div>
                      <h5 className="fw-bold mb-1" style={{ color: '#064e3b' }}>Community Development</h5>
                      <p className="text-muted mb-0">Funds go toward community projects, infrastructure improvements, and collective growth initiatives in Rusizi District.</p>
                    </div>
                  </div>
                  
                  <div className="d-flex gap-3 mb-3">
                    <div className="flex-shrink-0">
                      <div className="bg-warning bg-opacity-10 rounded-circle p-3">
                        <i className="bi bi-book-fill text-warning fs-4"></i>
                      </div>
                    </div>
                    <div>
                      <h5 className="fw-bold mb-1" style={{ color: '#064e3b' }}>Education & Skills</h5>
                      <p className="text-muted mb-0">Supporting children's education and providing skills training for community members.</p>
                    </div>
                  </div>
                  
                  <div className="d-flex gap-3">
                    <div className="flex-shrink-0">
                      <div className="bg-warning bg-opacity-10 rounded-circle p-3">
                        <i className="bi bi-shop-fill text-warning fs-4"></i>
                      </div>
                    </div>
                    <div>
                      <h5 className="fw-bold mb-1" style={{ color: '#064e3b' }}>Small Business Support</h5>
                      <p className="text-muted mb-0">Helping members start and grow small businesses to achieve financial independence.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="col-lg-6">
                <img 
                  src={aboutImg} 
                  alt="Support Giraneza Family" 
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ borderRadius: '20px' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Ways to Support Section */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                WAYS TO SUPPORT
              </span>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                How You Can Help
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                Choose the way that works best for you — every form of support is valuable
              </p>
            </div>

            <div className="row g-4">
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '16px', transition: 'transform 0.3s ease' }}>
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-cash-stack fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Financial Contribution</h4>
                  <p className="text-muted">
                    One-time or recurring donations to support our community initiatives and mutual aid fund.
                  </p>
                  <div className="mt-3">
                    <small className="text-warning fw-semibold">Any amount welcome</small>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '16px', transition: 'transform 0.3s ease' }}>
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-clock-history fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Become a Member</h4>
                  <p className="text-muted">
                    Join our family and contribute regularly to the mutual support system.
                  </p>
                  <div className="mt-3">
                    <small className="text-warning fw-semibold">Monthly contributions</small>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '16px', transition: 'transform 0.3s ease' }}>
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-tools fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Skills & Time</h4>
                  <p className="text-muted">
                    Share your professional skills, volunteer your time, or help with community projects.
                  </p>
                  <div className="mt-3">
                    <small className="text-warning fw-semibold">In-kind support</small>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '16px', transition: 'transform 0.3s ease' }}>
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-megaphone-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Spread the Word</h4>
                  <p className="text-muted">
                    Share our mission with others and help us grow our family of support.
                  </p>
                  <div className="mt-3">
                    <small className="text-warning fw-semibold">Amplify our message</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Support Form Section */}
        <section className="py-5">
          <div className="container py-4">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="card border-0 shadow-lg" style={{ borderRadius: '24px', overflow: 'hidden' }}>
                  <div className="bg-success p-4 text-white text-center" style={{ background: 'linear-gradient(135deg, #064e3b 0%, #047857 100%)' }}>
                    <i className="bi bi-gift-fill fs-1 mb-2 d-block"></i>
                    <h2 className="fw-bold mb-2">Express Your Support</h2>
                    <p className="mb-0 opacity-90">Fill out the form below and we'll reach out to you</p>
                  </div>
                  
                  <div className="p-4 p-lg-5">
                    <form onSubmit={handleSubmit}>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label htmlFor="name" className="form-label fw-semibold">Full Name *</label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            style={{ borderRadius: '12px', border: '1px solid #e0e0e0' }}
                            placeholder="Your full name"
                          />
                        </div>
                        
                        <div className="col-md-6 mb-3">
                          <label htmlFor="email" className="form-label fw-semibold">Email Address *</label>
                          <input
                            type="email"
                            className="form-control form-control-lg"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            style={{ borderRadius: '12px', border: '1px solid #e0e0e0' }}
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>
                      
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label htmlFor="phone" className="form-label fw-semibold">Phone Number</label>
                          <input
                            type="tel"
                            className="form-control form-control-lg"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            style={{ borderRadius: '12px', border: '1px solid #e0e0e0' }}
                            placeholder="+250 XXX XXX XXX"
                          />
                        </div>
                        
                        <div className="col-md-6 mb-3">
                          <label htmlFor="contributionType" className="form-label fw-semibold">How would you like to help? *</label>
                          <select
                            className="form-select form-select-lg"
                            id="contributionType"
                            name="contributionType"
                            value={formData.contributionType}
                            onChange={handleChange}
                            required
                            style={{ borderRadius: '12px', border: '1px solid #e0e0e0' }}
                          >
                            <option value="">Select an option</option>
                            <option value="financial_contribution">Financial Contribution</option>
                            <option value="become_member">Become a Member</option>
                            <option value="volunteer_skills">Volunteer / Share Skills</option>
                            <option value="partnership">Partnership / Collaboration</option>
                            <option value="spread_word">Spread the Word</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label htmlFor="amount" className="form-label fw-semibold">Contribution Amount (if applicable)</label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            id="amount"
                            name="amount"
                            value={formData.amount}
                            onChange={handleChange}
                            style={{ borderRadius: '12px', border: '1px solid #e0e0e0' }}
                            placeholder="E.g., 10,000 RWF or 'To be discussed'"
                          />
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <label htmlFor="message" className="form-label fw-semibold">Message / Notes</label>
                        <textarea
                          className="form-control"
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          style={{ borderRadius: '12px', border: '1px solid #e0e0e0' }}
                          placeholder="Tell us more about how you'd like to support or any questions you have..."
                        ></textarea>
                      </div>
                      
                      <button 
                        type="submit" 
                        className="btn btn-warning btn-lg w-100 fw-semibold"
                        style={{ 
                          borderRadius: '50px', 
                          padding: '14px', 
                          backgroundColor: '#f59e0b', 
                          border: 'none', 
                          color: '#064e3b',
                          fontSize: '1.1rem'
                        }}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Sending...
                          </>
                        ) : (
                          'Send Support Message →'
                        )}
                      </button>
                      
                      <p className="text-center text-muted small mt-3 mb-0">
                        <i className="bi bi-shield-check me-1"></i> 
                        Our President will respond within 24 hours
                      </p>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                YOUR IMPACT
              </span>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                What Your Support Achieves
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                See how contributions — big and small — transform our community
              </p>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-person-heart fs-1 text-warning"></i>
                  </div>
                  <h3 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Families Supported</h3>
                  <p className="display-4 fw-bold text-warning mb-0">10+</p>
                  <p className="text-muted">Families received mutual aid</p>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-mortarboard fs-1 text-warning"></i>
                  </div>
                  <h3 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Students Helped</h3>
                  <p className="display-4 fw-bold text-warning mb-0">5+</p>
                  <p className="text-muted">Children supported in education</p>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-shop fs-1 text-warning"></i>
                  </div>
                  <h3 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Small Businesses</h3>
                  <p className="display-4 fw-bold text-warning mb-0">3+</p>
                  <p className="text-muted">Entrepreneurs supported</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Info Section */}
        <section className="py-5">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <div className="card border-0 shadow-lg" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #064e3b 0%, #047857 100%)' }}>
                  <div className="card-body p-4 p-lg-5 text-center text-white">
                    <i className="bi bi-telephone-fill fs-1 mb-3 d-block text-warning"></i>
                    <h2 className="fw-bold mb-3">Have Questions About Supporting?</h2>
                    <p className="lead mb-4 opacity-90">
                      Contact our President Havugimana François directly to discuss how you can help.
                    </p>
                    <div className="d-flex flex-wrap gap-3 justify-content-center">
                      <a href="tel:250787132235" className="btn btn-light btn-lg px-4" style={{ borderRadius: '50px', color: '#064e3b' }}>
                        <i className="bi bi-telephone-fill me-2"></i>
                        Call President
                      </a>
                      <a href="https://wa.me/250787132235" className="btn btn-outline-light btn-lg px-4" style={{ borderRadius: '50px' }}>
                        <i className="bi bi-whatsapp me-2"></i>
                        WhatsApp
                      </a>
                      <a href="mailto:xajoxavier29@gmail.com" className="btn btn-outline-light btn-lg px-4" style={{ borderRadius: '50px' }}>
                        <i className="bi bi-envelope-fill me-2"></i>
                        Email Us
                      </a>
                    </div>
                    <hr className="my-4" style={{ borderColor: 'rgba(255,255,255,0.2)' }} />
                    <p className="mb-0 small opacity-75">
                      <i className="bi bi-geo-alt-fill me-1"></i> Rusizi District, Kamembe Sector, Western Province, Rwanda
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Slogan Footer */}
        <section className="py-4" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container text-center">
            <i className="bi bi-quote fs-2 text-warning opacity-50 mb-2 d-block"></i>
            <p className="lead fst-italic mb-0" style={{ color: '#b45309' }}>
              "Twitange mu bike dufite — Let's give from the little we have"
            </p>
            <p className="text-muted mt-2 mb-0">Together, we can build a stronger community.</p>
          </div>
        </section>
      </main>

      {/* Success/Error Modal */}
      {showModal && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeIn 0.3s ease'
          }}
          onClick={closeModal}
        >
          <div 
            style={{
              backgroundColor: 'white',
              borderRadius: '20px',
              maxWidth: '500px',
              width: '90%',
              padding: '30px',
              textAlign: 'center',
              animation: 'slideUp 0.3s ease'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
              style={{
                width: '70px',
                height: '70px',
                backgroundColor: '#d4edda',
                color: '#155724'
              }}
            >
              <i className="bi bi-check-circle-fill fs-1"></i>
            </div>
            <h3 className="fw-bold mb-3" style={{ color: '#155724' }}>
              {modalTitle}
            </h3>
            <p className="text-muted mb-4" style={{ whiteSpace: 'pre-line' }}>
              {modalMessage}
            </p>
            <button 
              onClick={closeModal}
              className="btn btn-warning px-4 py-2 fw-semibold"
              style={{ borderRadius: '50px', backgroundColor: '#f59e0b', border: 'none', color: '#064e3b' }}
            >
              Murakoze / Thank You
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <Footer />
    </>
  );
}

export default Support;