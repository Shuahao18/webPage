import React, { useEffect, useState, useRef } from "react";
import { db } from "../Firebase";
import {
    collection,
    query,
    orderBy,
    onSnapshot,
} from "firebase/firestore";
import { Users, Mail, Phone, Crown, Shield, Star, MoreVertical } from 'lucide-react';

// Simple Transition Components (Kept as is)
const FadeIn = ({ children, delay = 0, className = "" }) => (
    <div 
        className={`opacity-0 ${className}`}
        style={{
            animation: `fadeInUp 0.6s ease-out ${delay}ms forwards`
        }}
    >
        {children}
    </div>
);

const StaggerItem = ({ children, index, className = "" }) => (
    <div 
        className={`opacity-0 transform translate-y-4 ${className}`}
        style={{
            animation: `fadeInUp 0.5s ease-out ${index * 100}ms forwards`
        }}
    >
        {children}
    </div>
);

// CSS Animations ONLY (ADDED JIGGLE and PULSE)
const animationStyles = `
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

@keyframes fadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

/* NEW ANIMATION 1: Jiggle for hover effects */
@keyframes jiggle {
    0%, 100% {
        transform: rotate(0deg);
    }
    20% {
        transform: rotate(-1deg);
    }
    40% {
        transform: rotate(1deg);
    }
    60% {
        transform: rotate(-1deg);
    }
    80% {
        transform: rotate(1deg);
    }
}

.jiggle-hover:hover {
    animation: jiggle 0.4s ease-in-out;
}

/* NEW ANIMATION 2: Pulse for loading state */
@keyframes pulseAnimation {
    0% {
        box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); /* Tailwind green-500 equivalent */
    }
    70% {
        box-shadow: 0 0 0 10px rgba(16, 185, 129, 0);
    }
    100% {
        box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
    }
}

.animate-pulse-light {
    animation: pulseAnimation 2s infinite;
}
`;

// Tab to collection mapping (Kept as is)
const TABS = [
    { display: "Executive Officers", collection: "elected_officials", icon: Crown },
    { display: "Board of Directors", collection: "board_of_directors", icon: Shield },
    { display: "Committee Officers", collection: "committee_officers", icon: Users },
];

// Position order mapping (Kept as is)
const ROLE_ORDER = {
    "President": 1,
    "Vice President": 2,
    "Secretary": 3,
    "Treasurer": 4,
    "Board Member": 5,
    "Director": 5,
    "Member": 6
};

// Role color mapping (Kept as is)
const ROLE_COLORS = {
    "President": "from-green-600 to-emerald-600",
    "Vice President": "from-green-500 to-emerald-500", 
    "Secretary": "from-green-400 to-emerald-400",
    "Treasurer": "from-green-500 to-teal-500",
    "Board Member": "from-emerald-500 to-green-500",
    "Director": "from-teal-500 to-green-500",
    "Member": "from-gray-500 to-slate-500"
};

// Official Card Component (Kept as is, using StaggerItem)
const OfficialCard = ({ official, index }) => {
    const displayRole = official.role || "Member";
    const displayPhoto = official.photoURL || "/default-profile.png";
    const roleColor = ROLE_COLORS[displayRole] || "from-green-500 to-emerald-500";
    
    const handleImageError = (e) => { 
        e.currentTarget.style.display = 'none'; 
        const parent = e.currentTarget.parentElement;
        if (parent) {
            parent.innerHTML = `
                <div class="w-full h-full flex items-center justify-center text-gray-400 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                </div>
            `;
        }
    };

    return (
        <StaggerItem index={index} className="w-full">
            <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-100">
                {/* Profile Image */}
                <div className="relative pt-6 px-6">
                    <div className="w-20 h-20 mx-auto rounded-2xl border-4 border-white shadow-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                        <img
                            src={displayPhoto}
                            alt={`${official.name} - ${displayRole}`}
                            className="w-full h-full object-cover"
                            onError={handleImageError}
                        />
                    </div>
                    
                    {/* Options Button */}
                    <div className="absolute top-4 ">
                        <button 
                            className="text-gray-400 hover:text-gray-600 bg-white/80 p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 backdrop-blur-sm shadow-sm"
                            aria-label="View official options"
                        >
                            <MoreVertical className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-6 pt-4">
                    {/* Name and Role */}
                    <div className="text-center mb-4">
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                            {official.name}
                        </h3>
                        <div className={`inline-block bg-gradient-to-r ${roleColor} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                            {displayRole}
                        </div>
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-2">
                        {official.email && (
                            <div className="flex items-center space-x-3 text-gray-600 hover:text-green-600 transition-colors p-2 rounded-lg hover:bg-green-50">
                                <Mail className="w-4 h-4 flex-shrink-0" />
                                <span className="text-sm truncate">{official.email}</span>
                            </div>
                        )}
                        
                        {official.contactNo && (
                            <div className="flex items-center space-x-3 text-gray-600 hover:text-green-600 transition-colors p-2 rounded-lg hover:bg-green-50">
                                <Phone className="w-4 h-4 flex-shrink-0" />
                                <span className="text-sm">{official.contactNo}</span>
                            </div>
                        )}
                    </div>

                    {/* Additional Info */}
                    {(official.termDuration || official.dateElected) && (
                        <div className="pt-3 mt-3 border-t border-gray-100">
                            {official.termDuration && (
                                <p className="text-xs text-gray-500 text-center">Term: {official.termDuration}</p>
                            )}
                            {official.dateElected && (
                                <p className="text-xs text-gray-500 text-center">Since: {official.dateElected}</p>
                            )}
                        </div>
                    )}
                </div>

                {/* Bottom Gradient Border */}
                <div className={`h-1 bg-gradient-to-r ${roleColor} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}></div>
            </div>
        </StaggerItem>
    );
};

// Sorting Function (Kept as is)
const sortOfficials = (officials) => {
    return officials.sort((a, b) => {
        const roleA = a.role || "";
        const roleB = b.role || "";
        
        const orderA = ROLE_ORDER[roleA] || 99;
        const orderB = ROLE_ORDER[roleB] || 99;
        
        if (orderA !== orderB) {
            return orderA - orderB;
        }
        
        return a.name.localeCompare(b.name);
    });
};

export default function HoaOfficialsPage() {
    const [officials, setOfficials] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState(TABS[0].display); 
    const [error, setError] = useState(null);

    const activeCollection = TABS.find(tab => tab.display === activeTab)?.collection;
    const ActiveTabIcon  = TABS.find(tab => tab.display === activeTab)?.icon;

    // Add animation styles to document (Kept as is)
    useEffect(() => {
        const styleSheet = document.createElement("style");
        styleSheet.innerText = animationStyles;
        document.head.appendChild(styleSheet);

        return () => {
            document.head.removeChild(styleSheet);
        };
    }, []);

    // Dynamic Data Fetching Logic (Kept as is)
    useEffect(() => {
        if (!activeCollection || !db) {
            console.error("Firebase Firestore is not initialized or collection name is missing.");
            setOfficials([]);
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        setError(null);

        const officialsColRef = collection(db, activeCollection);
        const officialsQuery = query(officialsColRef, orderBy("name"));

        const unsubscribeOfficials = onSnapshot(
            officialsQuery,
            (snapshot) => {
                const officialsList = [];
                
                snapshot.docs.forEach((doc) => {
                    const data = doc.data();
                    
                    // Check for multiple possible field names for role/position
                    const role = data.role || data.position || data.title || data.designation || 
                                     data.jobTitle || data.office || "Member";
                    
                    const official = {
                        id: doc.id,
                        name: data.name || data.displayName || data.fullName || "Name not available",
                        role: role,
                        photoURL: data.photoURL || data.avatar || data.imageUrl || data.profilePicture || undefined,
                        contactNo: data.contactNo || data.phone || data.contact || data.contactNumber || undefined,
                        email: data.email || undefined,
                        termDuration: data.termDuration || data.term || undefined,
                        dateElected: data.dateElected || data.electedDate || undefined,
                        authUid: data.authUid || data.uid || undefined,
                    };
                    
                    officialsList.push(official);
                });

                const sortedOfficials = sortOfficials(officialsList);
                setOfficials(sortedOfficials);
                setIsLoading(false);
            },
            (error) => {
                console.error(`Error fetching officials from ${activeCollection}:`, error);
                
                let errorMessage = `Failed to load ${activeTab}: ${error.message}`;
                
                if (error.code === 'permission-denied') {
                    errorMessage = `Firestore permission denied for collection: ${activeCollection}. Please check security rules.`;
                } else if (error.code === 'not-found') {
                    errorMessage = `Collection '${activeCollection}' not found. Please check if the collection exists in Firebase.`;
                } else if (error.code === 'failed-precondition') {
                    errorMessage = `No index exists for collection: ${activeCollection}. Please check Firebase indexes.`;
                }
                
                setError(errorMessage);
                setOfficials([]);
                setIsLoading(false);
            }
        );

        return () => unsubscribeOfficials();
    }, [activeCollection, activeTab]);

    return (
        <main id="officials" className="w-full bg-gradient-to-br from-green-50 to-emerald-50 min-h-screen pb-16">
            {/* Add Animation Styles */}
            <style>{animationStyles}</style>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Enhanced Header Section - WITH TRANSITIONS ONLY */}
                <div className="text-center mb-12 pt-8">
                    <FadeIn delay={200}>
                        <h1 className="text-4xl font-extrabold text-[#464646] pb-4">
                            Officials
                        </h1>
                    </FadeIn>
                    
                    <FadeIn delay={400}>
                        <div className="flex flex-col items-center pb-7"> 
                            <div className="w-12 border-b-2 border-accent mb-1.5 border-[#464646]"></div> 
                            <div className="w-24 border-b-2 border-[#464646]"></div> 
                        </div>
                    </FadeIn>

                    <FadeIn delay={600}>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                            Meet the dedicated team working to serve our community and make SMUM a better place for everyone.
                        </p>
                    </FadeIn>
                </div>

                {/* Error Display */}
                {error && (
                    <FadeIn delay={200}>
                        <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-2xl shadow-lg">
                            <div className="flex items-start space-x-3">
                                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-white text-sm font-bold">!</span>
                                </div>
                                <div>
                                    <p className="text-red-700 font-semibold text-lg">Error Loading Data</p>
                                    <p className="text-red-600 mt-1">{error}</p>
                                    <p className="text-red-600 text-sm mt-2">
                                        Current collection: <strong>{activeCollection}</strong>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                )}

                {/* Enhanced Tab Navigation - ADDED JIGGLE ON HOVER */}
                <div className="flex justify-center mb-12">
                    <FadeIn delay={800} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/60 p-2 inline-flex">
                        {TABS.map((tab) => {
                            const IconComponent = tab.icon;
                            const isActive = activeTab === tab.display;
                            
                            return (
                                <button
                                    key={tab.display}
                                    onClick={() => setActiveTab(tab.display)}
                                    // ADDED jiggle-hover CLASS HERE
                                    className={`
                                        jiggle-hover
                                        relative px-6 py-3 text-sm font-semibold transition-all duration-300 ease-in-out 
                                        rounded-xl flex items-center space-x-2
                                        ${isActive 
                                            ? "text-white bg-gradient-to-r from-green-600 to-emerald-600 shadow-lg" 
                                            : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                                        }
                                    `}
                                >
                                    <IconComponent className="w-4 h-4" />
                                    <span>{tab.display}</span>
                                    
                                    {isActive && (
                                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full"></div>
                                    )}
                                </button>
                            );
                        })}
                    </FadeIn>
                </div>
                
                {/* Loading State - ADDED PULSE ANIMATION */}
                {isLoading && (
                    <FadeIn delay={200}>
                        <div className="text-center py-20 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/60">
                            {/* ADDED animate-pulse-light CLASS HERE */}
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl mb-4 shadow-lg animate-pulse-light">
                                <svg className="w-8 h-8 text-white animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                            </div>
                            <p className="text-xl font-bold text-gray-700 mb-2">
                                Loading {activeTab}...
                            </p>
                            <p className="text-gray-500">
                                Please wait while we fetch the latest information
                            </p>
                        </div>
                    </FadeIn>
                )}

                {/* Content Area for Active Tab - WITH STAGGERED TRANSITIONS */}
                {!isLoading && (
                    <FadeIn delay={300}>
                        <div>
                            {/* Tab Header */}
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center space-x-3">
                                    {ActiveTabIcon  && (
                                        <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                                            <ActiveTabIcon  className="w-6 h-6 text-white" />
                                        </div>
                                    )}
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-900">{activeTab}</h2>
                                        <p className="text-gray-600">
                                            {officials.length} {officials.length === 1 ? 'member' : 'members'} serving the community
                                        </p>
                                    </div>
                                </div>
                                
                                {officials.length > 0 && (
                                    <div className="text-right">
                                        
                                    </div>
                                )}
                            </div>

                            {/* Officials Grid - WITH STAGGERED TRANSITIONS */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                {officials.length > 0 ? (
                                    officials.map((official, index) => (
                                        <OfficialCard key={official.id} official={official} index={index} />
                                    ))
                                ) : !error && (
                                    <div className="col-span-full text-center py-20 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/60">
                                        <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-3xl mb-4">
                                            <Users className="w-10 h-10 text-gray-400" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-700 mb-2">
                                            No Officials Found
                                        </h3>
                                        <p className="text-gray-500 max-w-md mx-auto">
                                            There are no officials currently listed for the {activeTab}. 
                                            Please check back later or contact administration.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </FadeIn>
                )}
            </div>
        </main>
    );
}