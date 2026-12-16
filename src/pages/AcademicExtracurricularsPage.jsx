import React from 'react';

function PaperEmbed({ pdf, title, link }) {
  const src = `${import.meta.env.BASE_URL}${pdf}`;
  return (
    <div className="project-demo">
      <h4 className="project-demo-title">Research Paper</h4>
      <iframe className="paper-embed" src={`${src}#view=FitH`} title={`${title} (PDF)`} />
      <p className="paper-links">
        <a href={src} target="_blank" rel="noopener noreferrer">Open PDF in a new tab</a>
        {link && (
          <>
            {' · '}
            <a href={link} target="_blank" rel="noopener noreferrer">View on PubMed</a>
          </>
        )}
      </p>
    </div>
  );
}

function ProjectCard({ title, description, link, pdf }) {
  if (pdf) {
    return (
      <div className="card paper-card">
        <h3 className="card-title">{title}</h3>
        <ul className="project-highlights">
          {description.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <PaperEmbed pdf={pdf} title={title} link={link} />
      </div>
    );
  }

  if (link) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className="card-link">
        <div className="card">
          <h3 className="card-title">{title}</h3>
          <p className="card-description">{description}</p>
        </div>
      </a>
    );
  }

  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
  );
}

export default function AcademicExtracurricularsPage() {
  const academicProjects = [
    {
      title: 'Time-Resolved Cryo-EM',
      description: [
        'Applied ManifoldEM to a 10-second time-resolved cryo-EM dataset of a yeast 40S initiation complex (305,915 particles, 482 projection directions) to recover conformational variation along a single coordinate.',
        'Diagnosed and fixed an indexing bug in ManifoldEM’s global optimization (one-based vs. zero-based anchor labels) and reported it to the developers (GitHub issue #38).',
        'Wrote Python scripts to pool particle assignments and batch RELION reconstructions, and compared 2D and 3D variation with correlation tests. Showed that anchor choice changes the recovered 3D maps.'
      ],
      pdf: 'papers/manifoldem-anchor-selection.pdf'
    },
    {
      title: 'Inconsistencies in rRNA',
      description: [
        'Co-first author, “Inconsistencies in the published rabbit ribosomal rRNAs” (RNA, 2025).',
        'Audited O. cuniculus 28S, 18S, 5.8S, and 5S rRNA sequences across PDB entries, identified nucleotide inconsistencies, and contributed corrected sequences to the PDB.'
      ],
      link: 'https://pubmed.ncbi.nlm.nih.gov/40050069/',
      pdf: 'papers/rabbit-rrna-inconsistencies.pdf'
    }
  ];

  const extracurricularProjects = [
    {
      title: 'Egleston Scholar',
      description: 'Top 1% of Columbia Engineering.'
    },
    {
      title: 'JADE',
      description: 'Visited NYC tech & VC firms and developed a personal website using React/JavaScript.'
    },
    {
      title: 'Columbia Quant Group Member',
      description: 'Official Member (One of 14) of the Members Program.'
    }
  ];

  return (
    <div className="page">
      <section className="section">
        <h2 className="section-title">Research Papers &amp; Extracurriculars</h2>
        <div className="grid grid-stacked">
          {academicProjects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Extracurricular Activities</h2>
        <div className="grid">
          {extracurricularProjects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </section>
    </div>
  );
}
