/**
 * Application Constants
 * Centralized configuration for Sandy Beach Hospitality
 */

// ============================================
// TYPE DEFINITIONS
// ============================================

import { Property, Dining, PressFeature } from './types';

// ============================================
// ASSETS
// ============================================

export const HERO_SLIDES = [
    '/images/Spin-Models-9010-scaled.jpg',
    '/images/Copy-of-IMG_6244-scaled.jpg',
    '/images/CBH-4391-scaled.jpg',
    '/images/JPEG-SPIN-Day-31250.jpg',
    '/images/SBH-POOLS.png',
];

export const PLANE_TRACE = '/images/PLANE-TRACE-1024x576.png';
export const PAPER_TEAR_2 = '/images/PAPER-TEAR-2.png';
export const PAPER_TEAR_3 = '/images/PAPER-TEAR-3-1024x123.png';

// ============================================
// PROPERTIES DATA
// ============================================

export const PROPERTIES: Property[] = [
    {
        id: 'canvas-boutique-hotel',
        name: "Canvas Boutique Hotel",
        location: "Puerto Princesa, Palawan",
        description: "Experience state-of-the-art facilities and world-class personalized service. A boutique hotel that paints a perfect picture of your Palawan adventure.",
        imageUrl: "/images/canvas-1.png",
        priceStart: 120,
        features: ["Painted Table", "Boutique Art Design", "Pool", "Airport Proximity"]
    },
    {
        id: 'the-strand-boutique-resort',
        name: "The Strand Boutique Resort",
        location: "Station 1, Boracay",
        description: "A secluded private island feel in Boracay. Home to the Mahogany Lounge, offering a peaceful rhythm where you can breathe deeply and let go.",
        imageUrl: "/images/strand-1.png",
        priceStart: 180,
        features: ["Mahogany Lounge", "Secluded", "Station 1", "Pool"]
    },
    {
        id: 'spin-designer-hostel',
        name: "Spin Designer Hostel",
        location: "El Nido, Palawan",
        description: "The coolest co-working space and designer hostel. Safe, clean, and social – perfect for solo travelers and digital nomads.",
        imageUrl: "/images/spin-1.png",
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
        imageUrl: "/images/Bar-147--819x1024.png",
        link: "https://www.instagram.com/bar147ph/"
    },
    {
        name: "Painted Table",
        location: "Canvas Boutique Hotel",
        description: "Start your day with us where our breakfast is always a main event!",
        imageUrl: "/images/Painted-Table--819x1024.png",
        link: "https://www.instagram.com/paintedtablebycanvas/"
    },
    {
        name: "Mahogany Lounge",
        location: "The Strand Boutique Resort",
        description: "Work at your own pace with inspiring island vibes and fast Wi-Fi.",
        imageUrl: "/images/Strand-.png",
        link: "https://www.instagram.com/strandmahogany/"
    }
];

// ============================================
// PRESS FEATURES DATA
// ============================================

export const PRESS_FEATURES: PressFeature[] = [
    {
        title: "The 10 Coolest Co-Working Spaces in the Philippines",
        source: "thedigitalnomad.asia",
        image: "/images/1.jpg",
        url: "#"
    },
    {
        title: "Looking for a Secluded Private Island Resort in Boracay?",
        source: "proudlyfilipino.com",
        image: "/images/2.jpg",
        url: "#"
    },
    {
        title: "SPIN Designer Hostel El Nido: Our Best Hostel Experience",
        source: "thepoortraveler.net",
        image: "/images/3.jpg",
        url: "#"
    },
    {
        title: "Member’s Benefit: The Strand Boutique Resort",
        source: "digitalnomads.world",
        image: "/images/4.jpg",
        url: "#"
    }
];

// ============================================
// NAVIGATION
// ============================================

export const NAV_LINKS = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about-us' },
    { name: 'Eat & Drink', href: '#eat-and-drink' },
    { name: 'Features', href: '#features' },
    { name: 'Events', href: '#events' },
    { name: 'Careers', href: '#careers' },
    { name: 'Contact', href: '#contact' },
];

export const CONTACT_INFO = {
    email: "info@sandybeachhospitality.com",
    phone: ["+63-2-8772-6272 loc. 103", "+63-2-7000-4768"]
};

export const ADDRESS = {
    line1: "Sandy Beach Hospitality",
    line2: "Puerto Princesa, Palawan, Philippines" // Placeholder, need to verify
};

export const SOCIAL_LINKS = {
    facebook: "https://www.facebook.com/profile.php?id=61561543921265",
    instagram: "https://www.instagram.com/sbhph/",
    tiktok: "#" // Placeholder based on wireframe
};

