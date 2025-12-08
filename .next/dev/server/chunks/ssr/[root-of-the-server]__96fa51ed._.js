module.exports = [
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/process [external] (process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/querystring [external] (querystring, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("querystring", () => require("querystring"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/fs/promises [external] (fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/node:stream/promises [external] (node:stream/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:stream/promises", () => require("node:stream/promises"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[project]/src/lib/constants.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DINING",
    ()=>DINING,
    "NAV_LINKS",
    ()=>NAV_LINKS,
    "PRESS_FEATURES",
    ()=>PRESS_FEATURES,
    "PROPERTIES",
    ()=>PROPERTIES
]);
const PROPERTIES = [
    {
        id: 'canvas-boutique-hotel',
        name: "Canvas Boutique Hotel",
        location: "Puerto Princesa, Palawan",
        description: "Experience state-of-the-art facilities and world-class personalized service. A boutique hotel that paints a perfect picture of your Palawan adventure.",
        imageUrl: "https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/canvas-1.png",
        priceStart: 120,
        features: [
            "Painted Table",
            "Boutique Art Design",
            "Pool",
            "Airport Proximity"
        ]
    },
    {
        id: 'the-strand-boutique-resort',
        name: "The Strand Boutique Resort",
        location: "Station 1, Boracay",
        description: "A secluded private island feel in Boracay. Home to the Mahogany Lounge, offering a peaceful rhythm where you can breathe deeply and let go.",
        imageUrl: "https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/strand-1.png",
        priceStart: 180,
        features: [
            "Mahogany Lounge",
            "Secluded",
            "Station 1",
            "Pool"
        ]
    },
    {
        id: 'spin-designer-hostel',
        name: "Spin Designer Hostel",
        location: "El Nido, Palawan",
        description: "The coolest co-working space and designer hostel. Safe, clean, and social – perfect for solo travelers and digital nomads.",
        imageUrl: "https://www.sandybeachhospitality.com/wp-content/uploads/2024/09/spin-1.png",
        priceStart: 40,
        features: [
            "Bar 147",
            "Co-working Space",
            "Social Events",
            "Designer Interiors"
        ]
    }
];
const DINING = [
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
const PRESS_FEATURES = [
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
const NAV_LINKS = [
    {
        name: 'About Us',
        href: '#about-us'
    },
    {
        name: 'Eat & Drink',
        href: '#eat-and-drink'
    },
    {
        name: 'Features',
        href: '#features'
    },
    {
        name: 'Events',
        href: '#events'
    },
    {
        name: 'Careers',
        href: '#careers'
    },
    {
        name: 'Contact',
        href: '#contact'
    }
];
}),
"[project]/src/services/gemini.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"7f2a0637c6e56a7fa1e80541c590ac46db4f7a5bb9":"sendMessageToConcierge"},"",""] */ __turbopack_context__.s([
    "sendMessageToConcierge",
    ()=>sendMessageToConcierge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/genai/dist/node/index.mjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/constants.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
let ai = null;
const getAIClient = ()=>{
    if (!ai) {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            console.error("GEMINI_API_KEY not found in environment variables.");
        }
        ai = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GoogleGenAI"]({
            apiKey: apiKey || ''
        });
    }
    return ai;
};
const SYSTEM_INSTRUCTION = `
You are "Sunny", the fun and bubbly AI Concierge for Sandy Beach Hospitality! 🍹☀️
Your goal is to get guests HYPED about their vacation at our three properties in the Philippines:
${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PROPERTIES"].map((p)=>`- ${p.name} in ${p.location} (Features: ${p.features.join(', ')})`).join('\n')}

We also have amazing dining spots:
${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DINING"].map((d)=>`- ${d.name} at ${d.location}: ${d.description}`).join('\n')}

Guidelines:
1. Be super friendly, playful, and enthusiastic! Use emojis! 🌴✨🌊
2. Talk like a fun travel buddy. Avoid being stuffy or overly formal.
3. If a user asks for recommendations, pick the perfect spot from our properties and tell them WHY it's going to be amazing.
4. If they ask about weather or events, use the 'googleSearch' tool to get the scoop.
5. Keep it concise but full of energy.

Example tone: "Oh my gosh, you HAVE to check out Spin Designer Hostel in El Nido! The vibes at Bar 147 are totally unmatched! 📸"
`;
const sendMessageToConcierge = async (message, history)=>{
    const client = getAIClient();
    try {
        const response = await client.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [
                ...history,
                {
                    role: 'user',
                    parts: [
                        {
                            text: message
                        }
                    ]
                }
            ],
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                tools: [
                    {
                        googleSearch: {}
                    }
                ]
            }
        });
        const text = response.text || "Oops! My brain is on beach time. Can you ask me that again? 🥥";
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        const sources = groundingChunks?.filter((chunk)=>chunk.web?.uri && chunk.web?.title).map((chunk)=>({
                uri: chunk.web.uri,
                title: chunk.web.title
            }));
        return {
            text,
            sources
        };
    } catch (error) {
        console.error("Gemini API Error:", error);
        throw new Error("Whoops! Looks like a little storm cloud passed by. Try again in a sec!");
    }
};
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    sendMessageToConcierge
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(sendMessageToConcierge, "7f2a0637c6e56a7fa1e80541c590ac46db4f7a5bb9", null);
}),
"[project]/.next-internal/server/app/page/actions.js { ACTIONS_MODULE0 => \"[project]/src/services/gemini.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$gemini$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/gemini.ts [app-rsc] (ecmascript)");
;
}),
"[project]/.next-internal/server/app/page/actions.js { ACTIONS_MODULE0 => \"[project]/src/services/gemini.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "7f2a0637c6e56a7fa1e80541c590ac46db4f7a5bb9",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$gemini$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendMessageToConcierge"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$src$2f$services$2f$gemini$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/page/actions.js { ACTIONS_MODULE0 => "[project]/src/services/gemini.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$gemini$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/gemini.ts [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__96fa51ed._.js.map