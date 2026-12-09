
import HeaderOne from "@/layouts/headers/HeaderOne";
import Breadcrumb from "../breadcrumb/Breadcrumb";
import FooterThree from "@/layouts/footers/FooterThree";

export default function ourmotto() {
  return (
    <>
      <HeaderOne />

      <Breadcrumb
        title="School Motto"
        subtitle="School Motto"
        breadcrumb_img="/assets/img/about/motto.png"
      />

      {/* About Area Start */}
      <section className="it-about-area it-about-style-3 z-index-1 gray-bg pt-190 pb-130">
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
                        src="assets/img/about/motto-side-image.jpeg"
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

                <div className="it-about-section-title-box mb-25">
               

                </div>

                <div className="it-about-text"> 
 <p style={{fontStyle:"italic"}}><strong >“Swayameva Mrugendrata” (स्वयमेव मृगेन्द्रता) </strong> is a Sanskrit phrase meaning “Leadership (or Kingship) is achieved by one's own merit and actions.” Taken from the Hitopadesha, it signifies that true authority is earned through competence, bravery, and self-reliance, rather than conferred by others, just as a lion becomes the king of the forest without a coronation.</p>
                  <p><strong>Breakdown of the phrase:</strong></p>
                  <p className="mb-25">
                  
                 Swayameva (स्वयमेव): By oneself / on one's own. Mrugendrata (मृगेन्द्रता): The state of being the king of beasts (Lion).
                  </p>

<p><strong>Contextual Meaning:</strong></p>
                  <p className="mb-45">
                  
                  
                   Self-made leadership: The full shloka (nābhiṣeko na saṃskāraḥ siṃhasya kriyate vane...) highlights that a lion isn't appointed, nor crowned by rituals; it earns its status through its own grit and strength. Individual effort: It is a motivational phrase emphasizing that one should rely on their own efforts to win in life. It is often used to inspire self-confidence and remind people that their actions dictate their success.
                  </p>

                   

                </div>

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
