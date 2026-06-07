import React from 'react';
import './About.css';

export default function About() {
  return (
    <section className="about" id="studio">
      <div className="about__glow" aria-hidden="true"/>

      <div className="about__wrap container">
        <div className="about__left">
          <h2 className="about__h2">
            <span className="about__tomorrow">Tomorrow</span> should<br/>
            be better than today
          </h2>
          <p className="about__p">
            We are a team of strategists, designers communicators, researchers.
            Togeather, we belive that progress only happens when you refuse
            to play things safe.
          </p>
          <a href="#progress" className="about__link">
            Read more <span className="about__dash"/>
          </a>
        </div>

        <div className="about__right">
          <div className="about__tri" aria-hidden="true"/>
          <div className="about__circ">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&h=600&fit=crop"
              alt="Team meeting"
            />
          </div>
        </div>
      </div>
    </section>
  );
}