import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { useState } from "react";

// Import all images from assets
import aboutImg from "../assets/about.png";

// hero images
import hero1Img from "../assets/hero1.jpeg";
import hero2Img from "../assets/hero2.jpeg";

// extra main image (used as fallback for missing ones like about2, president, etc.)
import photoImg from "../assets/photo.png";

// services
import service1Img from "../assets/service1.jpeg";
import service2Img from "../assets/service2.png";
import service3Img from "../assets/icon.png";

// security
import securityImg from "../assets/security.png";


// =======================
// FAKE MAPPING (REUSING IMAGES)
// =======================

// About section second image fallback
const about2Img = aboutImg;

// President image fallback
const presidentImg = photoImg;


// =======================
// GALLERY (g1 - g11 all reused images)
// =======================

const g1 = service3Img;
const g2 = hero2Img;
const g3 = aboutImg;
const g4 = service1Img;
const g5 = service2Img;
const g6 = securityImg;
const g7 = photoImg;
const g8 = hero1Img;
const g9 = hero2Img;
const g10 = service1Img;
const g11 = service3Img;

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("all");

  const galleryImages = [
    { id: 1, src: g1, category: "community", title: "Community Gathering" },
    { id: 2, src: g2, category: "support", title: "Family Support Meeting" },
    { id: 3, src: g3, category: "community", title: "Unity Celebration" },
    { id: 4, src: g4, category: "support", title: "Sharing Resources" },
    { id: 5, src: g5, category: "community", title: "Community Development" },
    { id: 6, src: g6, category: "members", title: "Active Members" },
    { id: 7, src: g7, category: "community", title: "Together in Unity" },
    { id: 8, src: g8, category: "support", title: "Mutual Support" },
    { id: 9, src: g9, category: "members", title: "Family Bonding" },
    { id: 10, src: g10, category: "community", title: "Community Impact" },
    { id: 11, src: g11, category: "support", title: "Helping Each Other" },
  ];

  const filteredImages = filter === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const openLightbox = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "auto";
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
            <h1 className="display-3 fw-bold text-white mb-3">Our Family Gallery</h1>
            <p className="lead text-white opacity-90 mb-3" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <em>"Twitange mu bike dufite" — Moments of unity, support, and community growth</em>
            </p>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center">
                <li className="breadcrumb-item"><Link to="/" className="text-white text-decoration-none">Home</Link></li>
                <li className="breadcrumb-item active text-white-50" aria-current="page">Gallery</li>
              </ol>
            </nav>
          </div>
        </section>

        {/* Gallery Filter Section */}
        <section className="py-5">
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                OUR COMMUNITY IN ACTION
              </span>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                Moments of Unity & Support
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                Capturing the spirit of Giraneza Family — giving from what little we have
              </p>
            </div>

            {/* Filter Buttons - Updated for Giraneza Family */}
            <div className="d-flex justify-content-center flex-wrap gap-3 mb-5">
              <button
                onClick={() => setFilter("all")}
                className={`btn ${filter === "all" ? "btn-warning" : "btn-outline-warning"} px-4 py-2 fw-semibold`}
                style={{ borderRadius: '50px' }}
              >
                All Moments
              </button>
              <button
                onClick={() => setFilter("community")}
                className={`btn ${filter === "community" ? "btn-warning" : "btn-outline-warning"} px-4 py-2 fw-semibold`}
                style={{ borderRadius: '50px' }}
              >
                Community Gatherings
              </button>
              <button
                onClick={() => setFilter("support")}
                className={`btn ${filter === "support" ? "btn-warning" : "btn-outline-warning"} px-4 py-2 fw-semibold`}
                style={{ borderRadius: '50px' }}
              >
                Mutual Support
              </button>
              <button
                onClick={() => setFilter("members")}
                className={`btn ${filter === "members" ? "btn-warning" : "btn-outline-warning"} px-4 py-2 fw-semibold`}
                style={{ borderRadius: '50px' }}
              >
                Family Moments
              </button>
            </div>

            {/* Gallery Grid */}
            <div className="row g-4">
              {filteredImages.map((image, index) => (
                <div className="col-md-6 col-lg-4" key={image.id} data-aos="fade-up" data-aos-delay={index * 100}>
                  <div 
                    className="card border-0 shadow-sm overflow-hidden cursor-pointer"
                    style={{ 
                      borderRadius: '16px', 
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                    }}
                    onClick={() => openLightbox(image)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 0.5rem 1rem rgba(0,0,0,0.05)';
                    }}
                  >
                    <div style={{ position: 'relative', overflow: 'hidden' }}>
                      <img 
                        src={image.src} 
                        alt={image.title}
                        style={{ 
                          width: '100%', 
                          height: '280px', 
                          objectFit: 'cover',
                          transition: 'transform 0.5s ease'
                        }}
                        className="gallery-img"
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      />
                      <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                        padding: '20px',
                        color: 'white',
                        opacity: 0,
                        transition: 'opacity 0.3s ease'
                      }}
                      className="image-overlay"
                      onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}>
                        <h5 className="mb-0 fw-semibold">{image.title}</h5>
                        <small className="text-white-50">
                          {image.category === "community" ? "Community" : image.category === "support" ? "Mutual Support" : "Family Moments"}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredImages.length === 0 && (
              <div className="text-center py-5">
                <i className="bi bi-images fs-1 text-muted"></i>
                <p className="text-muted mt-3">No images found in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* Stats Section - Updated for Giraneza Family */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="row g-4 text-center">
              <div className="col-md-3">
                <div className="counter-box">
                  <i className="bi bi-people-fill fs-1 text-warning mb-3 d-inline-block"></i>
                  <h3 className="display-4 fw-bold text-warning mb-0">5+</h3>
                  <p className="text-muted mb-0">Active Members</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="counter-box">
                  <i className="bi bi-heart-fill fs-1 text-warning mb-3 d-inline-block"></i>
                  <h3 className="display-4 fw-bold text-warning mb-0">100%</h3>
                  <p className="text-muted mb-0">Commitment to Support</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="counter-box">
                  <i className="bi bi-house-heart-fill fs-1 text-warning mb-3 d-inline-block"></i>
                  <h3 className="display-4 fw-bold text-warning mb-0">1</h3>
                  <p className="text-muted mb-0">United Family</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="counter-box">
                  <i className="bi bi-graph-up fs-1 text-warning mb-3 d-inline-block"></i>
                  <h3 className="display-4 fw-bold text-warning mb-0">Growing</h3>
                  <p className="text-muted mb-0">Together Daily</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Slogan Highlight Section */}
        <section className="py-5">
          <div className="container py-4">
            <div className="row align-items-center">
              <div className="col-lg-6 mb-4 mb-lg-0">
                <div className="position-relative rounded-4 overflow-hidden shadow-lg">
                  <img 
                    src={g3} 
                    alt="Giraneza Family Together" 
                    className="img-fluid w-100"
                    style={{ height: '400px', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, rgba(6,78,59,0.7) 0%, rgba(6,78,59,0.3) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <div className="text-center text-white p-4">
                      <i className="bi bi-quote fs-1 text-warning d-block mb-3"></i>
                      <h3 className="fw-bold mb-2">Twitange mu bike dufite</h3>
                      <p className="mb-0">"Let's give from the little we have"</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                  OUR PROMISE
                </span>
                <h2 className="display-5 fw-bold mb-4" style={{ color: '#022c22' }}>
                  Together We Grow
                </h2>
                <div className="card border-0 bg-light p-4" style={{ borderRadius: '20px' }}>
                  <i className="bi bi-quote fs-1 text-warning opacity-50 mb-3"></i>
                  <p className="lead mb-4" style={{ color: '#4b5563' }}>
                    "Being part of Giraneza Family has changed my life. Knowing that there are people who care, 
                    who will support you when times are hard — that's priceless. Even my small contribution matters, 
                    and together we are making a real difference in our community."
                  </p>
                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-warning rounded-circle d-flex align-items-center justify-content-center text-white" style={{ width: '50px', height: '50px', backgroundColor: '#f59e0b' }}>
                      <i className="bi bi-person fs-4"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold mb-0">Giraneza Family Member</h5>
                      <p className="text-muted mb-0">Rusizi, Kamembe Sector</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How You Can Help Section */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                GET INVOLVED
              </span>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                You Can Be Part of Our Story
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                Whether through membership, contribution, or simply spreading our message — every action counts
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
                    Join our family and contribute to mutual support and community development.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-gift-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Support Our Initiatives</h4>
                  <p className="text-muted">
                    Make a contribution — no amount is too small to make a difference.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-share-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Spread the Message</h4>
                  <p className="text-muted">
                    Share our story and help us grow our family of support.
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

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.95)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          onClick={closeLightbox}
        >
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}>
            <img 
              src={selectedImage.src} 
              alt={selectedImage.title}
              style={{ 
                maxWidth: '100%', 
                maxHeight: '90vh',
                objectFit: 'contain',
                borderRadius: '8px'
              }}
            />
            <div style={{
              position: 'absolute',
              bottom: '-50px',
              left: 0,
              right: 0,
              textAlign: 'center',
              color: 'white'
            }}>
              <h4>{selectedImage.title}</h4>
              <p className="text-white-50">
                {selectedImage.category === "community" ? "Community Moment" : 
                 selectedImage.category === "support" ? "Mutual Support" : "Family Memory"}
              </p>
            </div>
            <button
              onClick={closeLightbox}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                fontSize: '24px',
                cursor: 'pointer',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <style>{`
        .gallery-img {
          transition: transform 0.5s ease;
        }
        
        .card:hover .image-overlay {
          opacity: 1 !important;
        }
        
        .cursor-pointer {
          cursor: pointer;
        }
        
        @media (max-width: 768px) {
          .display-5 {
            font-size: 2rem;
          }
          .display-4 {
            font-size: 2rem;
          }
        }
      `}</style>

      <Footer />
    </>
  );
}

export default Gallery;