import React from 'react';

export default function SoftwareEngineeringPage() {
  const technologies = ['Swift', 'SwiftUI', 'Python', 'Flask', 'REST APIs', 'BeautifulSoup', 'USDA FoodData Central'];
  const cuesTechnologies = ['Python', 'MediaPipe', 'Deep Agents', 'Groq', 'Supabase', 'Supabase Realtime', 'Photon/Spectrum'];

  return (
    <div className="page">
      <section className="section">
        <h2 className="section-title">Software Engineering</h2>
        <p className="section-text">
          Product-focused software projects spanning mobile development, backend APIs, data pipelines, and user-centered design.
        </p>

        <div className="grid grid-stacked">
          <article className="card">
            <h3 className="card-title">Cues</h3>
            <p className="card-description">
              Built at Hack Princeton 2026, Cues is a classroom support system that helps teachers notice when a student may need attention during gesture-based activities such as raising a hand, giving a thumbs-up, or showing an open palm. Local computer vision tracks each student's progress, an AI agent weighs the evidence, and the teacher always makes the final call on whether support is needed.
            </p>
            <p className="card-description">
              MediaPipe runs on the classroom station and publishes structured observations to Supabase. Camera frames and face crops never leave the device or reach the language model. Rather than counting failed attempts, Cues scores progress over a rolling time window and labels it improving, stalled, or completed. A Deep Agent then decides whether a stall warrants continued monitoring or a teacher review, which appears on a real-time dashboard and can be sent to the teacher by iMessage.
            </p>
            <div className="project-technologies" aria-label="Technologies used">
              {cuesTechnologies.map((technology) => (
                <span className="project-technology" key={technology}>{technology}</span>
              ))}
            </div>
            <p className="project-impact">
              <strong>Impact:</strong> Gives teachers an attention queue grounded in observable progress. Cues does not diagnose students or change instruction automatically, and every alert ends in a human decision.
            </p>
            <div className="project-demo">
              <h4 className="project-demo-title">Video Demo</h4>
              <iframe
                className="project-video-embed"
                src="https://www.youtube.com/embed/9niLdFrZnfI?rel=0"
                title="Cues demo video"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="project-links">
              <a href="https://cues.nyc" target="_blank" rel="noopener noreferrer">Visit cues.nyc →</a>
              <a href="https://www.youtube.com/watch?v=9niLdFrZnfI" target="_blank" rel="noopener noreferrer">Watch on YouTube →</a>
            </div>
          </article>

          <article className="card">
            <h3 className="card-title">CalRoarie</h3>
            <p className="card-description">
              Designed and built a full-stack iOS nutrition app that helps students make informed dining choices using live university dining-hall menus. Students can browse meals and dietary information, search for foods, adjust serving sizes, save favorites, and track calories and protein against personalized daily goals.
            </p>
            <p className="card-description">
              The SwiftUI client connects to a Python and Flask backend that automatically collects dining data, enriches menu items with USDA nutrition information, and serves structured results through REST APIs. I organized the system around reusable shared components and university-specific data adapters so the platform can expand beyond Columbia while retaining common tracking, ratings, and leaderboard features.
            </p>
            <div className="project-technologies" aria-label="Technologies used">
              {technologies.map((technology) => (
                <span className="project-technology" key={technology}>{technology}</span>
              ))}
            </div>
            <p className="project-impact">
              <strong>Impact:</strong> Turns fragmented dining menus and nutrition sources into one mobile experience for discovering meals and monitoring personal nutrition goals.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
