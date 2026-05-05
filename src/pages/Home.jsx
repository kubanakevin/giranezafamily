import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

// Import all images from assets
import aboutImg from "../assets/about.png";
import about2Img from "../assets/about.png";
import hero1Img from "../assets/hero1.jpeg";
import hero2Img from "../assets/hero2.jpeg";
import service1Img from "../assets/service1.jpeg";
import service2Img from "../assets/service2.png";
import securityImg from "../assets/security.png";
import presidentImg from "../assets/presidente.png";


function Home() {
  return (
    <>
      <Header />
      
      <main>
        {/* Hero Section - Giraneza Family Style */}
        <section className="hero-section position-relative" style={{ 
          minHeight: '90vh',
          background: 'linear-gradient(135deg, #022c22 0%, #064e3b 50%, #065f46 100%)',
          marginTop: '0',
          overflow: 'hidden'
        }}>
          {/* Background image overlay */}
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
          
          <div className="container position-relative" style={{ zIndex: 2, paddingTop: '120px', paddingBottom: '80px' }}>
            <div className="row align-items-center">
              <div className="col-lg-7 mb-5 mb-lg-0">
                <span className="badge bg-warning bg-opacity-15 text-warning px-3 py-2 mb-4 rounded-pill" style={{ 
                  fontSize: '0.85rem', 
                  letterSpacing: '1px',
                  background: 'rgba(245, 158, 11, 0.15)',
                  color: '#fbbf24'
                }}>
                  TWITANGE MU BIKE DUFITE — GIVING FROM THE LITTLE WE HAVE
                </span>
                <h1 className="display-3 fw-bold mb-4" style={{ color: '#fff', lineHeight: '1.2' }}>
                  Unity,{' '}
                  <span style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
                    Support & Growth
                  </span>
                  <br />
                  Through Solidarity
                </h1>
                <p className="lead mb-4" style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.2rem' }}>
                  Giraneza Family is a community-based organization promoting mutual support, unity, and 
                  community development by encouraging members to contribute and help one another using 
                  the little resources they have.
                </p>
                <div className="d-flex flex-wrap gap-3">
                  <Link to="/support" className="btn btn-warning px-4 py-3 fw-semibold" style={{ 
                    borderRadius: '50px',
                    fontSize: '1rem',
                    boxShadow: '0 10px 25px rgba(245, 158, 11, 0.3)',
                    transition: 'all 0.3s ease',
                    backgroundColor: '#f59e0b',
                    border: 'none',
                    color: '#064e3b'
                  }}>
                    Join Our Family →
                  </Link>
                  <Link to="/contact" className="btn btn-outline-light px-4 py-3 fw-semibold" style={{ 
                    borderRadius: '50px',
                    fontSize: '1rem'
                  }}>
                    Contact Us
                  </Link>
                </div>
              </div>
              <div className="col-lg-5">
                <img 
                  src={hero2Img} 
                  alt="Giraneza Family Team" 
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ 
                    borderRadius: '20px',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-5">
            <div className="row g-4">
              <div className="col-md-6">
                <div className="card h-100 border-0 shadow-sm p-4" style={{ borderRadius: '20px' }}>
                  <div className="text-center mb-3">
                    <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '70px', height: '70px' }}>
                      <i className="bi bi-eye-fill fs-1 text-warning"></i>
                    </div>
                  </div>
                  <h3 className="fw-bold text-center mb-3" style={{ color: '#064e3b' }}>Our Vision</h3>
                  <p className="text-center" style={{ color: '#4b5563', lineHeight: '1.8' }}>
                    To become a strong and inspiring family-based organization that empowers its members 
                    and positively impacts the community through solidarity, generosity, and shared growth.
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card h-100 border-0 shadow-sm p-4" style={{ borderRadius: '20px' }}>
                  <div className="text-center mb-3">
                    <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '70px', height: '70px' }}>
                      <i className="bi bi-bullseye fs-1 text-warning"></i>
                    </div>
                  </div>
                  <h3 className="fw-bold text-center mb-3" style={{ color: '#064e3b' }}>Our Mission</h3>
                  <p className="text-center" style={{ color: '#4b5563', lineHeight: '1.8' }}>
                    To promote unity, mutual support, and community development by encouraging members to 
                    contribute and help one another using the little resources they have.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section - Giraneza Family */}
        <section className="py-5">
          <div className="container py-4">
            <div className="row align-items-center">
              <div className="col-lg-6 mb-4 mb-lg-0">
                <img 
                  src={aboutImg} 
                  alt="About Giraneza Family" 
                  className="img-fluid rounded-4 shadow"
                  style={{ borderRadius: '20px' }}
                />
              </div>
              <div className="col-lg-6">
                <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                  ABOUT GIRANEZA FAMILY
                </span>
                <h2 className="display-5 fw-bold mb-4" style={{ color: '#022c22' }}>
                  Building Community Through Giving
                </h2>
                <p className="lead mb-3" style={{ color: '#4b5563' }}>
                  <em>"Twitange mu bike dufite" — Let's give from the little we have</em>
                </p>
                <p style={{ color: '#6c757d', lineHeight: '1.8' }}>
                  Giraneza Family is a community-based organization based in Rusizi District, Kamembe Sector, 
                  Western Province, Rwanda. We believe that even the smallest contribution can make a 
                  significant difference when we come together as a family.
                </p>
                <p style={{ color: '#6c757d', lineHeight: '1.8' }}>
                  Our members are committed to supporting each other, sharing resources, and working together 
                  towards a better future for everyone in our community.
                </p>
                <div className="row mt-4">
                  <div className="col-sm-6 mb-3">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-heart-fill text-warning"></i>
                      <span>Mutual Support</span>
                    </div>
                  </div>
                  <div className="col-sm-6 mb-3">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-people-fill text-warning"></i>
                      <span>Community Unity</span>
                    </div>
                  </div>
                  <div className="col-sm-6 mb-3">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-gift-fill text-warning"></i>
                      <span>Generosity</span>
                    </div>
                  </div>
                  <div className="col-sm-6 mb-3">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-graph-up text-warning"></i>
                      <span>Shared Growth</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values / Services Section */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-5">
            <div className="text-center mb-5">
              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                OUR FOCUS
              </span>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                How We Support Our Community
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                Through collective effort and shared resources, we make a difference
              </p>
            </div>

            <div className="row g-4">
              {/* Value 1 - Mutual Support */}
              <div className="col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '16px', transition: 'transform 0.3s ease' }}>
                  <div className="mb-3">
                    <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px' }}>
                      <i className="bi bi-hand-thumbs-up-fill fs-1 text-warning"></i>
                    </div>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Mutual Support</h4>
                  <p style={{ color: '#6c757d', lineHeight: '1.7' }}>
                    Members contribute what they can to help fellow members in times of need, creating a 
                    safety net of care and assistance.
                  </p>
                </div>
              </div>

              {/* Value 2 - Unity */}
              <div className="col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '16px', transition: 'transform 0.3s ease' }}>
                  <div className="mb-3">
                    <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px' }}>
                      <i className="bi bi-people-fill fs-1 text-warning"></i>
                    </div>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Community Unity</h4>
                  <p style={{ color: '#6c757d', lineHeight: '1.7' }}>
                    We bring people together, strengthening bonds and creating a sense of belonging 
                    that transcends individual differences.
                  </p>
                </div>
              </div>

              {/* Value 3 - Shared Growth */}
              <div className="col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '16px', transition: 'transform 0.3s ease' }}>
                  <div className="mb-3">
                    <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px' }}>
                      <i className="bi bi-graph-up fs-1 text-warning"></i>
                    </div>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Shared Growth</h4>
                  <p style={{ color: '#6c757d', lineHeight: '1.7' }}>
                    Together we grow. Every contribution, no matter how small, helps the entire 
                    family move forward.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* President / Leadership Section - Updated */}
        <section className="py-5">
          <div className="container py-4">
            <div className="row align-items-center">
              <div className="col-lg-5 mb-4 mb-lg-0">
                <img 
                  src={presidentImg} 
                  alt="President - Giraneza Family" 
                  className="img-fluid rounded-4 shadow"
                  style={{ borderRadius: '20px' }}
                />
              </div>
              <div className="col-lg-7">
                <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                  LEADERSHIP
                </span>
                <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                  Message from Our President
                </h2>
                <p className="lead mb-3 fst-italic" style={{ color: '#b45309' }}>
                  "Together, even the smallest contribution creates big change."
                </p>
                <p style={{ color: '#4b5563', lineHeight: '1.8' }}>
                  At Giraneza Family, we believe that no contribution is too small when it comes from 
                  the heart. Our slogan, <strong>"Twitange mu bike dufite"</strong>, reminds us that 
                  giving from what little we have is a powerful act of solidarity and love.
                </p>
                <p style={{ color: '#6c757d', lineHeight: '1.8' }}>
                  As we grow together, we invite you to join us in building a stronger, more supportive 
                  community. Whether through your time, resources, or simply your presence — you are 
                  welcome in our family.
                </p>
                <hr className="my-4" style={{ width: '50px', borderColor: '#f59e0b', borderWidth: '2px' }} />
                <div>
                  <h5 className="fw-bold mb-0" style={{ color: '#064e3b' }}>Havugimana François</h5>
                  <p className="text-warning fw-semibold">President, Giraneza Family</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Members Section */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="text-center mb-5">
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                Our Active Members
              </h2>
              <p className="lead" style={{ color: '#6c757d' }}>
                Dedicated individuals committed to community growth
              </p>
            </div>
            <div className="row g-4 justify-content-center">
              <div className="col-md-6 col-lg-3">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-person-badge fs-1 text-warning"></i>
                  </div>
                  <h5 className="fw-bold mb-1">Byiringiro Jean Bosco</h5>
                  <p className="text-muted small">Active Member</p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-person fs-1 text-warning"></i>
                  </div>
                  <h5 className="fw-bold mb-1">Nishimwe Joselyne</h5>
                  <p className="text-muted small">Active Member</p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-person-bounding-box fs-1 text-warning"></i>
                  </div>
                  <h5 className="fw-bold mb-1">Nahimana Joseph</h5>
                  <p className="text-muted small">Active Member</p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-person-check fs-1 text-warning"></i>
                  </div>
                  <h5 className="fw-bold mb-1">Ntakiyimana Florien</h5>
                  <p className="text-muted small">Active Member</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Giraneza Family Section */}
        <section className="py-5">
          <div className="container py-4">
            <div className="text-center mb-5">
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                Why Join Giraneza Family?
              </h2>
              <p className="lead" style={{ color: '#6c757d' }}>
                    Be part of a community that cares and grows together
              </p>
            </div>
            <div className="row g-4">
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-shield-heart fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Support When Needed</h4>
                  <p style={{ color: '#6c757d' }}>
                    Access to mutual support from members who genuinely care about your well-being.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-people-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Strong Community Bonds</h4>
                  <p style={{ color: '#6c757d' }}>
                    Build lasting relationships with like-minded individuals committed to helping each other.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-tree-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Local Impact</h4>
                  <p style={{ color: '#6c757d' }}>
                    Make a real difference in Rusizi District and the Western Province community.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Join Us */}
        <section className="py-5" style={{ 
          background: 'linear-gradient(135deg, #064e3b 0%, #047857 100%)',
          marginBottom: 0
        }}>
          <div className="container py-5 text-center">
            <div className="mb-3">
              <span className="badge bg-warning text-dark px-3 py-2 rounded-pill" style={{ fontSize: '0.9rem' }}>
                Twitange mu bike dufite
              </span>
            </div>
            <h2 className="display-4 fw-bold text-white mb-3">
              Ready to Join Our Family?
            </h2>
            <p className="lead text-white opacity-90 mb-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Every contribution matters. Together, we can build a stronger, more supportive community.
            </p>
            <div className="d-flex flex-wrap gap-3 justify-content-center">
              <Link to="/contact" className="btn btn-warning btn-lg px-5 py-3 fw-semibold" style={{ 
                borderRadius: '50px',
                color: '#064e3b',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
              }}>
                Contact Our President →
              </Link>
              <Link to="/support" className="btn btn-outline-light btn-lg px-5 py-3 fw-semibold" style={{ 
                borderRadius: '50px'
              }}>
                Learn How to Support
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;