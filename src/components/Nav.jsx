import { useState, useEffect } from "react";
import { hamburger } from "../assets/icons"; 
import { logo } from "../assets/images";
import { navLinks } from "../constants";

const Nav = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState(''); 

    const HEADER_TAILWIND_CLASS = 'h-16'; 
    const MOBILE_MENU_TOP_CLASS = 'top-[64px]'; 
    const MOBILE_MENU_HEIGHT_CLASS = 'h-[calc(100vh-64px)]'; 

    // Function to handle smooth scrolling
    const handleSmoothScroll = (href) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    // Function to handle link click
    const handleLinkClick = (href, event) => {
        event.preventDefault();
        setActiveLink(href);
        setMenuOpen(false);
        handleSmoothScroll(href);
    };

    // Improved function to update active link based on scroll position
    const updateActiveLink = () => {
        const sections = navLinks.map(link => document.querySelector(link.href));
        const scrollPos = window.scrollY + 100; // Offset for header height

        let currentActive = '';
        
        sections.forEach(section => {
            if (section) {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionBottom = sectionTop + sectionHeight;
                
                // More accurate detection with buffer
                if (scrollPos >= sectionTop - 150 && scrollPos < sectionBottom - 150) {
                    currentActive = `#${section.id}`;
                }
            }
        });

        // Fallback: if no section detected and we're near bottom, assume contact section
        if (!currentActive && (window.innerHeight + window.scrollY) >= document.body.offsetHeight - 200) {
            const contactSection = document.querySelector('#contact-us');
            if (contactSection) {
                currentActive = '#contact-us';
            }
        }

        // Fallback to home if at top of page
        if (scrollPos < 100) {
            currentActive = '#home';
        }

        setActiveLink(currentActive);
    };

    // Set up scroll event listener
    useEffect(() => {
        // Initial update
        updateActiveLink();

        // Update on scroll with throttling
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    updateActiveLink();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll);
        
        // Cleanup
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Set initial active link on component mount
    useEffect(() => {
        const currentHash = window.location.hash || '#home';
        setActiveLink(currentHash);
        
        // Add resize listener to update on layout changes
        window.addEventListener('resize', updateActiveLink);
        return () => window.removeEventListener('resize', updateActiveLink);
    }, []);

    return (
        <header className={`padding-x sticky top-0 z-50 w-full bg-[#125648] ${HEADER_TAILWIND_CLASS}`}>
            <nav className="flex justify-between items-center max-container h-full">
                {/* Logo */}
                <a 
                    href="#home" 
                    onClick={(e) => handleLinkClick('#home', e)}
                    className="cursor-pointer"
                > 
                    <img
                        src={logo}
                        alt="logo"
                        width={60}
                        height={60} 
                        className="w-[60px] h-[60px]" 
                    />
                </a>

                {/* Desktop Navigation */}
                <ul className="flex-1 flex justify-center items-center gap-16 max-lg:hidden">
                    {navLinks.map((item) => (
                        <li key={item.label}>
                            <a
                                href={item.href}
                                onClick={(e) => handleLinkClick(item.href, e)}
                                className="font-montserrat leading-normal text-lg transition duration-300 relative pb-1 group text-white cursor-pointer"
                            >
                                {item.label}
                                
                                {/* Animated Underline */}
                                <span 
                                    className={`
                                        absolute bottom-0 left-0 h-[2px] bg-white transition-all duration-300
                                        ${activeLink === item.href 
                                            ? 'w-full' 
                                            : 'w-0 group-hover:w-full group-hover:bg-gray-300'
                                        }
                                    `}
                                ></span>
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Hamburger Button */}
                <div className="hidden max-lg:block z-50">
                    <button onClick={() => setMenuOpen(!menuOpen)}>
                        <img src={hamburger} alt="hamburger icon" width={25} height={25} className="invert"/> 
                    </button>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <ul 
                        className={`fixed ${MOBILE_MENU_TOP_CLASS} right-0 left-0 
                                  ${MOBILE_MENU_HEIGHT_CLASS} bg-[#125648] 
                                  p-8 w-full shadow-2xl z-40 lg:hidden overflow-y-auto`}
                    >
                        {navLinks.map((item) => (
                            <li key={item.label} className="mb-2">
                                <a
                                    href={item.href}
                                    onClick={(e) => handleLinkClick(item.href, e)}
                                    className={`
                                        block text-xl py-3 px-2 transition rounded-lg text-white font-semibold 
                                        cursor-pointer
                                        ${activeLink === item.href 
                                            ? 'bg-emerald-700 border-l-4 border-white' 
                                            : 'hover:bg-emerald-700'
                                        }
                                    `}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </nav>
        </header>
    );
};

export default Nav;