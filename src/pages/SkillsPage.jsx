import React from 'react';

export default function SkillsPage() {
  const skillGroups = [
    {
      title: 'Languages',
      skills: ['Python', 'Java', 'SQL']
    },
    {
      title: 'AI & Machine Learning',
      skills: [
        'PyTorch', 'scikit-learn', 'Keras', 'NLP', 'Neural Networks',
        'Feature Engineering', 'Model Evaluation', 'RAG', 'Embeddings',
        'AI Agents', 'Vector Search', 'Semantic Search', 'Hybrid Search',
        'Context Engineering'
      ]
    },
    {
      title: 'AI Engineering',
      skills: [
        'AI Agents', 'RAG', 'LangGraph', 'LLM Applications', 'Tool Calling',
        'Structured Outputs', 'Semantic Search', 'Vector Search', 'Embeddings',
        'NL2SQL', 'AI Guardrails', 'Context Engineering', 'LLM Evaluation'
      ]
    },
    {
      title: 'Data & Software',
      skills: ['pandas', 'NumPy', 'FastAPI', 'Pydantic', 'Git', 'REST APIs', 'Data Pipelines']
    },
    {
      title: 'Research & Computational Biology',
      skills: ['cryo-EM', 'CryoDRGN', 'ChimeraX', 'Clustal Omega', 'Structural Biology', 'Sequence Analysis']
    },
    {
      title: 'Healthcare Technology',
      skills: ['Healthcare AI', 'Clinical Informatics', 'EHR Systems', 'Natural-Language-to-SQL', 'AI Guardrails']
    }
  ];

  return (
    <div className="page">
      <section className="section">
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3 className="skill-group-title">{group.title}</h3>
              <div className="skills-container">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
