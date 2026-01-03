// ========================================
// TechConsult Configuration File
// ========================================
// Use this file to easily customize your website without editing multiple files

const SITE_CONFIG = {
    // Company Information
    company: {
        name: "TechConsult",
        tagline: "Transform Your Business with Strategic Excellence",
        description: "Partner with industry-leading consultants to unlock growth, optimize operations, and navigate digital transformation with confidence.",
        founded: "2011",
        email: "hello@techconsult.com",
        phone: "+1 (555) 0123-4567",
        address: {
            street: "123 Business Avenue",
            city: "New York",
            state: "NY",
            zip: "10001",
            country: "United States"
        }
    },

    // Brand Colors (sync with CSS variables)
    colors: {
        primary: "#4F46E5",
        primaryDark: "#4338CA",
        primaryLight: "#6366F1",
        secondary: "#10B981",
        accent: "#F59E0B"
    },

    // Statistics (Hero Section)
    heroStats: {
        clients: 250,
        successRate: 98,
        experience: 15
    },

    // Results Section Statistics
    results: {
        revenueIncrease: 150,
        costReduction: 40,
        satisfaction: 85,
        projectsCompleted: 200
    },

    // Services
    services: [
        {
            title: "Business Strategy",
            icon: "strategy",
            description: "Develop comprehensive strategies that align with your vision and drive sustainable growth through data-driven insights and market analysis.",
            features: [
                "Market Analysis",
                "Competitive Intelligence",
                "Growth Planning"
            ]
        },
        {
            title: "Digital Transformation",
            icon: "digital",
            description: "Navigate the digital landscape with confidence. We help modernize your operations, implement cutting-edge technologies, and create digital-first cultures.",
            features: [
                "Technology Integration",
                "Process Automation",
                "Digital Culture"
            ]
        },
        {
            title: "Operational Excellence",
            icon: "operations",
            description: "Optimize your operations for maximum efficiency. Streamline processes, reduce costs, and enhance productivity across your organization.",
            features: [
                "Process Optimization",
                "Cost Reduction",
                "Performance Metrics"
            ]
        },
        {
            title: "Change Management",
            icon: "change",
            description: "Lead transformative change with minimal disruption. We guide your teams through transitions with proven methodologies and expert support.",
            features: [
                "Stakeholder Engagement",
                "Training & Development",
                "Cultural Transformation"
            ]
        }
    ],

    // Pricing Plans
    pricing: {
        starter: {
            name: "Starter",
            description: "Perfect for small businesses",
            monthlyPrice: 2500,
            annualPrice: 2000,
            features: [
                "Strategic consultation (5 hours/month)",
                "Monthly performance reports",
                "Email support",
                "Basic process optimization",
                "Quarterly business reviews"
            ]
        },
        professional: {
            name: "Professional",
            description: "For growing enterprises",
            monthlyPrice: 5500,
            annualPrice: 4400,
            featured: true,
            features: [
                "Strategic consultation (15 hours/month)",
                "Weekly performance reports",
                "Priority phone & email support",
                "Advanced analytics & insights",
                "Digital transformation roadmap",
                "Dedicated account manager"
            ]
        },
        enterprise: {
            name: "Enterprise",
            description: "Custom solutions at scale",
            custom: true,
            features: [
                "Unlimited consultation hours",
                "Real-time dashboards & reporting",
                "24/7 priority support",
                "Full digital transformation",
                "Custom integration development",
                "Executive leadership training",
                "Multi-location support"
            ]
        }
    },

    // Testimonials
    testimonials: [
        {
            content: "TechConsult transformed our business operations. Their strategic insights and hands-on approach helped us achieve a 200% increase in operational efficiency within six months.",
            author: "John Davidson",
            position: "CEO",
            company: "InnovateTech",
            avatar: "JD"
        },
        {
            content: "The digital transformation strategy they developed positioned us ahead of competitors. Their expertise and dedication to our success has been invaluable.",
            author: "Sarah Martinez",
            position: "COO",
            company: "GlobalRetail Inc",
            avatar: "SM"
        }
    ],

    // Social Media Links
    social: {
        linkedin: "https://linkedin.com/company/techconsult",
        twitter: "https://twitter.com/techconsult",
        facebook: "https://facebook.com/techconsult",
        instagram: "https://instagram.com/techconsult"
    },

    // SEO Configuration
    seo: {
        title: "TechConsult - Professional Business Consulting Services",
        description: "Professional business consulting services to transform your business. Strategy, digital transformation, and growth consulting.",
        keywords: "business consulting, strategy consulting, digital transformation, management consulting, business growth",
        ogImage: "https://techconsult.com/images/og-image.jpg",
        twitterHandle: "@techconsult"
    },

    // Analytics
    analytics: {
        googleAnalyticsId: "", // Add your GA4 ID: G-XXXXXXXXXX
        facebookPixelId: "",    // Add your Facebook Pixel ID
        linkedInPartnerId: ""   // Add your LinkedIn Partner ID
    },

    // Features Flags
    features: {
        enableAnimations: true,
        enableContactForm: true,
        enablePricingToggle: true,
        enableBackToTop: true,
        enableEasterEgg: true,
        enablePWA: true
    },

    // Form Configuration
    form: {
        // Choose your form service: 'formspree', 'emailjs', 'netlify', 'custom'
        service: 'custom',

        // Formspree
        formspreeId: '', // Get from https://formspree.io

        // EmailJS
        emailjs: {
            serviceId: '',
            templateId: '',
            publicKey: ''
        },

        // Custom API
        customEndpoint: 'https://your-api.com/contact'
    }
};

// Export for use in other scripts (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SITE_CONFIG;
}

// ========================================
// Helper Functions
// ========================================

// Update page title dynamically
function updatePageTitle() {
    if (SITE_CONFIG.seo.title) {
        document.title = SITE_CONFIG.seo.title;
    }
}

// Initialize Google Analytics (if configured)
function initializeAnalytics() {
    if (SITE_CONFIG.analytics.googleAnalyticsId) {
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.analytics.googleAnalyticsId}`;
        document.head.appendChild(script);

        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', SITE_CONFIG.analytics.googleAnalyticsId);
    }
}

// Apply theme colors dynamically
function applyThemeColors() {
    const root = document.documentElement;
    if (SITE_CONFIG.colors.primary) {
        root.style.setProperty('--color-primary', SITE_CONFIG.colors.primary);
    }
    if (SITE_CONFIG.colors.secondary) {
        root.style.setProperty('--color-secondary', SITE_CONFIG.colors.secondary);
    }
    if (SITE_CONFIG.colors.accent) {
        root.style.setProperty('--color-accent', SITE_CONFIG.colors.accent);
    }
}

// Initialize configuration on page load
document.addEventListener('DOMContentLoaded', () => {
    // Apply configurations
    updatePageTitle();
    applyThemeColors();

    // Initialize analytics if enabled
    if (SITE_CONFIG.features.enablePWA) {
        initializeAnalytics();
    }

    console.log('🎨 Site configuration loaded:', SITE_CONFIG.company.name);
});
