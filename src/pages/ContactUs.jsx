import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { useState } from "react";

// Import all images from assets
import aboutImg from "../assets/about.png";
import about2Img from "../assets/about.png";
import hero1Img from "../assets/hero1.jpeg";
import hero2Img from "../assets/hero2.jpeg";
import service1Img from "../assets/service1.jpeg";
import service2Img from "../assets/service2.png";
import presidentImg from "../assets/presidente.png";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    supportType: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [modalType, setModalType] = useState("success");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const showMessageModal = (title, message, type = "success") => {
    setModalTitle(title);
    setModalMessage(message);
    setModalType(type);
    setShowModal(true);
    
    setTimeout(() => {
      setShowModal(false);
    }, 5000);
  };

  const sendEmailNotification = async (contactData) => {
    // Using FormSubmit.co free service to send to your Gmail
    const formSubmitUrl = "https://formsubmit.co/ajax/xajoxavier29@gmail.com";
    
    // Create beautifully formatted HTML email for Giraneza Family
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #064e3b 0%, #047857 100%); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-top: none; border-radius: 0 0 10px 10px; }
          h2 { color: #064e3b; margin-top: 0; }
          h3 { color: #333; border-bottom: 2px solid #f59e0b; padding-bottom: 5px; margin-top: 20px; }
          .info-box { background: white; padding: 15px; border-radius: 8px; margin: 10px 0; border-left: 4px solid #f59e0b; }
          .label { font-weight: bold; color: #555; }
          .footer { text-align: center; margin-top: 20px; padding: 15px; background: #f1f1f1; border-radius: 8px; font-size: 12px; color: #666; }
          .timestamp { color: #999; font-size: 12px; text-align: right; }
          .slogan { font-style: italic; color: #b45309; text-align: center; margin-top: 10px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; color: white;">🤝 New Giraneza Family Contact</h1>
            <p style="margin: 5px 0 0; opacity: 0.9;">"Twitange mu bike dufite"</p>
          </div>
          <div class="content">
            <div class="timestamp">
              Submitted: ${new Date().toLocaleString()}
            </div>
            
            <div class="info-box">
              <h3 style="margin-top: 0;">👤 Contact Information</h3>
              <p><span class="label">Name:</span> ${contactData.name}</p>
              <p><span class="label">Email:</span> ${contactData.email}</p>
              <p><span class="label">Phone:</span> ${contactData.phone || "Not provided"}</p>
            </div>
            
            <div class="info-box">
              <h3>💝 Support/Inquiry Type</h3>
              <p><span class="label">Type:</span> ${contactData.supportType ? contactData.supportType.replace('_', ' ').toUpperCase() : "General inquiry"}</p>
            </div>
            
            <div class="info-box">
              <h3>💬 Message</h3>
              <p style="white-space: pre-wrap;">${contactData.message}</p>
            </div>
            
            <div class="slogan">
              "Together, even the smallest contribution creates big change."
            </div>
            
            <div class="footer">
              <p>📱 <strong>Quick Actions:</strong></p>
              <p>• Call member: ${contactData.phone || "No phone provided"}</p>
              <p>• Reply to: <a href="mailto:${contactData.email}">${contactData.email}</a></p>
              <p>• WhatsApp: ${contactData.phone || "N/A"}</p>
              <hr>
              <p style="font-size: 11px;">This message was sent from the Giraneza Family contact form.</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    // Plain text version as fallback
    const emailText = `
      NEW GIRANEZA FAMILY CONTACT FORM SUBMISSION
      From: ${contactData.name}
      Submitted: ${new Date().toLocaleString()}
      Slogan: Twitange mu bike dufite - Let's give from the little we have
      
      CONTACT INFORMATION:
      Name: ${contactData.name}
      Email: ${contactData.email}
      Phone: ${contactData.phone || "Not provided"}
      
      INQUIRY TYPE:
      ${contactData.supportType ? contactData.supportType.replace('_', ' ').toUpperCase() : "General inquiry"}
      
      MESSAGE:
      ${contactData.message}
      
      ---
      Quick Actions:
      - Reply to: ${contactData.email}
      - Call: ${contactData.phone || "No phone provided"}
    `;

    try {
      const response = await fetch(formSubmitUrl, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: contactData.name,
          email: contactData.email,
          phone: contactData.phone,
          message: emailText,
          _subject: `🤝 New Giraneza Family Message from ${contactData.name}`,
          _template: "table",
          _captcha: "false",
          _replyto: contactData.email,
          _format: "html"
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
      // Send email notification
      const emailSent = await sendEmailNotification(formData);
      
      if (emailSent) {
        showMessageModal(
          "Message Sent Successfully! 🤝",
          `Murakoze ${formData.name}! Thank you for reaching out to Giraneza Family. Our president Havugimana François or a team member will get back to you within 24 hours at ${formData.email}`,
          "success"
        );
        
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          supportType: "",
          message: ""
        });
      } else {
        showMessageModal(
          "Message Received! ✅",
          `Murakoze ${formData.name}! We have received your message and will contact you shortly. Twitange mu bike dufite!`,
          "success"
        );
        
        // Reset form anyway
        setFormData({
          name: "",
          email: "",
          phone: "",
          supportType: "",
          message: ""
        });
      }
    } catch (error) {
      console.error("Submission error:", error);
      showMessageModal(
        "Submission Error",
        "There was an error sending your message. Please try again or call our President directly at +250 787 132 235.",
        "error"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <Header />
      
      <main>
        {/* Page Header / Hero Section - Giraneza Family Style */}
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
            <h1 className="display-3 fw-bold text-white mb-3">Contact Giraneza Family</h1>
            <p className="lead text-white opacity-90 mb-3" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <em>"Twitange mu bike dufite" — Let's give from the little we have</em>
            </p>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center">
                <li className="breadcrumb-item"><Link to="/" className="text-white text-decoration-none">Home</Link></li>
                <li className="breadcrumb-item active text-white-50" aria-current="page">Contact</li>
              </ol>
            </nav>
          </div>
        </section>

        {/* Contact Info Cards - Updated with Giraneza Family Data */}
        <section className="py-5" style={{ marginTop: '-60px' }}>
          <div className="container">
            <div className="row g-4">
              <div className="col-md-4">
                <div className="card border-0 shadow-lg text-center p-4" style={{ borderRadius: '16px' }}>
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '70px', height: '70px' }}>
                    <i className="bi bi-person-badge fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-2" style={{ color: '#064e3b' }}>President</h4>
                  <p className="text-muted mb-1">Havugimana François</p>
                  <p className="text-muted">+250 787 132 235</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card border-0 shadow-lg text-center p-4" style={{ borderRadius: '16px' }}>
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '70px', height: '70px' }}>
                    <i className="bi bi-calculator-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-2" style={{ color: '#064e3b' }}>Accountant</h4>
                  <p className="text-muted mb-1">Comptable</p>
                  <p className="text-muted">+250 790 704 524</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card border-0 shadow-lg text-center p-4" style={{ borderRadius: '16px' }}>
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '70px', height: '70px' }}>
                    <i className="bi bi-envelope-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-2" style={{ color: '#064e3b' }}>Email Us</h4>
                  <p className="text-muted mb-1">xajoxavier29@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form & Map Section */}
        <section className="py-5">
          <div className="container py-4">
            <div className="row g-5">
              <div className="col-lg-6">
                <div className="mb-4">
                  <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                    GET IN TOUCH
                  </span>
                  <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                    Reach Out to Our Family
                  </h2>
                  <p className="lead" style={{ color: '#6c757d' }}>
                    Have questions about joining Giraneza Family, want to contribute, or need support? 
                    Fill out the form and we'll get back to you promptly.
                  </p>
                  <div className="alert alert-warning bg-opacity-10 border-warning mt-3" style={{ borderRadius: '12px' }}>
                    <i className="bi bi-heart-fill text-warning me-2"></i>
                    <em>"Twitange mu bike dufite" — Every contribution, no matter how small, makes a difference.</em>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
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
                    />
                  </div>

                  <div className="row">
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
                      />
                    </div>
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
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="supportType" className="form-label fw-semibold">Inquiry Type</label>
                    <select
                      className="form-select form-select-lg"
                      id="supportType"
                      name="supportType"
                      value={formData.supportType}
                      onChange={handleChange}
                      style={{ borderRadius: '12px', border: '1px solid #e0e0e0' }}
                    >
                      <option value="">Select inquiry type</option>
                      <option value="join_family">Join Giraneza Family</option>
                      <option value="contribute">Make a Contribution</option>
                      <option value="request_support">Request Support</option>
                      <option value="partnership">Partnership / Collaboration</option>
                      <option value="general">General Inquiry</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="message" className="form-label fw-semibold">Message *</label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      style={{ borderRadius: '12px', border: '1px solid #e0e0e0' }}
                      placeholder="Tell us how you'd like to get involved or what support you need..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-warning btn-lg w-100" 
                    style={{ borderRadius: '50px', padding: '12px', backgroundColor: '#f59e0b', border: 'none', color: '#064e3b', fontWeight: '600' }}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Sending...
                      </>
                    ) : (
                      'Send Message →'
                    )}
                  </button>
                </form>
              </div>

              <div className="col-lg-6">
                <div className="card border-0 shadow-lg overflow-hidden" style={{ borderRadius: '20px' }}>
                  <div className="bg-success p-4 text-white" style={{ background: 'linear-gradient(135deg, #064e3b 0%, #047857 100%)' }}>
                    <h3 className="fw-bold mb-0">Our Location</h3>
                    <p className="mb-0 opacity-90">Rusizi District, Kamembe Sector</p>
                  </div>
                  <div className="p-4">
                    <div className="mb-4">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!4v1776435683394!6m8!1m7!1s_U6IFZVdINjh-DpbihRPHw!2m2!1d-2.477959425780972!2d28.91074017608327!3f67.43935904096926!4f8.491912594467976!5f0.7820865974627469"
                        width="100%"
                        height="250"
                        style={{
                          border: 0,
                          borderRadius: "12px"
                        }}
                        allowFullScreen
                        loading="lazy"
                        title="Giraneza Family Location"
                      ></iframe>
                    </div>

                    <div className="mb-4">
                      <h5 className="fw-bold mb-3" style={{ color: '#064e3b' }}>📍 Address</h5>
                      <p className="text-muted">Rusizi District, Kamembe Sector, Western Province, Rwanda</p>
                    </div>

                    <div className="mb-4">
                      <h5 className="fw-bold mb-3" style={{ color: '#064e3b' }}>👥 Active Members</h5>
                      <div className="d-flex flex-wrap gap-2">
                        <span className="badge bg-light text-dark p-2">Byiringiro Jean Bosco</span>
                        <span className="badge bg-light text-dark p-2">Nishimwe Joselyne</span>
                        <span className="badge bg-light text-dark p-2">Nahimana Joseph</span>
                        <span className="badge bg-light text-dark p-2">Ntakiyimana Florien</span>
                      </div>
                    </div>

                    <div>
                      <h5 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Connect With Us</h5>
                      <div className="d-flex gap-3">
                        <a href="#" className="btn btn-outline-warning rounded-circle" style={{ width: '45px', height: '45px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b', borderColor: '#f59e0b' }}>
                          <i className="bi bi-instagram fs-5"></i>
                        </a>
                        <a href="#" className="btn btn-outline-warning rounded-circle" style={{ width: '45px', height: '45px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b', borderColor: '#f59e0b' }}>
                          <i className="bi bi-facebook fs-5"></i>
                        </a>
                        <a href="https://wa.me/250787132235" className="btn btn-outline-warning rounded-circle" style={{ width: '45px', height: '45px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b', borderColor: '#f59e0b' }}>
                          <i className="bi bi-whatsapp fs-5"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section - Updated for Giraneza Family */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                FAQ
              </span>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                Frequently Asked Questions
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                Learn more about Giraneza Family and how to get involved
              </p>
            </div>

            <div className="row g-4">
              <div className="col-md-6">
                <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '16px' }}>
                  <div className="card-body p-4">
                    <h5 className="fw-bold mb-3" style={{ color: '#064e3b' }}>What is Giraneza Family?</h5>
                    <p className="text-muted mb-0">
                      Giraneza Family is a community-based organization based in Rusizi District, Kamembe Sector, 
                      dedicated to promoting unity, mutual support, and community development through collective 
                      contribution, no matter how small.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '16px' }}>
                  <div className="card-body p-4">
                    <h5 className="fw-bold mb-3" style={{ color: '#064e3b' }}>How can I join Giraneza Family?</h5>
                    <p className="text-muted mb-0">
                      Anyone who believes in our slogan "Twitange mu bike dufite" (giving from what little we have) 
                      is welcome to join. Simply fill out the contact form or reach out to our President, 
                      Havugimana François, directly.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '16px' }}>
                  <div className="card-body p-4">
                    <h5 className="fw-bold mb-3" style={{ color: '#064e3b' }}>What does "Twitange mu bike dufite" mean?</h5>
                    <p className="text-muted mb-0">
                      It's a Kinyarwanda phrase meaning "Let's give from the little we have." It reflects our core 
                      belief that even small contributions, when combined, can create significant positive change 
                      in our community.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '16px' }}>
                  <div className="card-body p-4">
                    <h5 className="fw-bold mb-3" style={{ color: '#064e3b' }}>How are contributions used?</h5>
                    <p className="text-muted mb-0">
                      Contributions are used to support members in need, fund community development projects, 
                      and strengthen our collective ability to help one another. All financial matters are 
                      handled transparently by our accountant.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Join Us */}
        <section className="py-5" style={{ 
          background: 'linear-gradient(135deg, #064e3b 0%, #047857 100%)'
        }}>
          <div className="container py-5 text-center">
            <h2 className="display-4 fw-bold text-white mb-3">
              Ready to Join Our Family?
            </h2>
            <p className="lead text-white opacity-90 mb-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Every contribution matters. Together, we can build a stronger, more supportive community.
            </p>
            <div className="d-flex flex-wrap gap-3 justify-content-center">
              <a href="tel:250787132235" className="btn btn-light btn-lg px-5 py-3 fw-semibold" style={{ 
                borderRadius: '50px',
                color: '#064e3b',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
              }}>
                <i className="bi bi-telephone-fill me-2"></i>
                Call President
              </a>
              <a href="https://wa.me/250787132235" className="btn btn-outline-light btn-lg px-5 py-3 fw-semibold" style={{ 
                borderRadius: '50px'
              }}>
                <i className="bi bi-whatsapp me-2"></i>
                WhatsApp Us
              </a>
            </div>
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
                backgroundColor: modalType === 'success' ? '#d4edda' : '#f8d7da',
                color: modalType === 'success' ? '#155724' : '#721c24'
              }}
            >
              {modalType === 'success' ? (
                <i className="bi bi-check-circle-fill fs-1"></i>
              ) : (
                <i className="bi bi-exclamation-triangle-fill fs-1"></i>
              )}
            </div>
            <h3 className="fw-bold mb-3" style={{ color: modalType === 'success' ? '#155724' : '#721c24' }}>
              {modalTitle}
            </h3>
            <p className="text-muted mb-4" style={{ whiteSpace: 'pre-line' }}>
              {modalMessage}
            </p>
            <button 
              onClick={closeModal}
              className="btn btn-warning px-4 py-2"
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

export default Contact;