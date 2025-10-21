// Home.jsx
import LoveImage from '../assets/images/love.png';
import { useEffect, useState, useRef } from "react";
import { db } from "../Firebase"; 
import {
    collection,
    query,
    orderBy,
    where,
    limit,
    onSnapshot,
} from "firebase/firestore";
import { Clock, Briefcase, Bell, Calendar, Wrench, Shield, FileText, Users, ChevronLeft, ChevronRight, Download } from 'lucide-react'; 

// --- Animation Components ---
const SlideUp = ({ children, delay = 0, className = "" }) => (
    <div 
        className={`opacity-0 transform translate-y-8 transition-all duration-700 ease-out ${className}`}
        style={{
            animationDelay: `${delay}ms`,
            animation: `slideUp 0.7s ease-out ${delay}ms forwards`
        }}
    >
        {children}
    </div>
);

const SlideDown = ({ children, delay = 0, className = "" }) => (
    <div 
        className={`opacity-0 transform -translate-y-8 transition-all duration-700 ease-out ${className}`}
        style={{
            animationDelay: `${delay}ms`,
            animation: `slideDown 0.7s ease-out ${delay}ms forwards`
        }}
    >
        {children}
    </div>
);

const SlideLeft = ({ children, delay = 0, className = "" }) => (
    <div 
        className={`opacity-0 transform translate-x-8 transition-all duration-700 ease-out ${className}`}
        style={{
            animationDelay: `${delay}ms`,
            animation: `slideLeft 0.7s ease-out ${delay}ms forwards`
        }}
    >
        {children}
    </div>
);

const SlideRight = ({ children, delay = 0, className = "" }) => (
    <div 
        className={`opacity-0 transform -translate-x-8 transition-all duration-700 ease-out ${className}`}
        style={{
            animationDelay: `${delay}ms`,
            animation: `slideRight 0.7s ease-out ${delay}ms forwards`
        }}
    >
        {children}
    </div>
);

const FadeIn = ({ children, delay = 0, className = "" }) => (
    <div 
        className={`opacity-0 transition-all duration-700 ease-out ${className}`}
        style={{
            animationDelay: `${delay}ms`,
            animation: `fadeIn 0.7s ease-out ${delay}ms forwards`
        }}
    >
        {children}
    </div>
);

// --- CSS Animations ---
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

@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes slideLeft {
    from {
        opacity: 0;
        transform: translateX(20px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes slideRight {
    from {
        opacity: 0;
        transform: translateX(-20px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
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

@keyframes float {
    0%, 100% {
        transform: translateY(0px) rotate(-1deg);
    }
    50% {
        transform: translateY(-10px) rotate(1deg);
    }
}

.floating {
    animation: float 6s ease-in-out infinite;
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

.pulse-hover:hover {
    animation: pulse 0.6s ease-in-out;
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
`;

// --- Helper Functions ---
const calculateTimeAgo = (postDate) => {
    const now = new Date();
    const diffTime = Math.abs(now - postDate);
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));

    if (diffMinutes < 1) {
        return "Just now";
    } else if (diffHours < 1) {
        return `${diffMinutes}m ago`;
    } else if (diffHours < 24) {
        return `${diffHours}h ago`;
    } else if (diffHours < 48) {
        return "Yesterday";
    } else if (diffHours < 7 * 24) {
        return `${Math.floor(diffHours / 24)} days ago`;
    } else {
        return postDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
};

const MediaRenderer = ({ mediaUrl, mediaType }) => {
    if (!mediaUrl) return null;

    const type = mediaType ? mediaType.toLowerCase() : "";
    
    if (type === "image" || type === "img") {
        return (
            <div className="relative overflow-hidden rounded-xl my-4 border border-gray-100 shadow-sm">
                <img
                    src={mediaUrl}
                    alt="Post Media"
                    className="w-full h-auto max-h-80 object-cover bg-gray-50" 
                    loading="lazy"
                />
            </div>
        );
    }

    if (type === "video") {
        const mimeType = mediaUrl.includes("mp4") ? "video/mp4" : "video/webm";

        return (
            <div className="relative overflow-hidden rounded-xl shadow-inner my-4">
                <video controls className="w-full max-h-80 rounded-xl bg-gray-900">
                    <source src={mediaUrl} type={mimeType} />
                    Your browser does not support the video tag.
                </video>
            </div>
        );
    }

    return (
        <a
            href={mediaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center mt-4 px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors shadow-sm"
        >
            <FileText className="w-4 h-4 mr-2" />
            View Attachment ({mediaType || "File"})
        </a>
    );
};

const CategoryBadge = ({ category }) => {
    const getCategoryDetails = (cat) => {
        const details = {
            'Announcement': { color: 'blue', Icon: Bell },
            'Event': { color: 'purple', Icon: Calendar },
            'Maintenance': { color: 'amber', Icon: Wrench },
            'Security': { color: 'red', Icon: Shield },
            'General': { color: 'gray', Icon: Briefcase },
        };
        return details[cat] || details['General'];
    };

    const { color, Icon } = getCategoryDetails(category);
    
    const colorClasses = {
        blue: 'bg-blue-100 text-blue-800 border-blue-200',
        purple: 'bg-purple-100 text-purple-800 border-purple-200',
        amber: 'bg-amber-100 text-amber-800 border-amber-200',
        red: 'bg-red-100 text-red-800 border-red-200',
        gray: 'bg-gray-100 text-gray-800 border-gray-200'
    };

    return (
        <span className={`text-xs px-3 py-1 rounded-full font-semibold border inline-flex items-center ${colorClasses[color]}`}>
            <Icon className="w-3 h-3 mr-1" />
            {category || "General"}
        </span>
    );
};

// --- Swipeable Post Component ---
const SwipeablePost = ({ post, onNext, onPrev, currentPostIndex, totalPosts }) => {
    const [startX, setStartX] = useState(0);
    const postRef = useRef(null);

    const handleTouchStart = (e) => {
        setStartX(e.touches[0].clientX);
    };

    const handleTouchEnd = (e) => {
        const endX = e.changedTouches[0].clientX;
        const diff = startX - endX;
        const swipeThreshold = 50;

        if (diff > swipeThreshold) {
            onNext();
        } else if (diff < -swipeThreshold) {
            onPrev();
        }
    };

    return (
        <div
            ref={postRef}
            className="border border-gray-100 rounded-xl p-5 bg-white shadow-md hover:shadow-lg transition-all duration-300 animate-on-scroll"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            {/* Navigation Arrows */}
            {totalPosts > 1 && (
                <div className="flex justify-between items-center mb-4">
                    <button 
                        onClick={onPrev}
                        className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    
                    <div className="text-sm text-gray-500">
                        {currentPostIndex + 1} of {totalPosts}
                    </div>
                    
                    <button 
                        onClick={onNext}
                        className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            )}

            {/* Post Header */}
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                    {post.authorPhotoURL ? (
                        <img
                            src={post.authorPhotoURL}
                            alt={post.authorName || "Author"}
                            className="w-10 h-10 rounded-full object-cover border-2 border-green-500 shadow-sm"
                        />
                    ) : (
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-semibold text-sm shadow-md">
                            {post.authorName ? post.authorName[0].toUpperCase() : 'U'}
                        </div>
                    )}
                    <div className="flex flex-col">
                        <span className="font-semibold text-gray-900 text-sm">
                            {post.authorName || "Unknown Resident"}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center pt-0.5">
                            <Clock className="w-3 h-3 mr-1" />
                            {post.timeAgo}
                        </span>
                    </div>
                </div>
                
                <CategoryBadge category={post.category} />
            </div>
            
            {/* Media Content */}
            {post.mediaUrl && (
                <MediaRenderer
                    mediaUrl={post.mediaUrl}
                    mediaType={post.mediaType}
                />
            )}

            {/* Post Content */}
            <p className="text-gray-800 text-base leading-relaxed whitespace-pre-wrap">
                {post.content}
            </p>

            {/* Swipe Hint */}
            {totalPosts > 1 && (
                <div className="mt-4 pt-4 border-t border-gray-100 text-center">
                    <p className="text-xs text-gray-500">Swipe left/right to navigate posts</p>
                </div>
            )}
        </div>
    );
};

// --- Download Card Component ---
const DownloadCard = () => {
    return 
        
    
};

// --- Main Viewing Component ---
export default function Viewing() {
    const [posts, setPosts] = useState([]);
    const [currentPostIndex, setCurrentPostIndex] = useState(0);
    const [shouldAnimate, setShouldAnimate] = useState(false);

    // Add animation styles to document
    useEffect(() => {
        const styleSheet = document.createElement("style");
        styleSheet.innerText = animationStyles;
        document.head.appendChild(styleSheet);

        return () => {
            document.head.removeChild(styleSheet);
        };
    }, []);

    // Trigger animations when component mounts or when coming back to home
    useEffect(() => {
        setShouldAnimate(true);
        
        // Reset animation state when scrolling to top (coming back to home)
        const handleScroll = () => {
            if (window.scrollY < 100) {
                setShouldAnimate(true);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Scroll animation observer
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });

        return () => observer.disconnect();
    }, [posts]);

    useEffect(() => {
        const last24Hours = new Date();
        last24Hours.setHours(last24Hours.getHours() - 24);

        const q = query( 
            collection(db, "posts"),
            where("createdAt", ">=", last24Hours),
            orderBy("createdAt", "desc"),
            limit(12)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const postData = snapshot.docs.map((doc) => {
                const data = doc.data();
                let createdAt = "";
                let timeAgo = "";

                if (data.createdAt?.toDate) {
                    const postDate = data.createdAt.toDate();
                    createdAt = postDate.toLocaleString();
                    timeAgo = calculateTimeAgo(postDate);
                }

                return {
                    id: doc.id,
                    ...data,
                    authorPhotoURL: data.authorPhotoURL || null,
                    mediaType: data.mediaType || null,
                    createdAt,
                    timeAgo,
                };
            });

            setPosts(postData);
        }, (error) => {
            console.error("Error fetching posts:", error);
        });

        return () => unsubscribe();
    }, []);

    const nextPost = () => {
        setCurrentPostIndex((prevIndex) => 
            prevIndex === posts.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevPost = () => {
        setCurrentPostIndex((prevIndex) => 
            prevIndex === 0 ? posts.length - 1 : prevIndex - 1
        );
    };

    return (
        <main id="home" className="w-full bg-gray-50 min-h-screen ">
            {/* Add Animation Styles */}
            <style>{animationStyles}</style>
            
            {/* Hero Section with Animations */}
            <div className="bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="md:w-1/2 space-y-6">
                            <SlideUp delay={200}>
                                <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                                    SMUM HOA <span className="text-green-600">Community Hub</span>
                                </h2>
                            </SlideUp>
                            
                            <SlideDown delay={400}>
                                <div className="text-lg text-gray-600 space-y-4">
                                    <p className="leading-relaxed">
                                        Our platform keeps neighbors informed in real-time on all community events, announcements, and maintenance updates.
                                    </p>
                                    <p className="leading-relaxed">
                                        Together, we build a stronger, more connected neighborhood by sharing updates and addressing issues promptly.
                                    </p>
                                </div>
                            </SlideDown>
                            
                            <SlideRight delay={600}>
                                <div className="flex gap-4 pt-4">
                                    {/* UPDATED: Download Button instead of Post Update */}
                                    <button className="flex items-center justify-center bg-green-700 text-white border-2 border-green-600 hover:bg-white hover:text-green-700 transition-all duration-300 font-semibold py-3 px-6 rounded-lg shadow-lg pulse-hover transform hover:-translate-y-0.5">
                                        <Download className="w-5 h-5 mr-2" />                                                                              
                                        Download App
                                    </button>
                                    <button className="border border-gray-300 text-gray-700 hover:bg-gray-100 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105">
                                        View Directory
                                    </button>
                                </div>
                            </SlideRight>
                        </div>

                        <div className="md:w-1/2 flex justify-center py-6">
                            <SlideLeft delay={800}>
                                <div className="bg-white rounded-3xl shadow-2xl p-4 border border-gray-100 max-w-sm w-full floating">
                                   <img 
                                        // ✨ Dito ang FIX: Pinalitan ang string path ng imported variable
                                        src={LoveImage} 
                                        alt="SMUM HOA Community App Dashboard"
                                        className="rounded-xl w-full border border-gray-100 shadow-md"
                                        onError={(e) => {
                                            // Ang fallback SVG logic ay maaari pa ring gumana
                                            e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPHJlY3Qgd2lkdGg9IjQwMCIgaGVpZ2h0PSIzMDAiIHJ4PSIxMiIgZmlsbD0iI0Y3RjFGOCIvPgogIDxyZWN0IHg9IjMyIiB5PSIzMiIgd2lkdGg9IjMzNiIgaGVpZ2h0PSIyMzYiIHJ4PSI4IiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjRThFQUVEIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8Y2lyY2xlIGN4PSI2MCIgY3k9IjYwIiByPSI4IiBmaWxsPSIjNDZFNzUzIi8+CiAgPHJlY3QgeD0iODAiIHk9IjU2IiB3aWR0aD0iNjAiIGhlaWdodD0iOCIgcnh9IjQiIGZpbGw9IiNDMkMzQzciLz4KICA8cmVjdCB4PSIzMjAiIHk9IjYwIiB3aWR0aD0iNDgiIGhlaWdodD0iOCIgcnh9IjQiIGZpbGw9IiM0N0E5RDAiLz4KICA8cmVjdCB4PSI1MCIgeT0iOTAiIHdpZHRoPSIzMDAiIGhlaWdodD0iMTgwIiByeD0iNCIgZmlsbD0iI0VDRUYzIi8+CiAgPHRleHQgeD0iMjAwIiB5PSIyODAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM3RDhFQTkiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIj5BcHAgU2NyZWVuc2hvdCBQbGFjZWhvbGRlcjwvdGV4dD4KPC9zdmc+';
                                        }}
                                    />
                                </div>
                            </SlideLeft>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Post Feed Layout */}
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-gradient-to-br from-green-50 to-emerald-50">
                
                {/* MOBILE HOA OFFICIALS SECTION */}
                <div className="block lg:hidden mb-6">
                    <FadeIn delay={300}>
                        <section className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 animate-on-scroll">
                            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                <Users className="w-5 h-5 mr-2 text-green-600" />
                                HOA Officials
                            </h3>
                            <p className="text-gray-600 text-sm mb-4">
                                View the current board members, contact information, and their roles.
                            </p>
                            <a 
    // Ito ang nag-uugnay sa button sa section na may id="hoa-officials"
                                        href="#officials" 
                                        className="w-full text-center block bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                                    >
                                        View Full List &rarr;
                                    </a>
                        </section>
                    </FadeIn>
                </div>

                {/* Main Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Main Content: Post Feed */}
                    <div className="lg:col-span-2">
                        <SlideUp delay={400}>
                            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 animate-on-scroll">
                                {/* Feed Header */}
                                <div className="bg-[#464646] text-white p-6 border-b border-gray-700">
                                    <div className="flex justify-between items-center">
                                        <h2 className="text-2xl font-bold flex items-center">
                                            <Briefcase className="w-6 h-6 mr-3 text-green-400" />
                                            Community Updates
                                        </h2>
                                        <div className="bg-green-500 text-white text-sm px-3 py-1 rounded-full font-medium flex items-center shadow-md">
                                            <Clock className="w-3 h-3 mr-1" />
                                            Last 24 Hours
                                        </div>
                                    </div>
                                    <p className="text-gray-300 mt-2 text-sm">Real-time posts from the neighborhood community</p>
                                </div>

                                {/* Post Content */}
                                <div className="p-6">
                                    {posts.length === 0 ? (
                                        <FadeIn delay={500}>
                                            <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-200 text-gray-500 mb-4">
                                                    <Bell className="w-8 h-8" />
                                                </div>
                                                <h3 className="text-xl font-semibold text-gray-900 mb-2">Everything's Quiet</h3>
                                                <p className="text-gray-600 max-w-md mx-auto">
                                                    There haven't been any new community posts in the last 24 hours. Check back later or be the first to share an update!
                                                </p>
                                                {/* Additional Download Button in Empty State */}
                                                
                                            </div>
                                        </FadeIn>
                                    ) : (
                                        <SwipeablePost 
                                            post={posts[currentPostIndex]}
                                            onNext={nextPost}
                                            onPrev={prevPost}
                                            currentPostIndex={currentPostIndex}
                                            totalPosts={posts.length}
                                        />
                                    )}
                                </div>
                            </div>
                        </SlideUp>
                    </div>

                    {/* DESKTOP SIDEBAR */}
                    <div className="hidden lg:block lg:col-span-1">
                        <SlideRight delay={600}>
                            <div className="sticky top-24 space-y-8"> 
                                {/* Download Card - Similar to Google Play Games */}
                                <DownloadCard />
                                
                                {/* HOA Officials */}
                                <section className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 animate-on-scroll">
                                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                        <Users className="w-5 h-5 mr-2 text-green-600" />
                                        HOA Officials
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4">
                                        View the current board members, contact information, and their roles.
                                    </p>

                                     <a 
    // Ito ang nag-uugnay sa button sa section na may id="hoa-officials"
                                        href="#officials" 
                                        className="w-full text-center block bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                                    >
                                        View Full List &rarr;
                                    </a>
                                    
                                </section>
                            </div>
                        </SlideRight>
                    </div>
                </div>
            </div>
        </main>
    );
}