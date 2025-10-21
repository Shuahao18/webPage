import React, { useEffect, useRef, useState } from 'react';
// IMPORT FIXED: Inaasahan kong kasama ang mga files na ito sa TeamSection,
// pero since di sila ginagamit sa TeamCard, iniwan ko lang ang import.
// import CommunityHubMockup from '../assets/images/mobile-mockup-1.png'; 
// import NewsFeedMockup from '../assets/images/mobile-mockup-2.png';

// --------------------------------------------------------
// ✨ I-IMPORT ang LAHAT ng Team Member Images DITO ✨
// (Kailangan mong kumpirmahin ang tamang paths at filenames)
import josh2Img from '../assets/images/josh2.jpg';
import dindoImg from '../assets/images/dindo.jpg';
import cabandaImg from '../assets/images/cabanda.jpg';
import reymarkImg from '../assets/images/reymark.png';
// --------------------------------------------------------

const teamMembers = [
    // TINAMAAN: Pinalitan ang imgSrc string path ng imported variable
    { name: "MEREDORES", role: "Developer Team", imgSrc: josh2Img, group: "dev" },
    { name: "MURING", role: "Developer Team", imgSrc: dindoImg, group: "dev" },
    { name: "CABANDA", role: "Research Team", imgSrc: cabandaImg, group: "research" },
    { name: "HINTAPAN", role: "Research Team", imgSrc: reymarkImg, group: "research" },
];

// Animation Components (Walang pinakialaman dito)
// ... SlideUp, FadeIn, StaggerItem definitions ...
const SlideUp = ({ children, delay = 0, className = "", shouldAnimate }) => (
    <div 
        className={`transform translate-y-8 transition-all duration-700 ease-out ${className} ${
            shouldAnimate ? 'opacity-0' : 'opacity-100 translate-y-0'
        }`}
        style={{
            animation: shouldAnimate ? `slideUp 0.7s ease-out ${delay}ms forwards` : 'none'
        }}
    >
        {children}
    </div>
);

const FadeIn = ({ children, delay = 0, className = "", shouldAnimate }) => (
    <div 
        className={`transition-all duration-700 ease-out ${className} ${
            shouldAnimate ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
            animation: shouldAnimate ? `fadeIn 0.7s ease-out ${delay}ms forwards` : 'none'
        }}
    >
        {children}
    </div>
);

const StaggerItem = ({ children, index, className = "", shouldAnimate }) => (
    <div 
        className={`transform translate-y-6 transition-all duration-500 ease-out ${className} ${
            shouldAnimate ? 'opacity-0' : 'opacity-100 translate-y-0'
        }`}
        style={{
            animation: shouldAnimate ? `staggerUp 0.5s ease-out ${index * 100}ms forwards` : 'none'
        }}
    >
        {children}
    </div>
);


// CSS Animations (Walang pinakialaman dito)
const animationStyles = `
@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@keyframes staggerUp {
    from {
        opacity: 0;
        transform: translateY(15px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes float {
    0%, 100% {
        transform: translateY(0px);
    }
    50% {
        transform: translateY(-5px);
    }
}

@keyframes expandWidthShort {
    from {
        width: 0;
    }
    to {
        width: 6rem;
    }
}

@keyframes expandWidthLong {
    from {
        width: 0;
    }
    to {
        width: 12rem;
    }
}

.floating {
    animation: float 3s ease-in-out infinite;
}

.animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s ease-out;
}

.animate-on-scroll.animated {
    opacity: 1;
    transform: translateY(0);
}
`;


const TeamSection = () => {
    const sectionRef = useRef(null);
    const [shouldAnimate, setShouldAnimate] = useState(true);
    const [isInView, setIsInView] = useState(false);

    // Add animation styles to document
    useEffect(() => {
        const styleSheet = document.createElement("style");
        styleSheet.innerText = animationStyles;
        document.head.appendChild(styleSheet);

        return () => {
            document.head.removeChild(styleSheet);
        };
    }, []);

    // Reset animations when section comes into view
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    // Reset animations every time section comes into view
                    setShouldAnimate(true);
                    
                    // Reset animations after they complete to allow re-triggering
                    const timer = setTimeout(() => {
                        setShouldAnimate(false);
                    }, 2000); // Wait for all animations to complete
                    
                    return () => clearTimeout(timer);
                } else {
                    setIsInView(false);
                }
            },
            { 
                threshold: 0.3,
                rootMargin: '-50px 0px -50px 0px' // Trigger when 50px into view
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    // Additional: Reset animations when URL hash changes to #about
    useEffect(() => {
        const handleHashChange = () => {
            if (window.location.hash === '#about') {
                // Small delay to ensure section is in view
                setTimeout(() => {
                    setShouldAnimate(true);
                    setTimeout(() => setShouldAnimate(false), 2000);
                }, 100);
            }
        };

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    // Additional: Reset animations on page load if already at #about
    useEffect(() => {
        if (window.location.hash === '#about') {
            const timer = setTimeout(() => {
                setShouldAnimate(true);
                setTimeout(() => setShouldAnimate(false), 2000);
            }, 500);
            return () => clearTimeout(timer);
        }
    }, []);

    const TeamCard = ({ member, index }) => (
        <StaggerItem 
            index={index} 
            className="w-1/2 md:w-1/3 p-2" 
            shouldAnimate={shouldAnimate && isInView}
        >
            <div className="bg-white rounded-xl shadow-lg p-3 sm:p-4 text-center border border-gray-100 hover:shadow-xl transition-all duration-500 ease-out transform hover:-translate-y-2 hover:scale-105 group">
                {/* Image Container with Fallback */}
                <div className="relative mb-3">
                    {/* Dito na-fix ang image source, dahil ang member.imgSrc ay imported variable na */}
                    <img 
                        src={member.imgSrc} 
                        alt={member.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto object-cover border-2 border-emerald-500 group-hover:border-emerald-600 transition-all duration-300 floating"
                        onError={(e) => {
                            e.target.style.display = 'none';
                            const fallback = e.target.nextSibling;
                            if (fallback) fallback.style.display = 'flex';
                        }}
                    />
                    {/* Fallback Avatar */}
                    <div 
                        className="hidden w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 border-2 border-emerald-600 items-center justify-center text-white font-bold text-lg mx-auto floating"
                        style={{ display: 'none' }}
                    >
                        {member.name.charAt(0)}
                    </div>
                </div>
                
                <h6 className="text-base font-bold text-gray-800 uppercase mb-0.5 transition-colors duration-300 group-hover:text-emerald-700">
                    {member.name}
                </h6>
                <p className="text-xs text-gray-500 mb-0 transition-colors duration-300 group-hover:text-gray-700">
                    {member.role}
                </p>
            </div>
        </StaggerItem>
    );

    return (
        <section id="about" ref={sectionRef} className="w-full py-16 bg-green-900 bg-opacity-90">
            {/* Tinanggal ang <style> tag dito, dahil inilipat na sa useEffect sa itaas */}
            
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Title Section */}
                <SlideUp delay={200} shouldAnimate={shouldAnimate && isInView}>
                    <h2 className="text-4xl font-extrabold text-white text-center mb-4">
                        Our Development Team
                    </h2>
                </SlideUp>
                
                <div className="flex flex-col items-center pb-7"> 
                    {/* First Line */}
                    <div 
                        className="border-b-2 border-white mb-1.5"
                        style={{ 
                            width: shouldAnimate && isInView ? '0' : '6rem',
                            animation: shouldAnimate && isInView ? 'expandWidthShort 0.8s ease-out 400ms forwards' : 'none'
                        }}
                    ></div> 
                    
                    {/* Second Line */}
                    <div 
                        className="border-b-2 border-white"
                        style={{ 
                            width: shouldAnimate && isInView ? '0' : '12rem',
                            animation: shouldAnimate && isInView ? 'expandWidthLong 0.8s ease-out 600ms forwards' : 'none'
                        }}
                    ></div> 
                </div>
                
                {/* Developer Team */}
                <div className="mb-12">
                    <FadeIn delay={600} shouldAnimate={shouldAnimate && isInView}>
                        <h3 className="text-2xl font-bold text-white text-center mb-8">
                            Development Team
                        </h3>
                    </FadeIn>
                    
                    <div className="flex flex-wrap justify-center -m-2 max-w-4xl mx-auto">
                        {teamMembers
                            .filter(member => member.group === 'dev')
                            .map((member, index) => (
                                <TeamCard key={index} member={member} index={index} />
                            ))}
                    </div>
                </div>

                {/* Research Team */}
                <div>
                    <FadeIn delay={800} shouldAnimate={shouldAnimate && isInView}>
                        <h3 className="text-2xl font-bold text-white text-center mb-8">
                            Research Team
                        </h3>
                    </FadeIn>
                    
                    <div className="flex flex-wrap justify-center -m-2 max-w-4xl mx-auto">
                        {teamMembers
                            .filter(member => member.group === 'research')
                            .map((member, index) => (
                                <TeamCard 
                                    key={index} 
                                    member={member} 
                                    index={index + teamMembers.filter(m => m.group === 'dev').length} 
                                />
                            ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TeamSection;