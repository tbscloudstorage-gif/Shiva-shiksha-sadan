
import  { useRef, useState } from "react";
import Slider from "react-slick";
import type { Settings } from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const awards = [
  {
    image: "/assets/img/about/1.1.png",
    title: "Awarded by President of Mauritius in International Education Summit 2023 with delegations from seven countries including UK, Japan etc",
  },
  {
    image: "/assets/img/about/2.1.png",
    title: "Shiva Shiksha Sadan, Sonipat, was ranked No. 1 in Holistic Education at the 2023 Education Excellence Summit in Rohtak, in the presence of Haryana Education Minister Shri Kanwar Pal Gujjar and former Haryana minister Shri Manish Grover.",
  },
  {
    image: "/assets/img/about/3.1.png",
    title: "Shiva Shiksha Sadan received the Best School Award 2024 from EducationToday magazine.",
  },
  {
    image: "/assets/img/about/4.1.png",
    title: "Shiva Shiksha Sadan received the School Excellence Award 2024 at a ceremony hosted by the Dainik Bhaskar Group.",
  },
  {
    image: "/assets/img/about/5.1.png",
    title: "Shiva Shiksha Sadan’s Pre-Primary Happiness Curriculum earned an AAAA rating in the Best Practices for Foundational Years 2023 category.",
  },
  
];

export default function AwardsSlider() {
  const sliderRef = useRef<Slider | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const settings: Settings = {
    dots: false,
    infinite: true,
    speed: 600,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: false,
    autoplay: true,
    swipe: true,
    beforeChange: (_current, next) => {
      setActiveSlide(next);
    },
  };

  return (
    <section className="container awards-section  ">
      <div className="awards-container pt-130 pb-5 sm:pb-130 mb-2 sm:mb-120">
        <div className="awards-row">

          {/* Left Content */}
          <div className="awards-left">
            <div className="awards-content">
              <h4 className="it-section-title mb-5">
                Celebrating Our Journey of Excellence
                and Achievements
              </h4>

              <p className="awards-description " style={{marginTop : "24px"}}>
                Discover the remarkable milestones, prestigious
                recognitions, and achievements that reflect
                Shiva Shiksha Sadan's commitment to academic
                excellence and inspiring leadership.
              </p>
            </div>

            {/* Navigation */}
            <div className="awards-navigation">

              <button
                type="button"
                className="awards-arrow"
                aria-label="Previous award"
                onClick={() => sliderRef.current?.slickPrev()}
              >
                <span>←</span>
              </button>

              <div className="awards-dots">
                {awards.map((_, index) => (
                  <button
                    type="button"
                    key={index}
                    className={`awards-dot ${
                      activeSlide === index ? "active" : ""
                    }`}
                    aria-label={`Go to award ${index + 1}`}
                    aria-current={
                      activeSlide === index ? "true" : undefined
                    }
                    onClick={() =>
                      sliderRef.current?.slickGoTo(index)
                    }
                  />
                ))}
              </div>

              <button
                type="button"
                className="awards-arrow"
                aria-label="Next award"
                onClick={() => sliderRef.current?.slickNext()}
              >
                <span>→</span>
              </button>

            </div>
          </div>

          {/* Right Slider */}
          <div className="awards-right">
            <Slider ref={sliderRef} {...settings}>
              {awards.map((award, index) => (
                <div key={index}>
                  <div className="awards-slide">
                    <div className="awards-image">
                      <img
                        src={award.image}
                        alt={award.title}
                      />
                    </div>

                    <div className="awards-caption">
                      {/* <span className="awards-number">
                        {String(index + 1).padStart(2, "0")}.
                      </span> */}

                      <h3 className="awards-title">
                        {award.title}
                      </h3>

                      <span className="awards-line"></span>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>

        </div>
      </div>
    </section>
  );
}
