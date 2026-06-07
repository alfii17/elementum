import React from 'react';
import './Services.css';

const rows = [
  { tag: 'Office of multiple\ninterest content',      title: 'Collaborative & partnership' },
  { tag: 'The hanger US Air force\ndigital experimental', title: 'We talk about our weight' },
  { tag: 'Delta faucet content,\nsocial, digital',    title: 'Piloting digital confidence' },
];

export default function Services() {
  return (
    <section className="svc" id="services">

      <div className="svc__curl" aria-hidden="true">
        <svg width="300" height="160" viewBox="0 0 300 160" fill="none">
          <path d="M298 30 C250 30 200 110 155 80 C110 50 88 120 44 106 C24 100 8 80 2 66"
            stroke="#E8574A" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          <path d="M298 30 C250 30 200 110 155 80 C110 50 88 120 44 106 C24 100 8 80 2 66"
            stroke="#E8574A" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.1"/>
        </svg>
      </div>

      <div className="container">
        <h2 className="svc__h2">
          What we <span className="svc__can">can</span><br/>
          <span className="svc__offer">offer</span> you!
        </h2>

        <div className="svc__list">
          {rows.map((r, i) => (
            <div key={i} className="svc__row">
              <span className="svc__tag">{r.tag}</span>
              <span className="svc__title">{r.title}</span>
              <div className="svc__arrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}