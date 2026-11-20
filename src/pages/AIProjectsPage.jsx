import React from 'react';

function ProjectCard({ title, description, highlights, technologies, impact, note, video }) {
  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      {Array.isArray(description) ? (
        description.map((paragraph, index) => (
          <p className="card-description" key={index}>{paragraph}</p>
        ))
      ) : (
        <p className="card-description">{description}</p>
      )}
      {highlights && (
        <ul className="project-highlights">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
      {technologies && (
        <div className="project-technologies" aria-label="Technologies used">
          {technologies.map((technology) => (
            <span className="project-technology" key={technology}>{technology}</span>
          ))}
        </div>
      )}
      {impact && <p className="project-impact"><strong>Impact:</strong> {impact}</p>}
      {video && (
        <div className="project-demo">
          <h4 className="project-demo-title">Video Demo</h4>
          <video className="project-video" controls preload="metadata">
            <source src={`${import.meta.env.BASE_URL}${video}`} type="video/mp4" />
            Your browser does not support embedded videos.
          </video>
        </div>
      )}
      {note && <p className="project-note">{note}</p>}
    </div>
  );
}

export default function AIProjectsPage() {
  const mlProjects = [
    {
      title: 'Spaceship Titanic',
      description: [
        'Built an end-to-end classification pipeline for Kaggle’s Spaceship Titanic competition, using 8,693 passenger records to predict who was transported during a fictional spacetime anomaly.',
        'Exploratory analysis informed more than 15 features—including travel groups, family size, cabin location, total spending, and CryoSleep behavior—and domain-aware rules for missing data. I compared logistic regression, neural networks, XGBoost, CatBoost, LightGBM, TabNet, and multi-model ensembles using group-aware validation.'
      ],
      technologies: ['Python', 'pandas', 'scikit-learn', 'PyTorch', 'XGBoost', 'LightGBM', 'CatBoost', 'TabNet', 'Hydra'],
      impact:
        'The best submission achieved 80.851% accuracy—about 81 correct predictions for every 100 passengers—and ranked 442nd on the Kaggle leaderboard. The experiments showed that thoughtful feature engineering improved results more than simply increasing model complexity.'
    },
    {
      title: 'Automated Essay Scoring',
      description: [
        'Developed an NLP system that learned to assign rubric-aligned scores from 1 to 6 across 17,307 student essays. I fine-tuned DeBERTa, tested classification and regression approaches, analyzed the model’s largest scoring errors, and engineered interpretable writing features such as word count, sentence structure, paragraph length, and vocabulary diversity.',
        'The final stacked pipeline combined five-fold DeBERTa predictions with LightGBM and XGBoost, then optimized the boundaries between adjacent scores. This let the system consider both the meaning of an essay and measurable aspects of its structure.'
      ],
      technologies: ['Python', 'PyTorch', 'DeBERTa', 'Transformers', 'LightGBM', 'XGBoost', 'Stratified K-Fold'],
      impact:
        'Achieved a 0.82580 Quadratic Weighted Kappa on the private Kaggle leaderboard. In plain language, this indicates strong agreement with human-assigned scores while penalizing large grading disagreements more heavily than near misses.'
    }
  ];

  const aiEngineeringProjects = [
    {
      title: 'Northwell SQL Agent Harness',
      description: [
        <>I designed and built an AI-powered data discovery platform for <strong>Northwell Health</strong> that transforms more than 40,000 complex Epic Clarity documentation files into an intuitive conversational experience. Analysts can ask questions in plain language, uncover relationships across tables, receive evidence-backed answers, and create validated SQL drafts—without manually searching thousands of technical documents.</>,
        <>Designed for Northwell Health’s high-trust healthcare environment, the system combines hybrid retrieval, relationship-aware RAG, deterministic safety controls, citation tracing, and auditable AI workflows. It creates a faster, safer path from business questions to documented data insights while protecting patient information and blocking unsafe database operations.</>
      ],
      technologies: ['Python', 'FastAPI', 'LangGraph', 'Chainlit', 'Docker', 'Claude', 'BM25', 'FAISS'],
      impact:
        'Reduces the time required to understand complex healthcare data schemas while providing citations, deterministic safeguards, and auditable AI decisions.',
      video: 'videos/northwell-sql-agent-demo.mp4',
      note:
        'Due to the sensitive nature of healthcare systems, the portfolio demo uses approved documentation and does not expose patient data or proprietary source material.'
    }
  ];

  return (
    <div className="page">
      <section className="section">
        <h2 className="section-title">AI Engineering</h2>
        <p className="section-text">
          This project demonstrates engineering infrastructure that safely integrates AI models with databases and automated reasoning workflows.
        </p>
        <div className="grid grid-stacked">
          {aiEngineeringProjects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Machine Learning</h2>
        <p className="section-text">
          These projects highlight applied supervised learning, feature engineering, and NLP model development for real-world datasets.
        </p>
        <div className="grid">
          {mlProjects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </section>
    </div>
  );
}
