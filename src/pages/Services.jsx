import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

// Import all images from assets
import aboutImg from "../assets/about.jpeg";
import about2Img from "../assets/hero1.jpeg";
import hero1Img from "../assets/hero1.jpeg";
import hero2Img from "../assets/hero2.jpeg";
import service1Img from "../assets/service1.jpeg";
import service2Img from "../assets/service2.png";
import securityImg from "../assets/security.png";
import presidentImg from "../assets/presidente.png";



function Services() {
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
            <h1 className="display-3 fw-bold text-white mb-3">How We Support Our Community</h1>
            <p className="lead text-white opacity-90 mb-3" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <em>"Twitange mu bike dufite" — Let's give from the little we have</em>
            </p>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center">
                <li className="breadcrumb-item"><Link to="/" className="text-white text-decoration-none">Home</Link></li>
                <li className="breadcrumb-item active text-white-50" aria-current="page">Our Support</li>
              </ol>
            </nav>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-5">
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                HOW WE HELP
              </span>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                Ways We Support Our Community
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                Through solidarity, unity, and collective effort — we make a difference together
              </p>
            </div>

            {/* Service 1 - Mutual Financial Support */}
            <div className="row align-items-center mb-5 py-4">
              <div className="col-lg-6 mb-4 mb-lg-0">
                <img 
                  src={service1Img} 
                  alt="Mutual Financial Support" 
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ borderRadius: '20px', width: '100%', height: '400px', objectFit: 'cover' }}
                />
              </div>
              <div className="col-lg-6">
                <div className="mb-3">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '70px', height: '70px' }}>
                    <i className="bi bi-cash-stack fs-1 text-warning"></i>
                  </div>
                </div>
                <h3 className="display-6 fw-bold mb-3" style={{ color: '#064e3b' }}>Mutual Financial Support</h3>
                <p className="lead mb-3" style={{ color: '#4b5563' }}>
                  Coming together to support members in times of need
                </p>
                <p style={{ color: '#6c757d' }}>
                  Members contribute what they can, when they can. These contributions create a safety net 
                  for fellow members facing emergencies, medical needs, or other financial challenges. 
                  No contribution is too small — every bit helps.
                </p>
                <ul className="list-unstyled mt-4">
                  <li className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-warning"></i>
                    <span>Emergency financial assistance</span>
                  </li>
                  <li className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-warning"></i>
                    <span>Medical support fund</span>
                  </li>
                  <li className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-warning"></i>
                    <span>Funeral and bereavement support</span>
                  </li>
                  <li className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-warning"></i>
                    <span>Interest-free family loans</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Service 2 - Community Development Projects */}
            <div className="row align-items-center mb-5 py-4 flex-lg-row-reverse">
              <div className="col-lg-6 mb-4 mb-lg-0">
                <img 
                  src={service2Img} 
                  alt="Community Development Projects" 
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ borderRadius: '20px', width: '100%', height: '400px', objectFit: 'cover' }}
                />
              </div>
              <div className="col-lg-6">
                <div className="mb-3">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '70px', height: '70px' }}>
                    <i className="bi bi-tree-fill fs-1 text-warning"></i>
                  </div>
                </div>
                <h3 className="display-6 fw-bold mb-3" style={{ color: '#064e3b' }}>Community Development</h3>
                <p className="lead mb-3" style={{ color: '#4b5563' }}>
                  Building a better future for everyone in our community
                </p>
                <p style={{ color: '#6c757d' }}>
                  Together, we identify and implement projects that benefit our entire community. 
                  From small infrastructure improvements to collective farming initiatives, we believe 
                  in growing together.
                </p>
                <ul className="list-unstyled mt-4">
                  <li className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-warning"></i>
                    <span>Community garden projects</span>
                  </li>
                  <li className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-warning"></i>
                    <span>Local infrastructure improvements</span>
                  </li>
                  <li className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-warning"></i>
                    <span>Skills sharing and training</span>
                  </li>
                  <li className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-warning"></i>
                    <span>Collective savings programs</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Service 3 - Emotional & Social Support */}
            <div className="row align-items-center py-4">
              <div className="col-lg-6 mb-4 mb-lg-0">
                <img 
                  src={securityImg} 
                  alt="Emotional and Social Support" 
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ borderRadius: '20px', width: '100%', height: '400px', objectFit: 'cover' }}
                />
              </div>
              <div className="col-lg-6">
                <div className="mb-3">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '70px', height: '70px' }}>
                    <i className="bi bi-heart-fill fs-1 text-warning"></i>
                  </div>
                </div>
                <h3 className="display-6 fw-bold mb-3" style={{ color: '#064e3b' }}>Emotional & Social Support</h3>
                <p className="lead mb-3" style={{ color: '#4b5563' }}>
                  Being there for each other through life's challenges
                </p>
                <p style={{ color: '#6c757d' }}>
                  Support goes beyond finances. We are a family that stands together during difficult times, 
                  celebrating joys and providing comfort during sorrows. Our members know they are never alone.
                </p>
                <ul className="list-unstyled mt-4">
                  <li className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-warning"></i>
                    <span>Counseling and guidance</span>
                  </li>
                  <li className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-warning"></i>
                    <span>Family visitations during illness</span>
                  </li>
                  <li className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-warning"></i>
                    <span>Celebration of life events</span>
                  </li>
                  <li className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-warning"></i>
                    <span>Prayer and spiritual support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Support Services */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                MORE WAYS WE HELP
              </span>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                Additional Support Initiatives
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                Expanding our impact through diverse community programs
              </p>
            </div>

            <div className="row g-4">
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '16px' }}>
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: '70px', height: '70px' }}>
                    <i className="bi bi-book-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Education Support</h4>
                  <p className="text-muted">
                    Helping children in our community access education through fee assistance and school supplies.
                  </p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '16px' }}>
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: '70px', height: '70px' }}>
                    <i className="bi bi-shop-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Small Business Support</h4>
                  <p className="text-muted">
                    Encouraging entrepreneurship by supporting members with small business initiatives.
                  </p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '16px' }}>
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: '70px', height: '70px' }}>
                    <i className="bi bi-calendar-heart-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Family Events</h4>
                  <p className="text-muted">
                    Organizing gatherings and celebrations that strengthen our family bonds.
                  </p>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 border-0 shadow-sm text-center p-4" style={{ borderRadius: '16px' }}>
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: '70px', height: '70px' }}>
                    <i className="bi bi-megaphone-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Advocacy</h4>
                  <p className="text-muted">
                    Speaking up for community needs and connecting members with available resources.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Join Our Family */}
        <section className="py-5">
          <div className="container py-4">
            <div className="row align-items-center">
              <div className="col-lg-6 mb-4 mb-lg-0">
                <img 
                  src={about2Img} 
                  alt="Why Join Giraneza Family" 
                  className="img-fluid rounded-4 shadow-lg"
                  style={{ borderRadius: '20px' }}
                />
              </div>
              <div className="col-lg-6">
                <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                  WHY JOIN US
                </span>
                <h2 className="display-5 fw-bold mb-4" style={{ color: '#022c22' }}>
                  Become Part of Our Family
                </h2>
                <div className="mb-4">
                  <div className="d-flex gap-3 mb-3">
                    <i className="bi bi-shield-heart text-warning fs-4"></i>
                    <div>
                      <h5 className="fw-bold mb-1" style={{ color: '#064e3b' }}>You Are Never Alone</h5>
                      <p className="text-muted mb-0">Access a support system that cares about your wellbeing.</p>
                    </div>
                  </div>
                  <div className="d-flex gap-3 mb-3">
                    <i className="bi bi-people-fill text-warning fs-4"></i>
                    <div>
                      <h5 className="fw-bold mb-1" style={{ color: '#064e3b' }}>Meaningful Connections</h5>
                      <p className="text-muted mb-0">Build lasting relationships with like-minded community members.</p>
                    </div>
                  </div>
                  <div className="d-flex gap-3 mb-3">
                    <i className="bi bi-graph-up text-warning fs-4"></i>
                    <div>
                      <h5 className="fw-bold mb-1" style={{ color: '#064e3b' }}>Collective Growth</h5>
                      <p className="text-muted mb-0">Grow together and contribute to community development.</p>
                    </div>
                  </div>
                  <div className="d-flex gap-3">
                    <i className="bi bi-gift-fill text-warning fs-4"></i>
                    <div>
                      <h5 className="fw-bold mb-1" style={{ color: '#064e3b' }}>Give & Receive</h5>
                      <p className="text-muted mb-0">Experience the joy of giving and the security of receiving support.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Member Testimonial / Slogan Section */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="row">
              <div className="col-lg-8 mx-auto text-center">
                <div className="card border-0 shadow-lg" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #064e3b 0%, #047857 100%)' }}>
                  <div className="card-body p-5">
                    <i className="bi bi-quote fs-1 text-warning mb-3 d-block"></i>
                    <h3 className="display-6 fw-bold text-white mb-3">"Twitange mu bike dufite"</h3>
                    <p className="lead text-white-50 mb-4">
                      When we all give from what little we have, together we have everything we need.
                    </p>
                    <hr className="my-4" style={{ width: '80px', margin: '20px auto', borderColor: '#f59e0b' }} />
                    <p className="text-white-50 mb-0">
                      Join us in making a difference — one small contribution at a time.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How to Get Involved */}
        <section className="py-5">
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                GET INVOLVED
              </span>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                How You Can Contribute
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                Everyone has something to give — time, skills, resources, or simply presence
              </p>
            </div>
            <div className="row g-4">
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-person-plus-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Become a Member</h4>
                  <p className="text-muted">
                    Join our family and participate in regular contributions and activities.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-clock-history fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Volunteer Your Time</h4>
                  <p className="text-muted">
                    Share your skills and time to support community projects and initiatives.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-gift-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Make a Contribution</h4>
                  <p className="text-muted">
                    Support our initiatives through financial or in-kind contributions.
                  </p>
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

export default Services;