import React, { useEffect, useState, useRef } from 'react';
import { Download } from 'lucide-react'; 
import Phone1Image from '../assets/images/phone1.png';
import Phone2Image from '../assets/images/phone2.png';
// IMPORTANT: Assuming 'src/assets/images/phone1.png' and 'src/assets/images/phone2.png'
// are the correct paths for the phone mockups as seen in the screenshot.

// DIFFERENT Transition Components (Kept as is)
const BounceIn = ({ children, delay = 0, className = "" }) => (
    <div 
        className={`opacity-0 scale-50 ${className}`}
        style={{
            animation: `bounceIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) ${delay}ms forwards`
        }}
    >
        {children}
    </div>
);

const FlipIn = ({ children, delay = 0, className = "" }) => (
    <div 
        className={`opacity-0 ${className}`}
        style={{
            animation: `flipIn 0.8s ease-out ${delay}ms forwards`
        }}
    >
        {children}
    </div>
);

const ZoomIn = ({ children, delay = 0, className = "" }) => (
    <div 
        className={`opacity-0 scale-75 ${className}`}
        style={{
            animation: `zoomIn 0.7s ease-out ${delay}ms forwards`
        }}
    >
        {children}
    </div>
);

const RollIn = ({ children, delay = 0, className = "" }) => (
    <div 
        className={`opacity-0 ${className}`}
        style={{
            animation: `rollIn 0.9s ease-out ${delay}ms forwards`
        }}
    >
        {children}
    </div>
);

const LightSpeedIn = ({ children, delay = 0, className = "" }) => (
    <div 
        className={`opacity-0 ${className}`}
        style={{
            animation: `lightSpeedIn 0.8s ease-out ${delay}ms forwards`
        }}
    >
        {children}
    </div>
);

// DIFFERENT CSS Animations (Kept as is)
const animationStyles = `
@keyframes bounceIn {
    0% {
        opacity: 0;
        transform: scale(0.3);
    }
    50% {
        opacity: 1;
        transform: scale(1.05);
    }
    70% {
        transform: scale(0.9);
    }
    100% {
        opacity: 1;
        transform: scale(1);
    }
}

@keyframes flipIn {
    0% {
        transform: perspective(400px) rotateY(90deg);
        opacity: 0;
    }
    40% {
        transform: perspective(400px) rotateY(-10deg);
    }
    70% {
        transform: perspective(400px) rotateY(10deg);
    }
    100% {
        transform: perspective(400px) rotateY(0deg);
        opacity: 1;
    }
}

@keyframes zoomIn {
    0% {
        opacity: 0;
        transform: scale3d(0.3, 0.3, 0.3);
    }
    50% {
        opacity: 1;
    }
    100% {
        opacity: 1;
        transform: scale3d(1, 1, 1);
    }
}

@keyframes rollIn {
    0% {
        opacity: 0;
        transform: translateX(-100%) rotate(-120deg);
    }
    100% {
        opacity: 1;
        transform: translateX(0px) rotate(0deg);
    }
}

@keyframes lightSpeedIn {
    0% {
        transform: translate3d(100%, 0, 0) skewX(-30deg);
        opacity: 0;
    }
    60% {
        transform: skewX(20deg);
        opacity: 1;
    }
    80% {
        transform: skewX(-5deg);
        opacity: 1;
    }
    100% {
        transform: none;
        opacity: 1;
    }
}

@keyframes swing {
    20% {
        transform: rotate3d(0, 0, 1, 15deg);
    }
    40% {
        transform: rotate3d(0, 0, 1, -10deg);
    }
    60% {
        transform: rotate3d(0, 0, 1, 5deg);
    }
    80% {
        transform: rotate3d(0, 0, 1, -5deg);
    }
    100% {
        transform: rotate3d(0, 0, 1, 0deg);
    }
}

@keyframes pulse {
    0% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.05);
    }
    100% {
        transform: scale(1);
    }
}

@keyframes wobble {
    0%, 100% {
        transform: translateX(0%);
    }
    15% {
        transform: translateX(-5px) rotate(-1deg);
    }
    30% {
        transform: translateX(4px) rotate(1deg);
    }
    45% {
        transform: translateX(-3px) rotate(-0.5deg);
    }
    60% {
        transform: translateX(2px) rotate(0.5deg);
    }
    75% {
        transform: translateX(-1px) rotate(0deg);
    }
}

.swing-hover:hover {
    animation: swing 0.6s ease-in-out;
}

.pulse-hover:hover {
    animation: pulse 0.6s ease-in-out;
}

.wobble-hover:hover {
    animation: wobble 0.6s ease-in-out;
}
`;

/**
 * Renders the Mobile Application section with EXACT SAME DESIGN + DIFFERENT TRANSITIONS.
 */
const MobileApplicationSection = () => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    // Add animation styles to document
    useEffect(() => {
        const styleSheet = document.createElement("style");
        styleSheet.innerText = animationStyles;
        document.head.appendChild(styleSheet);

        return () => {
            document.head.removeChild(styleSheet);
        };
    }, []);

    // Intersection Observer for scroll animations
    // UPDATED LOGIC: Reset isVisible when section leaves the viewport (entry.isIntersecting is false)
    // This allows the animation to replay when scrolling back down.
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                // Set isVisible to the intersection status. 
                // True when entering, False when leaving.
                setIsVisible(entry.isIntersecting); 
            },
            { threshold: 0.1 }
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

    // Placeholder colors to match the screenshot's accent (emerald) and secondary (light grey/black)
    const ACCENT_COLOR_CLASS = "border-emerald-500"; 
    const SECONDARY_COLOR_CLASS = "border-gray-500"; 
    const HEADER_BG_COLOR = "bg-[#253e2d]"; // Darker green/black for the header background
    const TEXT_COLOR = "text-white"; 

    return (
        <main id="links" ref={sectionRef} className="w-full mx-auto bg-gray-50 ">
            {/* Add Animation Styles */}
            <style>{animationStyles}</style>
            
            {/* Header Section - MATCHING DESIGN + BOUNCE IN TRANSITION */}
            <div className={`bg-gradient-to-br from-green-50 to-emerald-50 pt-8 pb-4 px-8 lg:px-24`}> 
                <div className="max-w-7xl mx-auto">
                    {/* Title: text-white - WITH BOUNCE IN */}
                    <BounceIn delay={1500} className={isVisible ? '' : 'invisible'}>
                        <h1 className={`text-4xl font-extrabold text-[#464646] pt-10`}>
                            Mobile Application
                        </h1>
                    </BounceIn>
                    
                    {/* Custom Divider: flex container for the lines - MATCHING DESIGN + BOUNCE IN */}
                    <BounceIn delay={1800} className={isVisible ? '' : 'invisible'}>
                        <div className="flex flex-col"> 
                            {/* Line 1: Main accent color */}
                            <div className={`w-12 border-b-4 ${ACCENT_COLOR_CLASS} mb-1`} style={{ borderColor: '#464646' }}></div> 
                            {/* Line 2: Secondary color */}
                            <div className={`w-24 border-b-4 ${SECONDARY_COLOR_CLASS}`} style={{ borderColor: '#464646'}}></div> 
                        </div>
                    </BounceIn>
                </div>
            </div>

            {/* Main Content Area: White Background, Two-Column Layout - MATCHING DESIGN */}
            <div className="bg-white py-12 px-8 lg:px-24">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-8 xl:gap-24 items-start">
                    
                    {/* Left Column: Text Content and Download Button - MATCHING DESIGN */}
                    {/* Changed lg:max-w-[50%] to lg:w-1/2 for clearer layout on large screens */}
                    <div className="lg:w-1/2 pt-28">
                        {/* Text Content - WITH FLIP IN TRANSITION */}
                        <FlipIn delay={2000} className={isVisible ? '' : 'invisible'}>
                            <p className="text-gray-700 text-lg leading-relaxed mb-10">
                                Download the official HOA Mobile Application to instantly connect with your community and stay informed about neighborhood events. Easily reserve shared amenities, report non-emergency issues, and quickly access important documents directly from your device. Use the app to boost engagement and enjoy a more active, convenient, and well-managed neighborhood experience today!
                            </p>
                        </FlipIn>

                        {/* Download Button - WITH ROLL IN TRANSITION */}
                        <RollIn delay={2500} className={isVisible ? '' : 'invisible'}>
                            {/* Added margin-bottom for spacing on mobile/vertical layout */}
                            <button 
                                className="flex items-center justify-center bg-white text-emerald-700 border-2 border-emerald-700 hover:bg-emerald-700 hover:text-white transition-colors duration-300 font-semibold py-3 px-6 rounded-lg shadow-lg pulse-hover mb-8"
                                aria-label="Download the mobile application"
                            >
                                <Download className="w-5 h-5 mr-2" />
                                Download now!
                            </button>
                        </RollIn>
                    </div>

                    {/* Right Column: Mobile Mockup Images - MATCHING DESIGN + TRANSITIONS */}
                    {/* Changed lg:max-w-[50%] to lg:w-1/2. Adjusted spacing and widths for a 'bigger image' feel. */}
                    <div className="lg:w-1/2 flex justify-center items-start w-full relative h-[400px] lg:h-[500px] xl:h-[550px]">
                        
                        {/* First Phone - WITH ZOOM IN TRANSITION */}
                        <ZoomIn delay={3000} className={isVisible ? 'absolute left-0 top-0 lg:top-8 w-1/2 max-w-sm' : 'invisible absolute left-0 top-0 lg:top-8 w-1/2 max-w-sm'}>
                            <img 
                            // ✨ Ang FIX ay DITO: Gamitin ang imported variable
                            src={Phone1Image} 
                            alt="Mobile Mockup Screen 1: Community Hub"
                            // Increased size by removing max-w-xs and using w-full in the container
                            className="w-full h-auto transform -rotate-6 shadow-2xl rounded-xl swing-hover transition-transform duration-300"
                            loading="lazy"
                        />
                        </ZoomIn>
                        
                        {/* Second Phone - WITH LIGHT SPEED IN TRANSITION */}
                        <LightSpeedIn delay={3500} className={isVisible ? 'absolute right-0 top-0 w-1/2 max-w-sm' : 'invisible absolute right-0 top-0 w-1/2 max-w-sm'}>
                            <img 
                             // ✨ Ang FIX ay DITO: Gamitin ang imported variable
                             src={Phone2Image} 
                             alt="Mobile Mockup Screen 1: Community Hub"
                             // Increased size by removing max-w-xs and using w-full in the container
                             className="w-full h-auto transform -rotate-6 shadow-2xl rounded-xl swing-hover transition-transform duration-300"
                             loading="lazy"
                         />
                        </LightSpeedIn>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default MobileApplicationSection;
