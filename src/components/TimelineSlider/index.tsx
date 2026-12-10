
import  { useState, useEffect, useRef } from "react";

const slides = [
  {
    title: " TEDx Events & Inspiring Talks",
    image: "/assets/img/about/rr.png",
     mobileImage : "/assets/img/about/banner-3-mobile.png",
    link: "/tedx",
  },
  {
    title: "Teacher's Awards & Recognition",
    image: "/assets/img/about/banner-awards.png",
    mobileImage : "/assets/img/about/banner-1-mobile.png",
    link: "/awards-&-honors",
  },
  {
    title: "Student Achievements & Honours",
    image: "/assets/img/about/ach.png",
     mobileImage : "/assets/img/about/banner-2-mobile.png",
    link: "/awards-&-honors",
  },
  // {
  //   title: "School Awards & Accolades",
  //   image: "/assets/img/about/schl.png",
  //    mobileImage : "/assets/img/about/banner-3-mobile.png",
  //   link: "/",
  // },
  
];

const SLIDE_DURATION = 4000;

export default function TimelineSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

 const activeRef = useRef<number>(0);
const startRef = useRef<number | null>(null);
const frameRef = useRef<number | null>(null);
  const [paused, setPaused] = useState(false);

useEffect(() => {
  if (paused) return;

  startRef.current = null;

  const animate = (timestamp: number) => {
    if (startRef.current === null) {
      startRef.current = timestamp;
    }

    const elapsed = timestamp - startRef.current;

    const percentage = Math.min(
      elapsed / SLIDE_DURATION,
      1
    );

    setProgress(percentage);

    if (percentage >= 1) {
      const nextIndex =
        (activeRef.current + 1) % slides.length;

      activeRef.current = nextIndex;
      setActiveIndex(nextIndex);
      setProgress(0);
      startRef.current = timestamp;
    }

    frameRef.current = requestAnimationFrame(animate);
  };

  frameRef.current = requestAnimationFrame(animate);

  return () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  };
}, [paused]);

const handleTimelineClick = (index: number) => {    activeRef.current = index;
    setActiveIndex(index);
    setProgress(0);

    // Restart the animation timer
    setPaused(true);
  };

  useEffect(() => {
    if (!paused) return;

    const id = requestAnimationFrame(() => {
      setPaused(false);
    });

    return () => cancelAnimationFrame(id);
  }, [paused]);

  // Progress position between timeline points
  const currentPosition =
    activeIndex === slides.length - 1
      ? 100
      : ((activeIndex + progress) /
          (slides.length - 1)) *
        100;

  return (
    <>
    <section className="container mb-40 mt-40" id="mobile-section">
         <div className="it-campus-section-title-wrap mb-40"  id="new" >
            <div className="row align-items-end">
              <div className="col-xl-8 col-lg-7">
                <div className="it-campus-section-title-box">
                  <span className="it-section-subtitle">
                   
                    Shiva Highlights
                  </span>
                  <h4 className="it-section-title">Education Is More Than Learning. <br/>It's a Foundation for Life.</h4>
                </div>
              </div>
              <div className="col-xl-4 col-lg-5">
                <div className="it-campus-text">
                  <p className="mb-0"> At Shiva Shiksha Sadan, we focus on holistic development through quality education, sports, extracurricular activities, and life skills, nurturing well-rounded individuals ready for the future.

 </p>
                </div>
              </div>
            </div>
          </div>

        </section>

    <section className="school-timeline-section mb-40 pb-40">
      <div className="school-timeline-wrapper">

        {/* Full background image slider */}
     <div className="school-timeline-images">
  {slides.map((slide, index) => (
    <a
      key={index}
      href={slide.link}
      className={`school-timeline-img ${
        activeIndex === index ? "active" : ""
      }`}
      style={{
        display: "block",
        position: "absolute",
        inset: 0,
        pointerEvents: activeIndex === index ? "auto" : "none",
      }}
      tabIndex={activeIndex === index ? 0 : -1}
      aria-label={`Explore ${slide.title}`}
    >
      <img className="desktop-img-timeline"
        src={slide.image}
        alt={slide.title}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <img className="mobile-img-timeline"
        src={slide.mobileImage}
        alt={slide.title}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </a>
  ))}
</div>

        {/* White timeline overlay */}
        <div className="school-timeline-overlay">

          <div className="school-timeline-list">

            {/* Grey vertical line */}
            <div className="school-timeline-track" />

            {/* Animated green progress line */}
            <div
              className="school-timeline-progress"
              style={{
                height: `${
                  currentPosition * 0.75
                }%`,
              }}
            />

            {/* Timeline points */}
            {slides.map((slide, index) => (
              <button
                type="button"
                key={index}
                className={`school-timeline-point ${
                  activeIndex === index
                    ? "active"
                    : ""
                } ${
                  activeIndex > index
                    ? "completed"
                    : ""
                }`}
                onClick={() =>
                  handleTimelineClick(index)
                }
                aria-label={`Show ${slide.title}`}
                aria-current={
                  activeIndex === index
                    ? "step"
                    : undefined
                }
              >
                <span className="school-timeline-circle">
                  {activeIndex === index ? (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  ) : (
                    <span className="school-timeline-dot" />
                  )}
                </span>

                <span className="school-timeline-text">
                  {slide.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
