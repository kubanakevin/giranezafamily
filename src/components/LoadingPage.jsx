import { useEffect, useState } from "react";
import { HandHeart, Heart, Sparkles } from "lucide-react";
import IconImg from "../assets/icon.png";

function LoadingPage({ onLoadingComplete }) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Loading");
  const [dots, setDots] = useState("");

  const loadingMessages = [
    "Twitange mu bike dufite...",
    "Building community...",
    "Spreading unity...",
    "Preparing support...",
    "Almost there...",
    "Welcome to the family!"
  ];

  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    // Change loading messages
    const messageInterval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % loadingMessages.length);
    }, 2000);

    // Animated dots for "Loading..."
    const dotsInterval = setInterval(() => {
      setDots(prev => {
        if (prev.length >= 3) return "";
        return prev + ".";
      });
    }, 400);

    // Complete loading after progress reaches 100
    const completeTimeout = setTimeout(() => {
      if (onLoadingComplete) {
        onLoadingComplete();
      }
    }, 2000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
      clearInterval(dotsInterval);
      clearTimeout(completeTimeout);
    };
  }, [onLoadingComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, #022c22 0%, #064e3b 50%, #065f46 100%)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      {/* Animated Background Pattern */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.05,
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          pointerEvents: 'none'
        }}
      />

      {/* Animated Floating Circles */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)',
          animation: 'float 8s ease-in-out infinite'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          right: '8%',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)',
          animation: 'float 6s ease-in-out infinite reverse'
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          right: '20%',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)',
          animation: 'float 7s ease-in-out infinite'
        }}
      />

      {/* Main Content */}
      <div
        style={{
          textAlign: 'center',
          zIndex: 10,
          maxWidth: '500px',
          width: '90%',
          padding: '40px',
          animation: 'fadeInUp 0.6s ease'
        }}
      >
        {/* Logo Animation with Custom Image */}
        <div
          style={{
            marginBottom: '30px',
            animation: 'pulse 2s ease-in-out infinite'
          }}
        >
          <div
            style={{
              width: '120px',
              height: '120px',
              margin: '0 auto',
              position: 'relative',
              borderRadius: '24px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              overflow: 'hidden'
            }}
          >
            <img 
              src={IconImg} 
              alt="Giraneza Family Logo" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '24px'
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.2), transparent)',
                transform: 'rotate(45deg)',
                animation: 'shine 3s infinite',
                pointerEvents: 'none'
              }}
            />
          </div>
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #fff 0%, #fbbf24 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            marginBottom: '10px',
            letterSpacing: '-0.5px'
          }}
        >
          GIRANEZA FAMILY
        </h1>

        {/* Slogan */}
        <p
          style={{
            color: '#fde68a',
            fontStyle: 'italic',
            marginBottom: '40px',
            fontSize: '0.9rem',
            opacity: 0.9
          }}
        >
          <Heart size={12} style={{ display: 'inline', marginRight: '5px' }} />
          Twitange mu bike dufite
          <HandHeart size={12} style={{ display: 'inline', marginLeft: '5px' }} />
        </p>

        {/* Animated Loading Message */}
        <div
          style={{
            marginBottom: '30px',
            minHeight: '60px'
          }}
        >
          <p
            style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: '1rem',
              fontWeight: '500',
              animation: 'fadeInOut 0.5s ease'
            }}
          >
            {loadingMessages[messageIndex]}
          </p>
        </div>

        {/* Progress Bar */}
        <div
          style={{
            width: '100%',
            height: '4px',
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '2px',
            overflow: 'hidden',
            marginBottom: '15px'
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #f59e0b, #fbbf24)',
              borderRadius: '2px',
              transition: 'width 0.1s linear',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                animation: 'shimmer 1s infinite'
              }}
            />
          </div>
        </div>

        {/* Progress Percentage */}
        <p
          style={{
            color: 'rgba(255,255,255,0.7)',
            fontSize: '0.8rem',
            marginBottom: '30px'
          }}
        >
          Loading{dots}
        </p>

        {/* Animated Hearts */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '15px',
            marginTop: '20px'
          }}
        >
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              style={{
                animation: `heartBeat ${1.5 + i * 0.3}s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`
              }}
            >
              <Heart
                size={20}
                color="#fbbf24"
                fill="rgba(251, 191, 36, 0.3)"
              />
            </div>
          ))}
        </div>

        {/* Version */}
        <p
          style={{
            color: 'rgba(255,255,255,0.4)',
            fontSize: '0.7rem',
            marginTop: '40px'
          }}
        >
          Community • Unity • Support
        </p>
      </div>

      {/* Keyframe Animations */}
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeInOut {
            0% {
              opacity: 0;
              transform: translateY(-10px);
            }
            20% {
              opacity: 1;
              transform: translateY(0);
            }
            80% {
              opacity: 1;
              transform: translateY(0);
            }
            100% {
              opacity: 0;
              transform: translateY(10px);
            }
          }

          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.05);
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0) translateX(0);
            }
            50% {
              transform: translateY(-20px) translateX(10px);
            }
          }

          @keyframes shine {
            0% {
              transform: translateX(-100%) rotate(45deg);
            }
            20%, 100% {
              transform: translateX(100%) rotate(45deg);
            }
          }

          @keyframes shimmer {
            0% {
              transform: translateX(-100%);
            }
            100% {
              transform: translateX(100%);
            }
          }

          @keyframes heartBeat {
            0%, 100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.2);
            }
          }
        `}
      </style>
    </div>
  );
}

export default LoadingPage;