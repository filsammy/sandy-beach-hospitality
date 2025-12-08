/**
 * Application Constants
 * Centralized configuration for Sandy Beach Hospitality
 */

// ============================================
// TYPE DEFINITIONS
// ============================================

import { Property, Dining, PressFeature } from './types';

// ============================================
// PROPERTIES DATA
// ============================================

export const PROPERTIES: Property[] = [
    {
        id: 'canvas-boutique-hotel',
        name: "Canvas Boutique Hotel",
        location: "Puerto Princesa, Palawan",
        description: "Experience state-of-the-art facilities and world-class personalized service. A boutique hotel that paints a perfect picture of your Palawan adventure.",
        imageUrl: "https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/canvas-1.png",
        priceStart: 120,
        features: ["Painted Table", "Boutique Art Design", "Pool", "Airport Proximity"]
    },
    {
        id: 'the-strand-boutique-resort',
        name: "The Strand Boutique Resort",
        location: "Station 1, Boracay",
        description: "A secluded private island feel in Boracay. Home to the Mahogany Lounge, offering a peaceful rhythm where you can breathe deeply and let go.",
        imageUrl: "https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/strand-1.png",
        priceStart: 180,
        features: ["Mahogany Lounge", "Secluded", "Station 1", "Pool"]
    },
    {
        id: 'spin-designer-hostel',
        name: "Spin Designer Hostel",
        location: "El Nido, Palawan",
        description: "The coolest co-working space and designer hostel. Safe, clean, and social – perfect for solo travelers and digital nomads.",
        imageUrl: "https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/spin-1.png",
        priceStart: 40,
        features: ["Bar 147", "Co-working Space", "Social Events", "Designer Interiors"]
    }
];

// ============================================
// DINING DATA
// ============================================

export const DINING: Dining[] = [
    {
        name: "Bar 147",
        location: "Spin Designer Hostel",
        description: "The pool is ready, the drinks are chilled, and the vibes are on point!",
        imageUrl: "https://www.sandybeachhospitality.com/wp-content/uploads/2025/09/Bar-147-.png"
    },
    {
        name: "Painted Table",
        location: "Canvas Boutique Hotel",
        description: "Start your day with us where our breakfast is always a main event!",
        imageUrl: "https://www.sandybeachhospitality.com/wp-content/uploads/2025/09/Painted-Table-.png"
    },
    {
        name: "Mahogany Lounge",
        location: "The Strand Boutique Resort",
        description: "Work at your own pace with inspiring island vibes and fast Wi-Fi.",
        imageUrl: "https://www.sandybeachhospitality.com/wp-content/uploads/2025/09/Strand-.png"
    }
];

// ============================================
// PRESS FEATURES DATA
// ============================================

export const PRESS_FEATURES: PressFeature[] = [
    {
        title: "The 10 Coolest Co-Working Spaces in the Philippines",
        source: "thedigitalnomad.asia",
        image: "https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/1.jpg"
    },
    {
        title: "Looking for a Secluded Private Island Resort in Boracay?",
        source: "proudlyfilipino.com",
        image: "https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/2.jpg"
    },
    {
        title: "SPIN Designer Hostel El Nido: Our Best Hostel Experience",
        source: "thepoortraveler.net",
        image: "https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/3.jpg"
    },
    {
        title: "Member’s Benefit: The Strand Boutique Resort",
        source: "digitalnomads.world",
        image: "https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/4.jpg"
    }
];

// ============================================
// NAVIGATION
// ============================================

export const NAV_LINKS = [
    { name: 'About Us', href: '#about-us' },
    { name: 'Eat & Drink', href: '#eat-and-drink' },
    { name: 'Features', href: '#features' },
    { name: 'Events', href: '#events' },
    { name: 'Careers', href: '#careers' },
    { name: 'Contact', href: '#contact' },
];
