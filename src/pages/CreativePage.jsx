import Study from '../assets/Study.JPG';
import Moses from '../assets/Moses.jpg';
import TooLate from '../assets/Too Late.jpeg';
import TheNewNormal from '../assets/The New Normal.jpg';
import AmIThereYet from '../assets/Am I There Yet.jpg';
import LemonsAndTea from '../assets/Lemons and Tea.jpg';

function ArtworkCard({ title, size, description, image, span }) {
  return (
    <figure className={`artwork ${span === 'wide' ? 'artwork-wide' : ''}`}>
      <div className="image-frame">
        <img src={image} alt={title} className="artwork-image" loading="lazy" />
      </div>
      <figcaption className="artwork-caption">
        <span>{title}</span>
        <span>{size}/</span>
      </figcaption>
      <p className="artwork-description">{description}</p>
    </figure>
  );
}

export default function CreativePage() {
  const artworks = [
    {
      title: 'Study',
      size: '16 × 20 in.',
      span: 'wide',
      description: 'This oil painting was referenced from a Baroque style painting to improve my oil painting technique.',
      image: Study
    },
    {
      title: 'Moses',
      size: '12 × 16 in.',
      description: 'This graphite piece is a still-life sketch from a plaster model of Moses that took 10 hours to complete.',
      image: Moses
    },
    {
      title: 'Too Late',
      size: '16 × 20 in.',
      description: 'Rising global temperatures and sea levels increase the grave possibility of whole cities being sunken underwater. This acrylic painting brings attention to climate change. If pollution contiues, hope for our planet will be lost. At this point, it’s too late.',
      image: TooLate
    },
    {
      title: 'The New Normal',
      size: '20 × 16 in.',
      description: 'This acrylic painting depicts school violence, which has become increasingly common in the United States. The weapon is the only item in color, emphasizing how it holds the fate of the child’s future.',
      image: TheNewNormal
    },
    {
      title: 'Am I There Yet?',
      size: '18 × 14 in.',
      span: 'wide',
      description: 'This oil painting expresses the exhaustion everyone feels when working towards a goal. It’s the goal everyone has that pushes them to keep going despite the obstacles, failed solutions, and crumpled papers',
      image: AmIThereYet
    },
    {
      title: 'Lemons and Tea',
      size: '14 × 11 in.',
      description: 'In this still-life oil painting, I improved my color theory skills by painting the table’s reflection and the green and orange colors of the lemons.',
      image: LemonsAndTea
    }
  ];

  return (
    <div className="page">
      <section id="creative" className="section">
        <p className="intro-statement intro-statement-small">
          The music you&rsquo;re hearing is Zigeunerweisen, Op. 20, by Pablo de Sarasate, performed by me on the violin!
        </p>
        <div className="gallery">
          {artworks.map((artwork) => (
            <ArtworkCard key={artwork.title} {...artwork} />
          ))}
        </div>
      </section>
    </div>
  );
}
