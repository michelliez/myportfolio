import React from 'react';
import mepicture from '../assets/Me.JPG';
import CarnegieHallPicture from '../assets/Carnegie 1.JPG';

function ImageWithCaption({ src, caption, alt }) {
  return (
    <div className="image-section">
      <img src={src} alt={alt} className="section-image" />
      <p className="image-caption">{caption}</p>
    </div>
  );
}

export default function HomeAboutPage() {
  return (
    <div className="page">
      <section id="home" className="section hero">
        <h1 className="hero-title">Michelle Zhou</h1>
        <p className="hero-subtitle">Egleston Scholar @ Columbia SEAS</p>
      </section>

      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p className="section-text">
              I'm a Computer Science student at Columbia University's School of Engineering and Applied Science (SEAS) on the pre-health track, with interests at the intersection of technology, data, and healthcare. I'm particularly interested in how AI, machine learning, and computational tools can be applied to biomedical research and real-world healthcare problems.
            </p>
            <p className="section-text">
              My experience spans data science and AI engineering in healthcare as well as computational biomedical research. Through my internship at Northwell Health, I've worked with healthcare data and AI systems, while my research in Columbia's Joachim Frank Lab has given me experience in computational structural biology and cryo-EM. These experiences have shaped my interest in using my technical background to better understand and improve healthcare.
            </p>
            <p className="section-text">
              Outside of my coursework, I enjoy exploring new applications of AI and data science, conducting research, and learning more about medicine and healthcare.
            </p>
          </div>
          <div className="about-image">
            <ImageWithCaption 
              src={mepicture} 
              alt="My photo" 
              caption="Michelle Zhou" 
            />
          </div>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p className="section-text">
              Aside from STEM involvement, Michelle is an artist. She has been trained in visual arts for over 10 years and has created numerous paintings. Additionally, Michelle is a classically-trained violinist with over 14 years of experience and has performed in Carnegie Hall several times.
            </p>
          </div>
          <div className="about-image">
            <ImageWithCaption
              src={CarnegieHallPicture}
              alt="Michelle Zhou at Carnegie Hall"
              caption="Carnegie Hall"
            />
          </div>
        </div>

      </section>
    </div>
  );
}
