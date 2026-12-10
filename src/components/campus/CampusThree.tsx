import { Link } from "react-router-dom";

export default function CampusThree() {
  return (
    <>
      {/* <!-- campus-area-start --> */}
      <section className="it-campus-area it-blog-style-2 white-bg z-index-1 pt-40 pb-95">
        <div className="container">
          <div className="it-campus-section-title-wrap mb-70">
            <div className="row align-items-end">
              <div className="col-xl-8 col-lg-7">
                <div className="it-campus-section-title-box">
                  <span className="it-section-subtitle">
                    
                  Life at Shiva
                  </span>
                  <h4 className="it-section-title">A World of Opportunities   <br />Beyond Academics
                  </h4>
                </div>
              </div>
              <div className="col-xl-4 col-lg-5">
                <div className="it-campus-text">
                  <p className="mb-0">At Shiva Shiksha Sadan, we believe learning extends beyond life-at-shiva. Through sports, healthcare support and technology-enabled learning spaces, we provide enriching opportunities that nurture students' physical well-being, curiosity and overall development. </p>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-4 col-lg-4 col-md-6 mb-35 wow itfadeUp" data-wow-duration=".9s"
              data-wow-delay=".3s">
              <div className="it-campus-item p-relative">
                <h4 className="it-campus-title"><Link className="border-line" to="/life-at-shiva#sports">Sports</Link></h4>
                <div className="it-campus-thumb">
                  <img src="assets/img/gallery/sports-home.JPG" alt="" />
                </div>
                <div className="it-campus-arrow">
                  <Link to="/life-at-shiva">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.0604 2.43985C19.0604 1.61142 18.3888 0.939849 17.5604 0.939849L4.0604 0.939848C3.23197 0.939848 2.5604 1.61142 2.5604 2.43985C2.5604 3.26828 3.23197 3.93985 4.0604 3.93985H16.0604V15.9398C16.0604 16.7683 16.732 17.4398 17.5604 17.4398C18.3888 17.4398 19.0604 16.7683 19.0604 15.9398L19.0604 2.43985ZM1.17285 18.8274L2.23351 19.8881L18.6211 3.50051L17.5604 2.43985L16.4997 1.37919L0.112191 17.7667L1.17285 18.8274Z" fill="currentcolor" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-4 col-md-6 mb-35 wow itfadeUp" data-wow-duration=".9s"
              data-wow-delay=".5s">
              <div className="it-campus-item p-relative">
                <h4 className="it-campus-title"><Link className="border-line" to="/life-at-shiva#healthcare">Healthcare
                </Link></h4>
                <div className="it-campus-thumb">
                  <img src="assets/img/about/hospital.JPG" alt="" />
                </div>
                <div className="it-campus-arrow">
                  <Link to="/life-at-shiva">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.0604 2.43985C19.0604 1.61142 18.3888 0.939849 17.5604 0.939849L4.0604 0.939848C3.23197 0.939848 2.5604 1.61142 2.5604 2.43985C2.5604 3.26828 3.23197 3.93985 4.0604 3.93985H16.0604V15.9398C16.0604 16.7683 16.732 17.4398 17.5604 17.4398C18.3888 17.4398 19.0604 16.7683 19.0604 15.9398L19.0604 2.43985ZM1.17285 18.8274L2.23351 19.8881L18.6211 3.50051L17.5604 2.43985L16.4997 1.37919L0.112191 17.7667L1.17285 18.8274Z" fill="currentcolor" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-4 col-md-6 mb-35 wow itfadeUp" data-wow-duration=".9s"
              data-wow-delay=".7s">
              <div className="it-campus-item p-relative">
                <h4 className="it-campus-title"><Link className="border-line" to="/life-at-shiva#clubs">Clubs
                </Link></h4>
                <div className="it-campus-thumb">
                  <img src="assets/img/about/about-4-2.jpg" alt="" />
                </div>
                <div className="it-campus-arrow">
                  <Link to="/life-at-shiva">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.0604 2.43985C19.0604 1.61142 18.3888 0.939849 17.5604 0.939849L4.0604 0.939848C3.23197 0.939848 2.5604 1.61142 2.5604 2.43985C2.5604 3.26828 3.23197 3.93985 4.0604 3.93985H16.0604V15.9398C16.0604 16.7683 16.732 17.4398 17.5604 17.4398C18.3888 17.4398 19.0604 16.7683 19.0604 15.9398L19.0604 2.43985ZM1.17285 18.8274L2.23351 19.8881L18.6211 3.50051L17.5604 2.43985L16.4997 1.37919L0.112191 17.7667L1.17285 18.8274Z" fill="currentcolor" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- campus-area-end --> */}
    </>
  )
}
