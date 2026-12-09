
import HeaderOne from "@/layouts/headers/HeaderOne";
import Breadcrumb from "../breadcrumb/Breadcrumb";
import FooterThree from "@/layouts/footers/FooterThree";

export default function ourmotto() {
  return (
    <>
      <HeaderOne />

      <Breadcrumb
        title="Mission & Vision"
        subtitle="Mission & Vision"
        breadcrumb_img="/assets/img/about/mission-brd.png"
      />

      {/* About Area Start */}
      <section className="it-about-area it-about-style-3 z-index-1 gray-bg pt-120 pb-130">
        <div className="container">
          <div className="row align-items-center">

            {/* Left Image Section */}
            <div
              className="col-lg-6 order-1 order-lg-0 wow itfadeLeft"
              data-wow-duration=".9s"
              data-wow-delay=".5s"
            >
              <div className="it-about-left z-index-1">
                <div className="row gx-0">

                  <div className="col-lg-12 col-md-6 principal-message" >
                    <div className="it-about-thumb style-1 z-index-1">
                      <img
                        src="assets/img/about/mission.png"
                        alt="Shiva Shiksha Sadan"
                      style={{height:"550px" , borderRadius:"14px"}} />
                    </div>

               
                  </div>

                

                </div>
              </div>
            </div>

            {/* Right Content Section */}
            <div
              className="col-lg-6 order-0 order-lg-1 wow itfadeRight"
              data-wow-duration=".9s"
              data-wow-delay=".7s"
            >
              <div className="it-about-right">
                  <span className="it-section-subtitle yellow-style">Misison & Vision</span>

                <div className="it-about-section-title-box mb-25">
               
<h4>Mission</h4>
                </div>

               <ul>
                <li style={{marginBottom:"15px"}}> Integrate technology with education to prepare students for a dynamic digital future.</li>
                <li style={{marginBottom:"15px"}}> Instil timeless values of honesty, empathy, respect, and responsibility in every learner.</li>
                <li style={{marginBottom:"15px"}}> Encourage creativity and innovation by combining modern tools with traditional wisdom.</li>
                <li style={{marginBottom:"15px"}}> Celebrate culture and diversity while fostering global awareness and ethical citizenship.</li>
                <li style={{marginBottom:"15px"}}> Promote lifelong learning through resilience, adaptability and the responsible use of technology.</li>
               </ul>
               <h4>Vision</h4>
               <p>We envision a school that harmonizes tradition with innovation, where every child is nurtured to grow into a compassionate, creative and confident individual. We aim to cultivate critical thinkers and problem-solvers who are prepared for the challenges of tomorrow. Our objective is to inspire lifelong learners who contribute meaningfully to both local and global communities.</p>
                   

                </div>

              </div>
            </div>

          </div>
      </section>
      {/* About Area End */}

      <FooterThree />
    </>
  );
}
