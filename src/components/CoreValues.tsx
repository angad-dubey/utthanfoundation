import './CoreValues.css';

const CoreValues = () => (
  <section id="values" className="core-values" tabIndex={-1} aria-labelledby="core-values-title">
    <div className="core-values-container">
      <div className="values">
        <h2 id="core-values-title" className="values-title">Our Core Values</h2>
        <div className="values-grid">
          <div className="value-item">
            <span className="value-icon">💙</span>
            <h3>Compassion</h3>
            <p>Serving with empathy and understanding</p>
          </div>
          <div className="value-item">
            <span className="value-icon">🤝</span>
            <h3>Integrity</h3>
            <p>Maintaining transparency and accountability</p>
          </div>
          <div className="value-item">
            <span className="value-icon">⚖️</span>
            <h3>Justice</h3>
            <p>Advocating for rights and equality</p>
          </div>
          <div className="value-item">
            <span className="value-icon">🌱</span>
            <h3>Sustainability</h3>
            <p>Building long-term community resilience</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CoreValues;
