import React, { useEffect, useState } from "react";
import { db } from "../Firebase";
import {
    collection,
    query,
    orderBy,
    onSnapshot,
} from "firebase/firestore";

// Tab to collection mapping - FIXED COLLECTION NAMES
const TABS = [
    { display: "Executive officers", collection: "elected_officials" },
    { display: "Board of directors", collection: "executive_officers" },
    { display: "Committee officers", collection: "committee_officers" },
];

// Position order mapping
const ROLE_ORDER = {
    "President": 1,
    "Vice President": 2,
    "Secretary": 3,
    "Treasurer": 4,
    "Board Member": 5,
    "Director": 5,
    "Member": 6
};

// Official Card Component
const OfficialCard = ({ official }) => {
    const displayRole = official.role || "Member";
    const displayPhoto = official.photoURL || "/default-profile.png";
    
    const handleImageError = (e) => { 
        e.currentTarget.style.display = 'none'; 
        const parent = e.currentTarget.parentElement;
        if (parent) {
            parent.innerHTML = `
                <div class="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                </div>
            `;
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col relative transform hover:shadow-xl transition duration-300 ease-in-out">
            {/* Options Button (3 dots) */}
            <div className="absolute top-2 z-10">
                <button 
                    className="text-white bg-black/30 p-1 rounded-full hover:bg-black/50 transition"
                    aria-label="View official options"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                </button>
            </div>
            
            {/* Image Section */}
            <div className="w-full h-64 bg-gray-200 relative">
                <img
                    src={displayPhoto}
                    alt={`${official.name} - ${displayRole}`}
                    className="w-full h-full object-cover" 
                    onError={handleImageError}
                />
                
                {/* Green Footer part */}
                <div className="absolute bottom-0 left-0 w-full bg-green-700 text-white p-3 text-center">
                    <p className="text-xl font-bold truncate">{official.name}</p>
                    <p className="text-sm font-medium text-green-200">{displayRole}</p>
                </div>
            </div>
        </div>
    );
};

// Sorting Function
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

    // Dynamic Data Fetching Logic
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
        <div className="max-w-7xl mx-auto p-6 bg-white min-h-screen shadow-lg">
            
            {/* Main Title */}
            <h1 className="text-3xl font-extrabold text-gray-800 mb-8 pt-4">HOA Officials</h1>

            {/* Error Display */}
            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-700 font-semibold">Error: {error}</p>
                    <p className="text-red-600 text-sm mt-1">
                        Current collection: <strong>{activeCollection}</strong>
                    </p>
                    <p className="text-red-600 text-sm mt-1">
                        Please check if these collections exist in your Firebase:
                    </p>
                    <ul className="list-disc list-inside mt-1 text-red-600 text-sm">
                        {TABS.map(tab => (
                            <li key={tab.collection}>{tab.collection}</li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Centered Tab/Navigation Header */}
            <div className="flex justify-center border-b border-gray-200 mb-8 overflow-x-auto whitespace-nowrap">
                <div className="flex space-x-1">
                    {TABS.map((tab) => (
                        <button
                            key={tab.display}
                            onClick={() => setActiveTab(tab.display)}
                            className={`
                                px-6 py-3 text-sm font-medium transition duration-150 ease-in-out 
                                ${activeTab === tab.display 
                                    ? "text-green-700 border-b-2 border-green-700 bg-green-50/50" 
                                    : "text-gray-600 hover:text-green-600 hover:bg-gray-50"
                                }
                            `}
                        >
                            {tab.display}
                        </button>
                    ))}
                </div>
            </div>
            
            {/* Loading State */}
            {isLoading && (
                <div className="text-center py-12 col-span-full bg-gray-50 rounded-lg shadow-inner">
                    <svg className="w-10 h-10 mx-auto text-green-700 mb-3 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <p className="text-lg font-semibold text-gray-700">
                        Loading {activeTab}...
                    </p>
                </div>
            )}

            {/* Content Area for Active Tab */}
            {!isLoading && (
                <div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {officials.length > 0 ? (
                            officials.map((official) => (
                                <OfficialCard key={official.id} official={official} />
                            ))
                        ) : !error && (
                            <div className="text-center py-12 col-span-full bg-gray-50 rounded-lg shadow-inner">
                                <svg className="w-10 h-10 mx-auto text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                </svg>
                                <p className="text-xl font-semibold text-gray-700">
                                    No officials found for the {activeTab}.
                                </p>
                                <p className="text-gray-500 mt-2">
                                    The collection <strong>{activeCollection}</strong> exists but is empty.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}