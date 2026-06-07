import React, { useState } from 'react';
import './Newsletter.css';

export default function Newsletter() {
  const [done, setDone] = useState(false);

  return (
    <section className="nl" id="contact">

      <div className="nl__curl" aria-hidden="true">
        <svg width="130" height="70" viewBox="0 0 130 70" fill="none">
          <path d="M8 55 C20 55 28 20 50 38 C72 56 88 18 110 30 C118 34 124 42 126 50"
            stroke="#E8574A" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          <path d="M8 55 C20 55 28 20 50 38 C72 56 88 18 110 30 C118 34 124 42 126 50"
            stroke="#E8574A" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.12"/>
        </svg>
      </div>

      <div className="nl__purple" aria-hidden="true"/>

      <div className="nl__inner container">
        <h2 className="nl__h2">
          Subscribe to<br/>our newsletter
        </h2>
        <p className="nl__sub">To make your stay special and even more memorable</p>

        {done
          ? <div className="nl__success">✓ You're subscribed!</div>
          : <button className="nl__btn" onClick={() => setDone(true)}>Subscribe Now</button>
        }
      </div>
    </section>
  );
}