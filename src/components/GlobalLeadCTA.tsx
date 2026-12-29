import { useLeadModal } from '../context/LeadModalContext';
import './GlobalLeadCTA.css';

const GlobalLeadCTA = () => {
  const { openLeadModal } = useLeadModal();

  return (
    <div className="global-lead-cta">
      <div className="global-cta-content">
        <span className="global-cta-icon">🌐</span>
        <div className="global-cta-text">
          <span className="global-cta-headline">Serving clients globally</span>
          <span className="global-cta-sub">Fixed-price · 100% IP ownership · 24h response · 5+ time zones</span>
        </div>
        <button
          type="button"
          className="global-cta-btn"
          onClick={() => openLeadModal('Custom Software Project')}
        >
          Get a Free Proposal →
        </button>
      </div>
    </div>
  );
};

export default GlobalLeadCTA;