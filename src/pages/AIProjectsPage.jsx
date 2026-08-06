import React from 'react';

function ProjectCard({ title, description }) {
  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
  );
}

export default function AIProjectsPage() {
  const mlProjects = [
    {
      title: 'Spaceship Titanic',
      description:
        'Built a predictive model for the Kaggle Spaceship Titanic challenge, using passenger features, cabin metadata, and travel history to estimate survival probability with feature engineering and tree-based ensembles.'
    },
    {
      title: 'Automated Essay Scoring',
      description:
        'Developed an NLP scoring pipeline that analyzes essays and metadata, extracts linguistic and structural features, and predicts rubric-aligned scores with robust validation and error analysis.'
    }
  ];

  const aiEngineeringProjects = [
    {
      title: 'SQL Agent Harness',
      description:
        'Designed an AI engineering harness that connects natural language prompts to SQL query generation, execution, and validation workflows while preserving control and safety for database-driven automation.'
    }
  ];

  return (
    <div className="page">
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

      <section className="section">
        <h2 className="section-title">AI Engineering</h2>
        <p className="section-text">
          This project demonstrates engineering infrastructure that safely integrates AI models with databases and automated reasoning workflows.
        </p>
        <div className="grid">
          {aiEngineeringProjects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </section>
    </div>
  );
}
