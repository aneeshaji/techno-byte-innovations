import { motion, type Variants } from 'framer-motion';
import { useLeadModal } from '../context/LeadModalContext';
import { WHATSAPP_NUMBER } from '../utils/siteConfig';
import './StarterPackages.css';

interface StarterPackage {
  id: string;
  tag: string;
  title: string;
  price: string;
  timeline: string;
  bestFor: string;
  features: string[];
  featured?: boolean;
  serviceOption: string;
}

const packages: StarterPackage[] = [
  {
    id: 'business-site',
    tag: 'Quick Launch',
    title: 'Business Website + WhatsApp Setup',
    price: '₹15,000 – ₹45,000',
    timeline: '7–10 days',
    bestFor: 'Clinics, builders, resorts, salons, consultants & local businesses',
    features: [
      'Mobile-first modern design (up to 5–7 pages)',
      'Direct WhatsApp & call lead capture setup',
      'Basic on-page SEO & Google Maps integration',
      'Fast hosting deployment & SSL guidance',
    ],
    serviceOption: 'Web Development',
  },
  {
    id: 'ecommerce-booking',
    tag: 'Most Popular',
    title: 'E-Commerce / Booking Website',
    price: '₹35,000 – ₹90,000',
    timeline: '2–3 weeks',
    bestFor: 'Boutiques, bakeries, homestays, rentals & growing D2C brands',
    features: [
      'Product catalog or live booking calendar',
      'UPI / Razorpay / Stripe payment integration',
      'Order management & WhatsApp notifications',
      'SEO-ready pages & analytics tracking',
    ],
    featured: true,
    serviceOption: 'Web Development',
  },
  {
    id: 'custom-app',
    tag: 'Scale & Automate',
    title: 'Custom Web App / Billing / CRM',
    price: '₹40,000 – ₹1,50,000',
    timeline: '3–6 weeks',
    bestFor: 'Distributors, gyms, logistics firms, clinics & startups',
    features: [
      'Role-based admin dashboard & reports',
      'Automated invoicing, workflows & alerts',
      'API integrations (WhatsApp, SMS, email, CRM)',
      '100% IP ownership & post-launch support',
    ],
    serviceOption: 'Custom Software Project',
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const buildWhatsAppLink = (pkgTitle: string, price: string) => {
  const msg = `Hello Technobyte Innovations! I'm interested in the "${pkgTitle}" (${price}) package. Could we discuss my requirements?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
};

const StarterPackages = () => {
  const { openLeadModal } = useLeadModal();

  return (
    <section className="packages-section" id="packages">
      <div className="container">
        <motion.div
          className="packages-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <div className="section-label">Transparent Starter Pricing</div>
          <h2 className="packages-heading">
            Fixed-Price Packages to <span style={{ color: 'var(--color-lime)' }}>Launch Fast</span>
          </h2>
          <p className="packages-sub">
            Clear deliverables, honest timelines, and no hidden fees — ideal for businesses in Kerala, across India, and worldwide.
            International billing available in USD, EUR & GBP.
          </p>
        </motion.div>

        <div className="packages-grid">
          {packages.map((pkg, i) => (
            <motion.article
              key={pkg.id}
              className={`package-card${pkg.featured ? ' package-card-featured' : ''}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              custom={i}
            >
              <div className="package-top">
                <span className={`package-tag${pkg.featured ? ' package-tag-featured' : ''}`}>
                  {pkg.tag}
                </span>
                <span className="package-timeline">⏱ {pkg.timeline}</span>
              </div>

              <h3 className="package-title">{pkg.title}</h3>
              <div className="package-price">{pkg.price}</div>
              <p className="package-best-for">{pkg.bestFor}</p>

              <ul className="package-features">
                {pkg.features.map((feat, idx) => (
                  <li key={idx}>
                    <span className="package-check" aria-hidden="true">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="package-actions">
                <a
                  href={buildWhatsAppLink(pkg.title, pkg.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${pkg.featured ? 'btn-primary' : 'btn-outline'} package-btn`}
                >
                  Chat on WhatsApp →
                </a>
                <button
                  type="button"
                  className="package-quote-link"
                  onClick={() => openLeadModal(pkg.serviceOption)}
                >
                  Request custom quote instead
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="packages-footnote">
          50% advance to kick off, 50% on delivery · Optional monthly maintenance (AMC) starting at ₹2,000/mo ·{' '}
          <button
            type="button"
            className="packages-audit-link"
            onClick={() => openLeadModal('Free Website / Tech Audit')}
          >
            Book a free 15-min project call
          </button>
        </p>
      </div>
    </section>
  );
};

export default StarterPackages;
