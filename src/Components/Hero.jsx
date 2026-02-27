import React from "react";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left animate-left">
        <h4>Hello! It's Me</h4>
        <h1>HUZAIFA</h1>
        <h3>And I am a</h3>

        <p>
          I design and build modern, responsive, and user-focused websites that
          combine clean design with powerful functionality. I specialize in
          creating fast, interactive, and visually engaging web experiences
          using HTML, CSS, and JavaScript.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Download CV</button>
          <button className="secondary-btn">Contact Me</button>
        </div>
      </div>

      <div className="hero-right animate-right">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Prime_Minister_Imran_Khan_Adresses_the_Forum_01.jpg/250px-Prime_Minister_Imran_Khan_Adresses_the_Forum_01.jpg" alt="HUZAIFA" />
      </div>
    </section>
  );
}

export default Hero;