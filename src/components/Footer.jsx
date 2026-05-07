import { Link } from "react-router-dom";
import IconImg from "../assets/icon.png";
import { useState, useEffect } from "react";

function Footer() {
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

    useEffect(() => {
        setCurrentYear(new Date().getFullYear());
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-dark text-white pt-5 pb-3" style={{ 
            background: 'linear-gradient(135deg, #022c22 0%, #064e3b 50%, #065f46 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Animated Background Pattern */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                opacity: 0.05,
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
                backgroundSize: '40px 40px',
                pointerEvents: 'none'
            }}></div>

            <div className="container position-relative">
                {/* Mission & Vision Banner - Giraneza Family */}
                <div className="row justify-content-center mb-5">
                    <div className="col-lg-10">
                        <div className="bg-gradient p-4 p-lg-5 rounded-4 shadow-lg" style={{
                            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(217, 119, 6, 0.08) 100%)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(245, 158, 11, 0.3)'
                        }}>
                            <div className="text-center">
                                <div className="slogan-container mb-3">
                                    <span className="slogan-text" style={{
                                        display: 'inline-block',
                                        background: 'rgba(245, 158, 11, 0.2)',
                                        padding: '8px 24px',
                                        borderRadius: '50px',
                                        color: '#fbbf24',
                                        fontWeight: '600',
                                        fontSize: '0.9rem',
                                        letterSpacing: '1px',
                                        fontStyle: 'italic'
                                    }}>
                                        "Twitange mu bike dufite" — Let's give from the little we have
                                    </span>
                                </div>
                                <h4 className="fw-bold mb-3" style={{ color: '#f59e0b' }}>
                                    Unity | Mutual Support | Community Development
                                </h4>
                                <p className="text-white-50 mb-0" style={{ maxWidth: '700px', margin: '0 auto' }}>
                                    Together we grow, together we thrive. Join us in building a stronger community through solidarity, generosity, and shared growth.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row gy-5">
                    {/* BRAND SECTION - Giraneza Family */}
                    <div className="col-lg-4">
                        <div className="d-flex align-items-center mb-4">
                            <div style={{
                                background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                                borderRadius: '15px',
                                padding: '8px',
                                boxShadow: '0 5px 15px rgba(5, 150, 105, 0.3)'
                            }}>
                                <img
                                    src={IconImg}
                                    alt="Giraneza Family Logo"
                                    style={{
                                        width: "100px",
                                        height: "100px",
                                        borderRadius: "10px",
                                        objectFit: "cover"
                                    }}
                                />
                            </div>
                            <h3 className="fw-bold ms-3 mb-0" style={{ 
                                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                letterSpacing: "1px"
                            }}>
                                GIRANEZA FAMILY
                            </h3>
                        </div>

                        <p className="text-white-50 mb-4" style={{ lineHeight: "1.8", fontSize: '0.95rem' }}>
                            A community-based organization promoting unity, mutual support, and community development 
                            by encouraging members to contribute and help one another using the little resources they have.
                        </p>

                        {/* SOCIAL LINKS */}
                        <div className="d-flex gap-3 mt-3">
                            <a 
                                href="https://instagram.com" 
                                target="_blank" 
                                rel="noreferrer" 
                                className="social-icon"
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <i className="bi bi-instagram fs-5 text-white"></i>
                            </a>
                            <a 
                                href="https://tiktok.com" 
                                target="_blank" 
                                rel="noreferrer" 
                                className="social-icon"
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <i className="bi bi-tiktok fs-5 text-white"></i>
                            </a>
                            <a 
                                href="https://facebook.com" 
                                target="_blank" 
                                rel="noreferrer" 
                                className="social-icon"
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <i className="bi bi-facebook fs-5 text-white"></i>
                            </a>
                            <a 
                                href="https://linkedin.com" 
                                target="_blank" 
                                rel="noreferrer" 
                                className="social-icon"
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <i className="bi bi-linkedin fs-5 text-white"></i>
                            </a>
                            <a 
                                href="https://twitter.com" 
                                target="_blank" 
                                rel="noreferrer" 
                                className="social-icon"
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <i className="bi bi-twitter-x fs-5 text-white"></i>
                            </a>
                        </div>
                    </div>

                    {/* QUICK LINKS */}
                    <div className="col-lg-3">
                        <h5 className="fw-bold mb-4 text-white position-relative" style={{
                            display: 'inline-block',
                            paddingBottom: '10px'
                        }}>
                            Quick Links
                            <span style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                width: '40px',
                                height: '3px',
                                background: '#f59e0b',
                                borderRadius: '2px'
                            }}></span>
                        </h5>
                        <ul className="list-unstyled">
                            <li className="mb-3">
                                <Link to="/" className="footer-link text-white-50 text-decoration-none d-inline-block">
                                    <i className="bi bi-chevron-right me-2" style={{ fontSize: '12px' }}></i>
                                    Home
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link to="/about" className="footer-link text-white-50 text-decoration-none d-inline-block">
                                    <i className="bi bi-chevron-right me-2" style={{ fontSize: '12px' }}></i>
                                    About Us
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link to="/leadership" className="footer-link text-white-50 text-decoration-none d-inline-block">
                                    <i className="bi bi-chevron-right me-2" style={{ fontSize: '12px' }}></i>
                                    Leadership
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link to="/members" className="footer-link text-white-50 text-decoration-none d-inline-block">
                                    <i className="bi bi-chevron-right me-2" style={{ fontSize: '12px' }}></i>
                                    Our Members
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link to="/contact" className="footer-link text-white-50 text-decoration-none d-inline-block">
                                    <i className="bi bi-chevron-right me-2" style={{ fontSize: '12px' }}></i>
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* OUR VALUES / SERVICES */}
                    <div className="col-lg-2">
                        <h5 className="fw-bold mb-4 text-white position-relative" style={{
                            display: 'inline-block',
                            paddingBottom: '10px'
                        }}>
                            Our Values
                            <span style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                width: '40px',
                                height: '3px',
                                background: '#f59e0b',
                                borderRadius: '2px'
                            }}></span>
                        </h5>
                        <ul className="list-unstyled">
                            <li className="mb-3">
                                <span className="text-white-50">
                                    <i className="bi bi-heart-fill me-2" style={{ fontSize: '11px', color: '#f59e0b' }}></i>
                                    Solidarity
                                </span>
                            </li>
                            <li className="mb-3">
                                <span className="text-white-50">
                                    <i className="bi bi-people-fill me-2" style={{ fontSize: '11px', color: '#f59e0b' }}></i>
                                    Unity
                                </span>
                            </li>
                            <li className="mb-3">
                                <span className="text-white-50">
                                    <i className="bi bi-gift-fill me-2" style={{ fontSize: '11px', color: '#f59e0b' }}></i>
                                    Generosity
                                </span>
                            </li>
                            <li className="mb-3">
                                <span className="text-white-50">
                                    <i className="bi bi-graph-up me-2" style={{ fontSize: '11px', color: '#f59e0b' }}></i>
                                    Shared Growth
                                </span>
                            </li>
                            <li className="mb-3">
                                <span className="text-white-50">
                                    <i className="bi bi-hand-thumbs-up-fill me-2" style={{ fontSize: '11px', color: '#f59e0b' }}></i>
                                    Mutual Support
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* CONTACT INFO - Updated with Giraneza Family Data */}
                    <div className="col-lg-3">
                        <h5 className="fw-bold mb-4 text-white position-relative" style={{
                            display: 'inline-block',
                            paddingBottom: '10px'
                        }}>
                            Contact Info
                            <span style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                width: '40px',
                                height: '3px',
                                background: '#f59e0b',
                                borderRadius: '2px'
                            }}></span>
                        </h5>

                        <ul className="list-unstyled text-white-50">
                            <li className="mb-3 d-flex align-items-start gap-3">
                                <i className="bi bi-telephone-fill text-warning mt-1"></i>
                                <div>
                                    <div className="fw-semibold text-white mb-1">President</div>
                                    <span>Havugimana François</span><br />
                                    <span>+250 787 132 235</span>
                                </div>
                            </li>

                            <li className="mb-3 d-flex align-items-start gap-3">
                                <i className="bi bi-calculator-fill text-warning mt-1"></i>
                                <div>
                                    <div className="fw-semibold text-white mb-1">Accountant (Comptable)</div>
                                    <span>+250 790 704 524</span>
                                </div>
                            </li>

                            <li className="mb-3 d-flex align-items-start gap-3">
                                <i className="bi bi-envelope-fill text-warning mt-1"></i>
                                <div>
                                    <div className="fw-semibold text-white mb-1">Email Address</div>
                                    <span>xajoxavier29@gmail.com</span>
                                </div>
                            </li>

                            <li className="mb-3 d-flex align-items-start gap-3">
                                <i className="bi bi-geo-alt-fill text-warning mt-1"></i>
                                <div>
                                    <div className="fw-semibold text-white mb-1">Our Location</div>
                                    <span>Rusizi District, Kamembe Sector, Western Province, Rwanda</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* MEMBERS SECTION */}
                <div className="row mt-4 pt-3">
                    <div className="col-12">
                        <div className="text-center">
                            <p className="text-white-50 small mb-2">
                                <i className="bi bi-people-fill me-2 text-warning"></i>
                                Active Members: Byiringiro Jean Bosco, Nishimwe Joselyne, Nahimana Joseph, Ntakiyimana Florien
                            </p>
                        </div>
                    </div>
                </div>

                <hr className="my-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }} />

                {/* BOTTOM SECTION */}
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <div className="text-center text-md-start small text-white-50">
                            <p className="mb-0">
                                &copy; {currentYear} Giraneza Family. All rights reserved. | 
                                <Link to="/privacy" className="text-white-50 text-decoration-none ms-1 hover-link">Privacy Policy</Link> | 
                                <Link to="/terms" className="text-white-50 text-decoration-none ms-1 hover-link">Terms of Service</Link>
                            </p>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="text-center text-md-end">
                            <p className="mb-0 small text-white-50">
                                <i className="bi bi-heart-fill text-warning"></i> Built with solidarity — 
                                <span className="fw-semibold ms-1">Giraneza Family</span>
                            </p>
                            {/* Added Developed by KUBANA Kevin */}
                            <p className="mb-0 small text-white-50 mt-2">
                                <i className="bi bi-code-slash me-1 text-warning"></i> Developed by 
                                <span className="fw-semibold ms-1" style={{ color: '#fbbf24' }}>KUBANA Kevin</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Scroll to Top Button */}
                <button
                    onClick={scrollToTop}
                    className="btn btn-warning rounded-circle position-fixed"
                    style={{
                        bottom: '30px',
                        right: '30px',
                        width: '45px',
                        height: '45px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 5px 15px rgba(245, 158, 11, 0.4)',
                        zIndex: 1000,
                        opacity: 0.9,
                        transition: 'all 0.3s ease',
                        border: 'none',
                        color: '#064e3b'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.opacity = '1';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.opacity = '0.9';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}
                >
                    <i className="bi bi-arrow-up fs-5"></i>
                </button>
            </div>

            {/* CUSTOM STYLES */}
            <style>
                {`
                    .footer-link {
                        transition: all 0.3s ease;
                        position: relative;
                    }
                    
                    .footer-link:hover {
                        color: #fbbf24 !important;
                        transform: translateX(5px);
                    }
                    
                    .social-icon {
                        transition: all 0.3s ease;
                    }
                    
                    .social-icon:hover {
                        background: #f59e0b !important;
                        transform: translateY(-5px);
                        box-shadow: 0 5px 15px rgba(245, 158, 11, 0.4);
                    }
                    
                    .social-icon:hover i {
                        color: #064e3b !important;
                    }
                    
                    .hover-link {
                        transition: color 0.3s ease;
                    }
                    
                    .hover-link:hover {
                        color: #fbbf24 !important;
                    }
                    
                    .bg-gradient {
                        background: linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, rgba(217, 119, 6, 0.06) 100%);
                    }
                    
                    @keyframes fadeInUp {
                        from {
                            opacity: 0;
                            transform: translateY(20px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                    
                    .footer-content {
                        animation: fadeInUp 0.6s ease;
                    }
                    
                    .slogan-text {
                        transition: all 0.3s ease;
                    }
                    
                    .slogan-text:hover {
                        background: rgba(245, 158, 11, 0.3) !important;
                        transform: scale(1.02);
                    }
                `}
            </style>
        </footer>
    );
}

export default Footer;