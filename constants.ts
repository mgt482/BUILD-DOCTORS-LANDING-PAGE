/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Product, JournalArticle } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 's1',
    name: 'Residential Roof Replacement',
    tagline: 'Protect your biggest investment.',
    description: 'Complete roof replacement using premium architectural shingles or metal systems. Engineered to withstand severe weather.',
    longDescription: 'Your roof is the first line of defense against the elements. At Build Doctors, we don\'t just slap on shingles; we install a complete roofing system. This includes ice and water shields, synthetic underlayment, and proper ventilation to ensure longevity. We work with top-tier manufacturers like GAF and Owens Corning to provide warranties that last a lifetime.',
    price: 0, // Represents "Free Quote"
    category: 'Roofing',
    imageUrl: 'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Lifetime Warranty Options', 'Class 4 Impact Resistance', 'Synthetic Underlayment']
  },
  {
    id: 's2',
    name: 'Storm Restoration',
    tagline: 'We speak insurance fluently.',
    description: 'Full-service storm damage repair. We handle the insurance claims process from inspection to final depreciation.',
    longDescription: 'Hail and wind can cause invisible damage that leads to massive leaks years later. Our "Doctors" are trained to identify collateral damage on gutters, siding, and roofs. We use the same software as insurance adjusters (Xactimate) to ensure your claim covers every necessary repair, minimizing your out-of-pocket costs.',
    price: 0,
    category: 'Restoration',
    imageUrl: 'https://images.unsplash.com/photo-1627690066806-76404e22986a?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1627690066806-76404e22986a?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1504198322253-cfa87a0ff25f?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Insurance Claim Assistance', 'Hail Damage Specialist', 'Emergency Tarping']
  },
  {
    id: 's3',
    name: 'Commercial Roofing',
    tagline: 'Scale and durability.',
    description: 'TPO, EPDM, and Flat Roof coating systems for commercial properties. Minimize downtime, maximize protection.',
    longDescription: 'Commercial roofs face unique challenges. Whether you need a full TPO replacement for a warehouse or a silicone coating restoration to extend the life of an existing roof, Build Doctors delivers on time and on budget. We focus on energy efficiency and leak-proof details around HVAC units and parapet walls.',
    price: 0,
    category: 'Commercial',
    imageUrl: 'https://images.unsplash.com/photo-1523732881443-48e93544b2b5?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1523732881443-48e93544b2b5?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['TPO & EPDM Systems', 'Liquid Applied Coatings', 'Maintenance Plans']
  },
  {
    id: 's4',
    name: 'Siding & Gutters',
    tagline: 'The complete envelope.',
    description: 'High-performance vinyl and fiber cement siding paired with seamless gutter systems to control water flow.',
    longDescription: 'A healthy home needs a sealed envelope. We install James Hardie fiber cement and premium vinyl siding that boosts curb appeal and energy efficiency. Paired with our 6-inch seamless gutters and leaf guards, we ensure water is moved safely away from your foundation.',
    price: 0,
    category: 'Exterior',
    imageUrl: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['James Hardie Siding', 'Seamless Gutters', 'Fascia & Soffit Repair']
  },
  {
    id: 's5',
    name: 'Drone Inspection',
    tagline: 'Data-driven diagnosis.',
    description: 'High-resolution thermal and visual drone imagery to detect hidden moisture and damage without walking the roof.',
    longDescription: 'Build Doctors utilizes advanced drone technology to map your roof with millimeter accuracy. We can identify hail hits, thermal leaks, and drainage issues that the naked eye might miss, providing you with a comprehensive digital report of your property\'s health.',
    price: 0,
    category: 'Restoration',
    imageUrl: 'https://images.unsplash.com/photo-1506947411487-a56738267384?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1506947411487-a56738267384?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1527610267379-340195c7e290?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['AI Damage Detection', 'Thermal Imaging', 'Contactless Inspection']
  },
  {
    id: 's6',
    name: 'Emergency Repair',
    tagline: 'There when you need us.',
    description: '24/7 Rapid response for leak detection, tarping, and storm damage mitigation.',
    longDescription: 'When water is entering your home, every minute counts. Our emergency response team is equipped to deploy immediately to stop leaks, tarp damaged areas, and prevent secondary damage to your interior drywall and flooring. We stabilize the situation so you can sleep soundly.',
    price: 0,
    category: 'Restoration',
    imageUrl: 'https://images.unsplash.com/photo-1581094794329-cd282c104509?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1581094794329-cd282c104509?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['24/7 Availability', 'Leak Stop Technology', 'Rapid Tarping']
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
    {
        id: 1,
        title: "The Hidden Signs of Hail Damage",
        date: "May 15, 2025",
        excerpt: "Why granules in your gutter mean your roof might be compromised.",
        image: "https://images.unsplash.com/photo-1627392689867-260d2f649e3c?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left text-slate-300" },
                "After a storm, most homeowners look for missing shingles. However, the most dangerous damage is often microscopic."
            ),
            React.createElement("p", { className: "mb-8 text-slate-300" },
                "Hail impacts knock the protective granules off asphalt shingles. Once these granules are gone, the UV rays from the sun begin to eat away at the asphalt matting underneath. Within a few years, this leads to cracking and leaks."
            ),
            React.createElement("blockquote", { className: "border-l-2 border-[#06B6D4] pl-6 italic text-xl text-white my-10 font-serif" },
                "\"A bruised roof is like a bruised apple. It might look okay today, but it is rotting from the inside out.\""
            ),
            React.createElement("p", { className: "mb-6 text-slate-300" },
                "At Build Doctors, we use magnified imagery to document these granule losses for your insurance carrier, proving that the functional life of your roof has been reduced."
            )
        )
    },
    {
        id: 2,
        title: "Metal vs. Asphalt: The ROI Debate",
        date: "June 02, 2025",
        excerpt: "Breaking down the long-term value of investing in a standing seam metal system.",
        image: "https://images.unsplash.com/photo-1517646331032-9e8563c520a1?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-slate-300" },
                "While asphalt shingles are the standard for affordability, metal roofing offers an ROI that is hard to ignore for the long-term homeowner."
            ),
            React.createElement("p", { className: "mb-8 text-slate-300" },
                "A standing seam metal roof can last 50+ years, reduces cooling costs by reflecting UV rays, and often qualifies you for insurance premium discounts due to its impact resistance."
            ),
            React.createElement("div", { className: "my-12 p-8 bg-[#1E293B] text-white font-serif text-center border border-slate-700" },
                React.createElement("h4", { className: "text-xl mb-4 text-[#06B6D4]" }, "The Build Doctors Verdict"),
                React.createElement("p", null, "If you plan to stay in your home for 15+ years, metal pays for itself."),
                React.createElement("p", null, "If you plan to sell soon, architectural asphalt offers the best curb appeal per dollar.")
            )
        )
    }
];

export const BRAND_NAME = 'Build Doctors';
export const PRIMARY_COLOR = 'slate-900'; 
export const ACCENT_COLOR = 'cyan-500';