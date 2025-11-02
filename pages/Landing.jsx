
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { CheckSquare, Zap, Shield, TrendingUp, Check, ArrowRight } from "lucide-react";

export default function Landing() {
  const features = [
    {
      icon: CheckSquare,
      title: "Smart Task Management",
      description: "Organize tasks with priorities, tags, and deadlines for maximum productivity"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Instant updates and smooth animations for seamless task handling"
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data is encrypted and stored securely with automatic backups"
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description: "Visualize your productivity with detailed statistics and insights"
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "Free",
      features: [
        "Up to 50 tasks",
        "Basic task management",
        "Mobile access",
        "Email support"
      ],
      cta: "Get Started"
    },
    {
      name: "Pro",
      price: "$9/mo",
      features: [
        "Unlimited tasks",
        "Advanced filters & search",
        "Priority support",
        "Analytics dashboard",
        "Team collaboration"
      ],
      cta: "Start Free Trial",
      featured: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      features: [
        "Everything in Pro",
        "Custom integrations",
        "Dedicated support",
        "SLA guarantee",
        "Advanced security"
      ],
      cta: "Contact Sales"
    }
  ];

  return (
    <div style={{ backgroundColor: "var(--bg-color)" }}>
      <style>{`
        /* Neumorphic CSS Variables for Light and Dark Mode */
        :root {
          --bg-color: #e0e0e0;
          --text-color: #5a5a5a;
          --text-light-color: #7a7a7a;
          --neumorph-bg-color: #e0e0e0;
          --neumorph-inset-bg-color: #d5d5d5; /* Slightly darker for inset */
          --shadow-light-color: #ffffff; /* Top/left shadow */
          --shadow-dark-color: #bebebe; /* Bottom/right shadow */
          --neumorph-border-color: rgba(0, 0, 0, 0.05); /* Border for subtle hover */
        }

        body.dark-mode {
          --bg-color: #282c34; /* Dark background */
          --text-color: #e0e0e0; /* Light text */
          --text-light-color: #a0a0a0; /* Lighter text for descriptions */
          --neumorph-bg-color: #282c34;
          --neumorph-inset-bg-color: #1c1f24; /* Darker inset */
          --shadow-light-color: #3e4450; /* Dark mode light shadow */
          --shadow-dark-color: #1e2025; /* Dark mode dark shadow */
          --neumorph-border-color: rgba(255, 255, 255, 0.05);
        }

        /* Neumorphic Base Styles */
        .neomorph {
          background-color: var(--neumorph-bg-color);
          box-shadow: 6px 6px 12px var(--shadow-dark-color), -6px -6px 12px var(--shadow-light-color);
        }

        .neomorph-inset {
          background-color: var(--neumorph-inset-bg-color);
          box-shadow: inset 6px 6px 12px var(--shadow-dark-color), inset -6px -6px 12px var(--shadow-light-color);
        }

        /* Neumorphic Hover Effect */
        .neomorph-hover:hover {
          box-shadow: 3px 3px 6px var(--shadow-dark-color), -3px -3px 6px var(--shadow-light-color);
          transform: translateY(-2px);
          border: 1px solid var(--neumorph-border-color); /* Add a subtle border */
        }

        /* Animation Keyframes */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-fadeInScale {
          animation: fadeInScale 0.6s ease-out forwards;
        }

        .animate-fadeInLeft {
          animation: fadeInLeft 0.8s ease-out forwards;
        }

        .stagger-1 { animation-delay: 0.1s; opacity: 0; }
        .stagger-2 { animation-delay: 0.2s; opacity: 0; }
        .stagger-3 { animation-delay: 0.3s; opacity: 0; }
        .stagger-4 { animation-delay: 0.4s; opacity: 0; }
        .stagger-5 { animation-delay: 0.5s; opacity: 0; }
        .stagger-6 { animation-delay: 0.6s; opacity: 0; }
        .featured-plan {
          border: 2px solid #6b7cff;
          transform: scale(1.05);
        }
      `}</style>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 
              className="text-5xl md:text-7xl font-bold mb-6 animate-fadeInUp stagger-1"
              style={{ color: "var(--text-color)" }}
            >
              Task Management
              <br />
              <span style={{ color: "#6b7cff" }}>Reimagined</span>
            </h1>
            <p 
              className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto animate-fadeInUp stagger-2"
              style={{ color: "var(--text-light-color)" }}
            >
              The most elegant way to organize your work and boost productivity
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp stagger-3">
              <Link 
                to={createPageUrl("Dashboard")}
                className="neomorph neomorph-hover px-8 py-4 rounded-2xl transition-all"
              >
                <span className="font-semibold text-lg flex items-center justify-center gap-2" style={{ color: '#6b7cff' }}>
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
              <button 
                className="neomorph neomorph-hover px-8 py-4 rounded-2xl transition-all"
              >
                <span style={{ color: "var(--text-color)" }} className="font-semibold text-lg">
                  Watch Demo
                </span>
              </button>
            </div>
          </div>

          {/* Hero Image Placeholder */}
          <div className="neomorph rounded-3xl p-8 max-w-4xl mx-auto animate-fadeInScale stagger-4">
            <div 
              className="neomorph-inset rounded-2xl"
              style={{ 
                height: "400px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <CheckSquare className="w-32 h-32" style={{ color: "#6b7cff", opacity: 0.3 }} />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 
            className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fadeInUp"
            style={{ color: "var(--text-color)" }}
          >
            Powerful Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`neomorph neomorph-hover rounded-3xl p-8 transition-all animate-fadeInScale stagger-${index + 1}`}
              >
                <div className="neomorph rounded-2xl p-4 w-16 h-16 mb-6 flex items-center justify-center">
                  <feature.icon className="w-8 h-8" style={{ color: "#6b7cff" }} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: "var(--text-color)" }}>
                  {feature.title}
                </h3>
                <p style={{ color: "var(--text-light-color)" }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 
            className="text-4xl md:text-5xl font-bold text-center mb-4 animate-fadeInUp"
            style={{ color: "var(--text-color)" }}
          >
            Simple Pricing
          </h2>
          <p className="text-xl text-center mb-16 animate-fadeInUp stagger-1" style={{ color: "var(--text-light-color)" }}>
            Choose the plan that fits your needs
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index}
                className={`neomorph rounded-3xl p-8 transition-all animate-fadeInLeft stagger-${index + 2} ${
                  plan.featured ? 'featured-plan' : 'neomorph-hover'
                }`}
              >
                <h3 
                  className="text-2xl font-bold mb-2"
                  style={{ color: plan.featured ? "#6b7cff" : "var(--text-color)" }}
                >
                  {plan.name}
                </h3>
                <div className="mb-6">
                  <span 
                    className="text-4xl font-bold"
                    style={{ color: "var(--text-color)" }}
                  >
                    {plan.price}
                  </span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <Check 
                        className="w-5 h-5 flex-shrink-0" 
                        style={{ color: "#6b7cff" }} 
                      />
                      <span style={{ color: "var(--text-light-color)" }}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={createPageUrl("Dashboard")}
                  className="block text-center neomorph neomorph-hover px-6 py-3 rounded-xl transition-all"
                >
                  <span 
                    className="font-semibold"
                    style={{ color: plan.featured ? "#6b7cff" : "var(--text-color)" }}
                  >
                    {plan.cta}
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="neomorph rounded-3xl p-12 animate-fadeInScale">
            <h2 className="text-4xl font-bold mb-4" style={{ color: "var(--text-color)" }}>
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8" style={{ color: "var(--text-light-color)" }}>
              Join thousands of users who are boosting their productivity with Taskify
            </p>
            <Link 
              to={createPageUrl("Dashboard")}
              className="inline-block neomorph neomorph-hover px-8 py-4 rounded-2xl transition-all"
            >
              <span className="font-semibold text-lg" style={{ color: '#6b7cff' }}>
                Start Your Free Trial
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
