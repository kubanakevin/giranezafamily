import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { useState } from "react";

// Import images
import hero1Img from "../assets/hero1.jpeg";
import aboutImg from "../assets/about.jpeg";

function Members() {
  const [selectedMember, setSelectedMember] = useState(null);

  const members = [
    {
      id: 1,
      name: "Havugimana François",
      role: "President & Founder",
      avatar: "https://ui-avatars.com/api/?background=0f766e&color=fff&size=200&name=Havugimana+François&fontSize=0.5&bold=true&rounded=true",
      email: "xajoxavier29@gmail.com",
      phone: "+250 787 132 235",
      bio: "As the founder and President of Giraneza Family, Havugimana François leads with a vision of unity and mutual support. He believes that even the smallest contribution can create significant change when we come together as a family.",
      joinedDate: "2020",
      contributions: "Leadership, Strategic Planning, Community Outreach",
      social: {
        phone: "+250787132235",
        email: "xajoxavier29@gmail.com"
      }
    },
    {
      id: 2,
      name: "Byiringiro Jean Bosco",
      role: "Active Member",
      avatar: "https://ui-avatars.com/api/?background=ea580c&color=fff&size=200&name=Byiringiro+Jean+Bosco&fontSize=0.45&bold=true&rounded=true",
      email: "byiringiro@example.com",
      phone: "+250 788 123 456",
      bio: "Byiringiro Jean Bosco is a dedicated member who actively participates in all family activities. He is known for his commitment to helping others and his consistent contributions to the mutual support fund.",
      joinedDate: "2021",
      contributions: "Financial Support, Community Events, Member Coordination",
      social: {
        phone: "+250788123456",
        email: "byiringiro@example.com"
      }
    },
    {
      id: 3,
      name: "Nishimwe Joselyne",
      role: "Active Member",
      avatar: "https://ui-avatars.com/api/?background=0891b2&color=fff&size=200&name=Nishimwe+Joselyne&fontSize=0.42&bold=true&rounded=true",
      email: "nishimwe@example.com",
      phone: "+250 788 234 567",
      bio: "Nishimwe Joselyne brings warmth and dedication to Giraneza Family. She is passionate about community development and often organizes family gatherings that strengthen our bonds.",
      joinedDate: "2021",
      contributions: "Event Organization, Community Outreach, Emotional Support",
      social: {
        phone: "+250788234567",
        email: "nishimwe@example.com"
      }
    },
    {
      id: 4,
      name: "Nahimana Joseph",
      role: "Active Member",
      avatar: "https://ui-avatars.com/api/?background=65a30d&color=fff&size=200&name=Nahimana+Joseph&fontSize=0.45&bold=true&rounded=true",
      email: "nahimana@example.com",
      phone: "+250 788 345 678",
      bio: "Nahimana Joseph is a reliable and hardworking member who consistently contributes to the family's initiatives. His practical approach helps turn ideas into actionable community projects.",
      joinedDate: "2022",
      contributions: "Project Implementation, Resource Management, Community Service",
      social: {
        phone: "+250788345678",
        email: "nahimana@example.com"
      }
    },
    {
      id: 5,
      name: "Ntakiyimana Florien",
      role: "Active Member & Accountant",
      avatar: "https://ui-avatars.com/api/?background=dc2626&color=fff&size=200&name=Ntakiyimana+Florien&fontSize=0.45&bold=true&rounded=true",
      email: "florien@example.com",
      phone: "+250 790 704 524",
      bio: "As the family accountant, Ntakiyimana Florien ensures transparency and proper management of all financial contributions. He is dedicated to making sure every contribution is used effectively to support members in need.",
      joinedDate: "2020",
      contributions: "Financial Management, Accounting, Transparency Reporting",
      social: {
        phone: "+250790704524",
        email: "florien@example.com"
      }
    }
  ];

  const openMemberModal = (member) => {
    setSelectedMember(member);
    document.body.style.overflow = "hidden";
  };

  const closeMemberModal = () => {
    setSelectedMember(null);
    document.body.style.overflow = "auto";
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
            <h1 className="display-3 fw-bold text-white mb-3">Our Family Members</h1>
            <p className="lead text-white opacity-90 mb-3" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <em>"Twitange mu bike dufite" — United in giving, growing together</em>
            </p>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb justify-content-center">
                <li className="breadcrumb-item"><Link to="/" className="text-white text-decoration-none">Home</Link></li>
                <li className="breadcrumb-item active text-white-50" aria-current="page">Members</li>
              </ol>
            </nav>
          </div>
        </section>

        {/* Members Introduction */}
        <section className="py-5">
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                OUR FAMILY
              </span>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                Meet the Giraneza Family
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                Dedicated individuals committed to mutual support, unity, and community development
              </p>
            </div>

            <div className="row g-4">
              {members.map((member, index) => (
                <div className="col-md-6 col-lg-4" key={member.id} data-aos="fade-up" data-aos-delay={index * 100}>
                  <div 
                    className="card border-0 shadow-sm h-100 text-center p-4"
                    style={{ 
                      borderRadius: '20px',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      cursor: 'pointer'
                    }}
                    onClick={() => openMemberModal(member)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 0.5rem 1rem rgba(0,0,0,0.05)';
                    }}
                  >
                    <div className="position-relative d-inline-block mx-auto mb-3">
                      <img 
                        src={member.avatar} 
                        alt={member.name}
                        style={{ 
                          width: '120px', 
                          height: '120px', 
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '3px solid #f59e0b'
                        }}
                      />
                      <div className="position-absolute bottom-0 end-0 bg-success rounded-circle p-1" style={{ backgroundColor: '#10b981' }}>
                        <i className="bi bi-check-circle-fill text-white" style={{ fontSize: '16px' }}></i>
                      </div>
                    </div>
                    
                    <h4 className="fw-bold mb-1" style={{ color: '#064e3b' }}>{member.name}</h4>
                    <p className="text-warning fw-semibold mb-3">{member.role}</p>
                    
                    <div className="d-flex justify-content-center gap-2 mb-3">
                      <a 
                        href={`tel:${member.social.phone}`} 
                        className="btn btn-sm btn-outline-warning rounded-circle"
                        style={{ width: '35px', height: '35px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <i className="bi bi-telephone-fill"></i>
                      </a>
                      <a 
                        href={`mailto:${member.social.email}`} 
                        className="btn btn-sm btn-outline-warning rounded-circle"
                        style={{ width: '35px', height: '35px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <i className="bi bi-envelope-fill"></i>
                      </a>
                      <a 
                        href={`https://wa.me/${member.social.phone.replace(/[^0-9]/g, '')}`} 
                        className="btn btn-sm btn-outline-warning rounded-circle"
                        style={{ width: '35px', height: '35px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <i className="bi bi-whatsapp"></i>
                      </a>
                    </div>
                    
                    <p className="text-muted small mb-3" style={{ lineHeight: '1.6' }}>
                      {member.bio.substring(0, 100)}...
                    </p>
                    
                    <div className="mt-auto">
                      <button 
                        className="btn btn-warning btn-sm px-3"
                        style={{ borderRadius: '50px', backgroundColor: '#f59e0b', border: 'none', color: '#064e3b' }}
                        onClick={() => openMemberModal(member)}
                      >
                        View Profile →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Family Stats Section */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="row g-4 text-center">
              <div className="col-md-3">
                <div className="counter-box">
                  <i className="bi bi-people-fill fs-1 text-warning mb-3 d-inline-block"></i>
                  <h3 className="display-4 fw-bold text-warning mb-0">5</h3>
                  <p className="text-muted mb-0">Active Members</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="counter-box">
                  <i className="bi bi-calendar-heart-fill fs-1 text-warning mb-3 d-inline-block"></i>
                  <h3 className="display-4 fw-bold text-warning mb-0">2020</h3>
                  <p className="text-muted mb-0">Year Founded</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="counter-box">
                  <i className="bi bi-hand-heart fs-1 text-warning mb-3 d-inline-block"></i>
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
            </div>
          </div>
        </section>

        {/* Our Values / What Makes Us Strong */}
        <section className="py-5">
          <div className="container py-4">
            <div className="text-center mb-5">
              <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-2 mb-3 rounded-pill">
                WHAT MAKES US STRONG
              </span>
              <h2 className="display-5 fw-bold mb-3" style={{ color: '#022c22' }}>
                Our Family Values in Action
              </h2>
              <p className="lead" style={{ color: '#6c757d', maxWidth: '600px', margin: '0 auto' }}>
                The principles that guide our family and strengthen our bonds
              </p>
            </div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-heart-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Mutual Support</h4>
                  <p className="text-muted">
                    Every member can count on the family during times of need. We believe in helping each other without hesitation.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-people-fill fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Unity & Togetherness</h4>
                  <p className="text-muted">
                    We gather regularly, celebrate together, and face challenges as one united family.
                  </p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="text-center p-4">
                  <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                    <i className="bi bi-graph-up fs-1 text-warning"></i>
                  </div>
                  <h4 className="fw-bold mb-3" style={{ color: '#064e3b' }}>Shared Growth</h4>
                  <p className="text-muted">
                    As we support each other, we grow together — economically, socially, and spiritually.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Join Our Family CTA */}
        <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
          <div className="container py-4">
            <div className="row align-items-center">
              <div className="col-lg-8 mx-auto text-center">
                <div className="card border-0 shadow-lg" style={{ borderRadius: '20px', background: 'linear-gradient(135deg, #064e3b 0%, #047857 100%)' }}>
                  <div className="card-body p-5">
                    <i className="bi bi-person-plus-fill fs-1 text-warning mb-3 d-block"></i>
                    <h2 className="display-5 fw-bold text-white mb-3">Want to Join Our Family?</h2>
                    <p className="lead text-white-50 mb-4">
                      We are always looking for like-minded individuals who believe in giving from what little they have.
                    </p>
                    <div className="d-flex flex-wrap gap-3 justify-content-center">
                      <Link to="/contact" className="btn btn-light btn-lg px-5 py-3 fw-semibold" style={{ 
                        borderRadius: '50px',
                        color: '#064e3b',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                      }}>
                        Become a Member →
                      </Link>
                      <a href="tel:250787132235" className="btn btn-outline-light btn-lg px-5 py-3 fw-semibold" style={{ 
                        borderRadius: '50px'
                      }}>
                        <i className="bi bi-telephone-fill me-2"></i>
                        Call President
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Slogan Section */}
        <section className="py-5">
          <div className="container text-center">
            <i className="bi bi-quote fs-2 text-warning opacity-50 mb-2 d-block"></i>
            <p className="lead fst-italic mb-0" style={{ color: '#b45309' }}>
              "Twitange mu bike dufite — Let's give from the little we have"
            </p>
            <p className="text-muted mt-2 mb-0">
              Together, we are stronger. Together, we grow.
            </p>
          </div>
        </section>
      </main>

      {/* Member Detail Modal */}
      {selectedMember && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.85)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeIn 0.3s ease'
          }}
          onClick={closeMemberModal}
        >
          <div 
            style={{
              backgroundColor: 'white',
              borderRadius: '24px',
              maxWidth: '600px',
              width: '90%',
              maxHeight: '90vh',
              overflow: 'auto',
              animation: 'slideUp 0.3s ease'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ position: 'relative' }}>
              <div style={{
                background: 'linear-gradient(135deg, #064e3b 0%, #047857 100%)',
                padding: '30px',
                textAlign: 'center',
                borderTopLeftRadius: '24px',
                borderTopRightRadius: '24px'
              }}>
                <img 
                  src={selectedMember.avatar} 
                  alt={selectedMember.name}
                  style={{ 
                    width: '120px', 
                    height: '120px', 
                    borderRadius: '50%',
                    border: '4px solid #f59e0b',
                    marginBottom: '15px'
                  }}
                />
                <h3 className="fw-bold text-white mb-1">{selectedMember.name}</h3>
                <p className="text-warning fw-semibold mb-0">{selectedMember.role}</p>
              </div>
              
              <button
                onClick={closeMemberModal}
                style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  background: 'rgba(255,255,255,0.2)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '35px',
                  height: '35px',
                  fontSize: '18px',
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
            
            <div className="p-4">
              <div className="mb-4">
                <h5 className="fw-bold mb-2" style={{ color: '#064e3b' }}>Biography</h5>
                <p className="text-muted" style={{ lineHeight: '1.7' }}>{selectedMember.bio}</p>
              </div>
              
              <div className="row mb-4">
                <div className="col-6 mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-calendar-check text-warning"></i>
                    <div>
                      <small className="text-muted d-block">Joined</small>
                      <span className="fw-semibold">{selectedMember.joinedDate}</span>
                    </div>
                  </div>
                </div>
                <div className="col-6 mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-trophy text-warning"></i>
                    <div>
                      <small className="text-muted d-block">Role</small>
                      <span className="fw-semibold">{selectedMember.role}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mb-4">
                <h5 className="fw-bold mb-2" style={{ color: '#064e3b' }}>Contributions</h5>
                <p className="text-muted">{selectedMember.contributions}</p>
              </div>
              
              <div className="mb-4">
                <h5 className="fw-bold mb-2" style={{ color: '#064e3b' }}>Contact Information</h5>
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-telephone-fill text-warning"></i>
                    <a href={`tel:${selectedMember.social.phone}`} className="text-decoration-none text-muted">
                      {selectedMember.phone}
                    </a>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-envelope-fill text-warning"></i>
                    <a href={`mailto:${selectedMember.social.email}`} className="text-decoration-none text-muted">
                      {selectedMember.email}
                    </a>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-whatsapp text-warning"></i>
                    <a 
                      href={`https://wa.me/${selectedMember.social.phone.replace(/[^0-9]/g, '')}`} 
                      className="text-decoration-none text-muted"
                      target="_blank"
                      rel="noreferrer"
                    >
                      WhatsApp Chat
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="d-flex gap-3">
                <a 
                  href={`tel:${selectedMember.social.phone}`} 
                  className="btn btn-warning flex-grow-1"
                  style={{ borderRadius: '50px', backgroundColor: '#f59e0b', border: 'none', color: '#064e3b' }}
                >
                  <i className="bi bi-telephone-fill me-2"></i>Call
                </a>
                <a 
                  href={`https://wa.me/${selectedMember.social.phone.replace(/[^0-9]/g, '')}`} 
                  className="btn btn-outline-warning flex-grow-1"
                  style={{ borderRadius: '50px' }}
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="bi bi-whatsapp me-2"></i>WhatsApp
                </a>
              </div>
            </div>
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
        
        /* Custom scrollbar for modal */
        div::-webkit-scrollbar {
          width: 8px;
        }
        
        div::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        
        div::-webkit-scrollbar-thumb {
          background: #f59e0b;
          border-radius: 10px;
        }
        
        div::-webkit-scrollbar-thumb:hover {
          background: #d97706;
        }
      `}</style>

      <Footer />
    </>
  );
}

export default Members;