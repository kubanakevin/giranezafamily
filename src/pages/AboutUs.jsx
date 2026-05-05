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
import presidentImg from "../assets/presidente.png";

function About() {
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
            <h1 className="display-3 fw-bold text-white mb-3">About Giraneza Family</h1>
            <p className="lead text-white opacity-90 mb-3" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <em>"Twitange mu bike dufite" — Let's give from the little we have</em>
            </p>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center">
                <li className="breadcrumb-item"><Link to="/" className="text-white text-decoration-none">Home</Link></li>
                <li className="breadcrumb-item active text-white-50" aria-current="page">About</li>
              </ol>
            </nav>
          </div>
        </section>

        {/* Company Overview Section - Updated for Giraneza Family */}
        <section className="py-5">
          <div className="container py-5">
            <div className="row align-items-center">
              <div className="col-lg-6 mb-4 mb-lg-0">
                <img 
                  src={aboutImg} 
                  alt="Giraneza Family Community" 
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ borderRadius: '20px' }}
                />
              </div>
              <div className="col-lg-6">
                <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                  WHO WE ARE
                </span>
                <h2 className="display-5 fw-bold mb-4" style={{ color: '#022c22' }}>
                  A Community Built on Giving
                </h2>
                <p className="lead mb-3" style={{ color: '#4b5563' }}>
                  Giraneza Family is a community-based organization based in Rusizi District, Kamembe Sector, 
                  Western Province, Rwanda, dedicated to promoting unity, mutual support, and community development.
                </p>
                <p style={{ color: '#6c757d' }}>
                  Our name, "Giraneza," reflects our commitment to doing good and bringing positive change. 
                  Founded with the belief that even the smallest contribution can make a significant difference, 
                  we have grown into a family of dedicated members who support each other and work together 
                  for the betterment of our community.
                </p>
                <div className="mt-4">
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <div className="d-flex align-items-center gap-3">
                        <div className="bg-warning bg-opacity-10 rounded-circle p-3">
                          <i className="bi bi-people-fill text-warning fs-4"></i>
                        </div>
                        <div>
                          <h4 className="fw-bold mb-0" style={{ color: '#064e3b' }}>5+</h4>
                          <p className="text-muted mb-0">Active Members</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="d-flex align-items-center gap-3">
                        <div className="bg-warning bg-opacity-10 rounded-circle p-3">
                          <i className="bi bi-geo-alt-fill text-warning fs-4"></i>
                        </div>
                        <div>
                          <h4 className="fw-bold mb-0" style={{ color: '#064e3b' }}>Rusizi</h4>
                          <p className="text-muted mb-0">Kamembe Sector</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section - Updated */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="row g-4">
              <div className="col-md-6">
                <div className="card h-100 border-0 shadow-sm p-4" style={{ borderRadius: '20px' }}>
                  <div className="text-center mb-4">
                    <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                      <i className="bi bi-bullseye fs-1 text-warning"></i>
                    </div>
                    <h3 className="fw-bold" style={{ color: '#064e3b' }}>Our Mission</h3>
                  </div>
                  <p className="lead text-center mb-0" style={{ color: '#4b5563' }}>
                    To promote unity, mutual support, and community development by encouraging members to 
                    contribute and help one another using the little resources they have.
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card h-100 border-0 shadow-sm p-4" style={{ borderRadius: '20px' }}>
                  <div className="text-center mb-4">
                    <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                      <i className="bi bi-eye fs-1 text-warning"></i>
                    </div>
                    <h3 className="fw-bold" style={{ color: '#064e3b' }}>Our Vision</h3>
                  </div>
                  <p className="lead text-center mb-0" style={{ color: '#4b5563' }}>
                    To become a strong and inspiring family-based organization that empowers its members 
                    and positively impacts the community through solidarity, generosity, and shared growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Slogan Highlight Section */}
        <section className="py-4">
          <div className="container">
            <div className="bg-gradient p-5 rounded-4 text-center" style={{
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(6, 78, 59, 0.08) 100%)',
              border: '1px solid rgba(245, 158, 11, 0.2)'
            }}>
              <i className="bi bi-quote fs-1 text-warning mb-3 d-block"></i>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#064e3b' }}>
                Twitange mu bike dufite
              </h2>
              <p className="lead mb-0" style={{ color: '#b45309' }}>
                "Let's give from the little we have"
              </p>
              <hr className="my-4" style={{ width: '80px', margin: '20px auto', borderColor: '#f59e0b' }} />
              <p style={{ color: '#4b5563', maxWidth: '700px', margin: '0 auto' }}>
                This Kinyarwanda saying is the heart of everything we do. It reminds us that no contribution 
                is too small, and when we come together with what we have, we can create meaningful change.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values Section - Updated for Giraneza Family */}
        <section className="py-5">
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                OUR CORE VALUES
              </span>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                What We Stand For
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                The principles that guide our family and our actions
              </p>
            </div>

            <div className="row g-4">
              <div className="col-md-6 col-lg-3">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-heart-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Solidarity</h4>
                  <p style={{ color: '#6c757d' }}>
                    Standing together and supporting one another in times of need.
                  </p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-people-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Unity</h4>
                  <p style={{ color: '#6c757d' }}>
                    Coming together as one family despite our differences.
                  </p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-gift-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Generosity</h4>
                  <p style={{ color: '#6c757d' }}>
                    Giving freely from what we have, no matter how small.
                  </p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-graph-up fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Shared Growth</h4>
                  <p style={{ color: '#6c757d' }}>
                    Growing together and building a better future for all.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* President / Leadership Section - Updated */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="row align-items-center">
              <div className="col-lg-5 mb-4 mb-lg-0">
                <img 
                  src={presidentImg} 
                  alt="President - Giraneza Family" 
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ borderRadius: '20px' }}
                />
              </div>
              <div className="col-lg-7">
                <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                  LEADERSHIP
                </span>
                <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                  Meet Our President
                </h2>
                <p className="lead mb-3 fst-italic" style={{ color: '#b45309' }}>
                  "Together, even the smallest contribution creates big change."
                </p>
                <p style={{ color: '#4b5563' }}>
                  As the President of Giraneza Family, I have witnessed firsthand how our shared commitment 
                  to helping one another transforms lives. Our slogan, <strong>"Twitange mu bike dufite,"</strong> 
                  is not just words — it is a way of life for every member of our family.
                </p>
                <p style={{ color: '#6c757d' }}>
                  We believe that true community development starts with each of us doing what we can, 
                  with what we have, right where we are. Whether it's through financial contributions, 
                  time, skills, or simply being present for one another — every effort matters.
                </p>
                <hr className="my-4" style={{ width: '50px', borderColor: '#f59e0b', borderWidth: '2px' }} />
                <div>
                  <h5 className="fw-bold mb-0" style={{ color: '#064e3b' }}>Havugimana François</h5>
                  <p className="text-warning fw-semibold mb-2">President, Giraneza Family</p>
                  <div className="d-flex gap-2">
                    <a href="tel:250787132235" className="text-decoration-none text-muted">
                      <i className="bi bi-telephone-fill me-1"></i> +250 787 132 235
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Members Section */}
        <section className="py-5">
          <div className="container py-4">
            <div className="text-center mb-5">
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                Our Family Members
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                Dedicated individuals committed to our mission of mutual support and community growth
              </p>
            </div>
            <div className="row g-4 justify-content-center">
              <div className="col-md-6 col-lg-3">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '90px', height: '90px' }}>
                    <i className="bi bi-person-badge fs-1 text-warning"></i>
                  </div>
                  <h5 className="fw-bold mb-1" style={{ color: '#064e3b' }}>Byiringiro Jean Bosco</h5>
                  <p className="text-muted small">Active Member</p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '90px', height: '90px' }}>
                    <i className="bi bi-person-fill fs-1 text-warning"></i>
                  </div>
                  <h5 className="fw-bold mb-1" style={{ color: '#064e3b' }}>Nishimwe Joselyne</h5>
                  <p className="text-muted small">Active Member</p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '90px', height: '90px' }}>
                    <i className="bi bi-person-bounding-box fs-1 text-warning"></i>
                  </div>
                  <h5 className="fw-bold mb-1" style={{ color: '#064e3b' }}>Nahimana Joseph</h5>
                  <p className="text-muted small">Active Member</p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '90px', height: '90px' }}>
                    <i className="bi bi-person-check fs-1 text-warning"></i>
                  </div>
                  <h5 className="fw-bold mb-1" style={{ color: '#064e3b' }}>Ntakiyimana Florien</h5>
                  <p className="text-muted small">Active Member</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Join Giraneza Family Section */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="text-center mb-5">
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                Why Join Giraneza Family?
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                Be part of a community that cares and grows together
              </p>
            </div>
            <div className="row g-4">
              <div className="col-md-6">
                <div className="d-flex gap-3 p-3">
                  <div className="flex-shrink-0">
                    <div className="bg-warning bg-opacity-10 rounded-circle p-3">
                      <i className="bi bi-shield-heart text-warning fs-4"></i>
                    </div>
                  </div>
                  <div>
                    <h4 className="fw-bold mb-2" style={{ color: '#064e3b' }}>Support When Needed</h4>
                    <p className="text-muted">
                      Access to mutual support from members who genuinely care about your well-being.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex gap-3 p-3">
                  <div className="flex-shrink-0">
                    <div className="bg-warning bg-opacity-10 rounded-circle p-3">
                      <i className="bi bi-people-fill text-warning fs-4"></i>
                    </div>
                  </div>
                  <div>
                    <h4 className="fw-bold mb-2" style={{ color: '#064e3b' }}>Strong Community Bonds</h4>
                    <p className="text-muted">
                      Build lasting relationships with like-minded individuals committed to helping each other.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex gap-3 p-3">
                  <div className="flex-shrink-0">
                    <div className="bg-warning bg-opacity-10 rounded-circle p-3">
                      <i className="bi bi-tree-fill text-warning fs-4"></i>
                    </div>
                  </div>
                  <div>
                    <h4 className="fw-bold mb-2" style={{ color: '#064e3b' }}>Local Impact</h4>
                    <p className="text-muted">
                      Make a real difference in Rusizi District and the Western Province community.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex gap-3 p-3">
                  <div className="flex-shrink-0">
                    <div className="bg-warning bg-opacity-10 rounded-circle p-3">
                      <i className="bi bi-graph-up text-warning fs-4"></i>
                    </div>
                  </div>
                  <div>
                    <h4 className="fw-bold mb-2" style={{ color: '#064e3b' }}>Shared Growth</h4>
                    <p className="text-muted">
                      Grow together as a family and contribute to collective success and development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information Section */}
        <section className="py-5">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="card border-0 shadow-lg text-center p-5" style={{ borderRadius: '24px' }}>
                  <div className="mb-3">
                    <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 rounded-pill">
                      GET IN TOUCH
                    </span>
                  </div>
                  <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                    Join Our Family Today
                  </h2>
                  <p className="lead mb-4" style={{ color: '#6c757d' }}>
                    Whether you want to contribute, need support, or simply want to be part of a community 
                    that cares — reach out to us.
                  </p>
                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <div className="p-3 rounded-3" style={{ backgroundColor: '#f8f9fa' }}>
                        <i className="bi bi-person-badge fs-4 text-warning d-block mb-2"></i>
                        <h6 className="fw-bold mb-1">President</h6>
                        <p className="mb-0 text-muted small">Havugimana François</p>
                        <p className="mb-0 text-muted small">+250 787 132 235</p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="p-3 rounded-3" style={{ backgroundColor: '#f8f9fa' }}>
                        <i className="bi bi-calculator-fill fs-4 text-warning d-block mb-2"></i>
                        <h6 className="fw-bold mb-1">Accountant</h6>
                        <p className="mb-0 text-muted small">Comptable</p>
                        <p className="mb-0 text-muted small">+250 790 704 524</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Link to="/contact" className="btn btn-warning btn-lg px-5 py-3 fw-semibold" style={{ 
                      borderRadius: '50px', 
                      backgroundColor: '#f59e0b', 
                      border: 'none', 
                      color: '#064e3b' 
                    }}>
                      Contact Us Today →
                    </Link>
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
              Ready to Make a Difference?
            </h2>
            <p className="lead text-white opacity-90 mb-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Every contribution matters. Together, we can build a stronger, more supportive community.
            </p>
            <div className="d-flex flex-wrap gap-3 justify-content-center">
              <Link to="/contact" className="btn btn-light btn-lg px-5 py-3 fw-semibold" style={{ 
                borderRadius: '50px',
                color: '#064e3b',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
              }}>
                Join Giraneza Family →
              </Link>
              <a href="tel:250787132235" className="btn btn-outline-light btn-lg px-5 py-3 fw-semibold" style={{ 
                borderRadius: '50px'
              }}>
                <i className="bi bi-telephone-fill me-2"></i>
                Call President
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default About;