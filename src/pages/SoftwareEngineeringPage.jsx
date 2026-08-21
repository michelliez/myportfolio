import React from 'react';

export default function SoftwareEngineeringPage() {
  const technologies = ['Swift', 'SwiftUI', 'Python', 'Flask', 'REST APIs', 'BeautifulSoup', 'USDA FoodData Central'];

  return (
    <div className="page">
      <section className="section">
        <h2 className="section-title">Software Engineering</h2>
        <p className="section-text">
          Product-focused software projects spanning mobile development, backend APIs, data pipelines, and user-centered design.
        </p>

        <div className="grid">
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
