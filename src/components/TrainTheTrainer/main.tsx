

const objectives = [
  {
    icon: "♧",
    title: "Global Pedagogies",
    color: "pink",
  },
  {
    icon: "◎",
    title: "Critical and Creative Thinking Skills",
    color: "purple",
  },
  {
    icon: "♙",
    title: "Emotional Intelligence Skills",
    color: "peach",
  },
  {
    icon: "▣",
    title: "Advanced Use of Technology",
    color: "blue",
  },
];

// Replace these paths with your actual gallery images.
// Add the images inside public/images/train-the-trainers/
const inHouseImages = [
  "tt-1.png",
  "tt-2.png",
  "tt-3.png",
  "tt-4.png",
  "tt-5.png",
  "tt-6.png",
  "tt-7.png",
  "tt-8.png",
  "tt-9.png",
  
  "tt-11.png",
  "tt-12.png",
  "tt-13.png",
];

const engagementImages = [
  "te-1.png",
  "te-2.png",
  "te-4.png",
  "te-5.png",
  "te-6.png",
  "te-7.png",
  "te-8.png",
  "te-9.png",
  "te-10.png",
];

const trainers = [
  {
  
    images: ["td-1.png", "td-2.png", "td-3.png"],
  },
  {
  
    images: [
      "tm-1.png",
      "tm-2.png",
      "tm-3.png",
      "tm-4.png",
      "tm-5.png",
      "tm-6.png",
    ],
  },
  {
   
    images: [
      "tr-1.png",
      "tr-2.png",
      "tr-3.png",
      "tr-4.png",
      "tr-5.png",
      "tr-6.png",
    ],
  },
];

const imagePath = (image: string) =>
  `/assets/img/faculty/${image}`;

const PhotoGallery = ({
  images,
  className = "",
}: {
  images: string[];
  className?: string;
}) => (
  <div className={`ttt-gallery ${className}`}>
    {images.map((image, index) => (
      <div className="ttt-gallery-item" key={image}>
        <img
          src={imagePath(image)}
          alt={`Teacher training activity ${index + 1}`}
          loading="lazy"
        />
      </div>
    ))}
  </div>
);

const TrainTheTrainers = () => {
  return (
    <main className="ttt-page">

 

      <div className="ttt-container mt-5 pt-5">

      

        {/* Objectives */}
        <section className="ttt-objectives ">
          <p className="ttt-section-intro mt-5 ">
            Shiva Shiksha Sadan always stands beside the
            transformative use of technology and digital education.
            To update the knowledge and skills according to the
            ever-changing world and its growing aspirations, training
            of trainers is being conducted here consistently.
          </p>

          <div className="ttt-objective-grid">
            {objectives.map((item) => (
              <div
                className={`ttt-objective-card ${item.color}`}
                key={item.title}
              >
                <span className="ttt-objective-icon">
                  {item.icon}
                </span>
                <h3>{item.title}</h3>
              </div>
            ))}
          </div>

         
        </section>

        {/* In House Training */}
        <section className="ttt-section">
          <h4 className="it-section-title text-center mb-5">In-House Training</h4>
          <p className="ttt-section-intro ">
            Our educators explored the Corrective-Pedagogical
            approach through specialised training sessions.
            These sessions focus on strengthening teaching
            strategies, nurturing creativity, improving classroom
            engagement and building a strong foundation for
            future-ready learning.
          </p>

          <PhotoGallery
            images={inHouseImages}
            className="ttt-inhouse-gallery"
          />
        </section>

        {/* Time to Engage */}
        <section className="ttt-section ttt-engage-section">
          <h4  className="it-section-title text-center">Time to Engage</h4>
          <p className="ttt-section-intro">
          Teachers participated in interactive language enrichment sessions, building confidence in English and strengthening communication skills. Activities such as group discussions, presentations, role-plays and collaborative exercises helped make learning active, engaging and meaningful.
          </p>

          <PhotoGallery
            images={engagementImages}
            className="ttt-engage-gallery"
          />
        </section>

        {/* Trainer Sections */}
        {trainers.map((trainer, index) => (
          <section className="ttt-trainer-section pt-0" >

           

           

            <PhotoGallery
              images={trainer.images}
              className={`ttt-trainer-gallery  trainer-gallery-${index + 1}`}  
            />
          </section>
        ))}

      </div>
    </main>
  );
};

export default TrainTheTrainers;
