export interface Highlight {
    icon_name: string; // Refers to lucide-react icon names roughly
    title: string;
    description: string;
}

export interface ItineraryStep {
    time: string;
    title: string;
    description: string;
}

export interface ExperienceDetailMock {
    id: string;
    gallery: string[];
    story: string[];
    highlights: Highlight[];
    itinerary: ItineraryStep[];
    moments: { imageUrl: string; username: string }[];
}

export const MOCK_EXPERIENCE_DETAILS: Record<string, ExperienceDetailMock> = {
    // We map a generic set of details to any ID for now, but we can customize later.
    // Assuming '1' is the Authentic Village Trek from the mockups
    "1": {
        id: "1",
        gallery: [
            "https://images.unsplash.com/photo-1611434759085-618bec164b64?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Large hero
            "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=1989&auto=format&fit=crop", // Flags
            "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=2070&auto=format&fit=crop", // Hiker
            "https://images.unsplash.com/photo-1763809677492-b5b23388badc?q=80&w=1274&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Local woman
            "https://images.unsplash.com/photo-1663319107555-eefaf1fa26d9?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"  // Texture/Architecture
        ],
        story: [
            "Leave the chaotic hum of the city behind and step into a world time forgot. Our guide, Tenzing, a third-generation resident of the valley, will lead you through ancient pathways, hidden groves, and welcoming farmhouses where time seems to stand still.",
            "This isn't just a hike; it's a passage into the living history of the region. You'll witness the daily rhythms of village life, from the morning milking of buffaloes to the evening prayers at the local shrine. The trail itself is a gentle meandering route used by locals for centuries to trade goods and stories.",
            "As we ascend the gentle slopes, the panorama unfolds to reveal terraced fields glowing in the sun and distant snow-capped peaks standing guard over the valley. Lunch is served in a traditional stone home, prepared with ingredients harvested just hours before from the garden outside."
        ],
        highlights: [
            {
                icon_name: 'ScenicTrail', // Will map to Map/Mountain
                title: 'Scenic Trail',
                description: '4-hour moderate hike through preserved forests and rice terraces.'
            },
            {
                icon_name: 'FarmLunch', // Will map to Utensils
                title: 'Farm Lunch',
                description: 'Organic meal cooked by a local family in their ancestral home.'
            },
            {
                icon_name: 'CulturalDive', // Will map to Landmark/Castle
                title: 'Cultural Dive',
                description: 'Visit a 400-year-old monastery and receive a traditional blessing.'
            },
            {
                icon_name: 'SmallGroup', // Will map to Users
                title: 'Small Group',
                description: 'Max 8 people to ensure an intimate and respectful experience.'
            }
        ],
        itinerary: [
            {
                time: '08:00 AM',
                title: 'Pickup & Morning Brew',
                description: 'We pick you up from your hotel in a private 4WD. First stop: a local coffee plantation for a fresh brew overlooking the valley.'
            },
            {
                time: '10:30 AM',
                title: 'The Hidden Path Begins',
                description: 'Arrival at the trail head. We begin our descent into the lush "Hidden Valley" through pine forests.'
            },
            {
                time: '01:00 PM',
                title: 'Farmhouse Feast',
                description: 'Enjoy a traditional Thali meal. Learn how to make local pickles from the host grandmother.'
            },
            {
                time: '04:00 PM',
                title: 'Return Journey',
                description: 'A short drive back to the city, arriving just in time for your evening plans.'
            }
        ],
        moments: [
            { imageUrl: 'https://images.unsplash.com/photo-1544717302-de2939b7ef71?q=80&w=2070&auto=format&fit=crop', username: '@sarah_walks' },
            { imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=2072&auto=format&fit=crop', username: '@foodie_nomad' },
            { imageUrl: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=2038&auto=format&fit=crop', username: '@the_wander_bros' },
            { imageUrl: 'https://images.unsplash.com/photo-1763194993160-ab4a9c4b34fb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', username: '@sunset_chaser' }
        ]
    }
};

// Fallback for any other ID
export function getMockExperienceDetails(id: string): ExperienceDetailMock {
    return MOCK_EXPERIENCE_DETAILS[id] || {
        ...MOCK_EXPERIENCE_DETAILS["1"], // Return default mock if ID not found for demo purposes
        id: id
    };
}
