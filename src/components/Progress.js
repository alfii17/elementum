import React from 'react';
import './Progress.css';

export default function Progress() {
  return (
    <section className="pgsec" id="progress">
      <div className="pgsec__wrap container">

        <div className="pgsec__left">
          <div className="pgsec__tri pgsec__tri--a" aria-hidden="true"/>
          <div className="pgsec__tri pgsec__tri--b" aria-hidden="true"/>
          <div className="pgsec__circ">
            <img
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&h=600&fit=crop"
              alt="Team collaborating"
            />
          </div>
        </div>

        <div className="pgsec__right">
          <h2 className="pgsec__h2">
            See how we can<br/>
            help you <span className="pgsec__hl">progress</span>
          </h2>
          <p className="pgsec__p">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>
          <a href="#services" className="pgsec__link">
            Read more <span className="pgsec__dash"/>
          </a>
        </div>

      </div>
    </section>
  );
}