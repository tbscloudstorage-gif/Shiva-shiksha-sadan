// import React from "react";

const images = [
  "/assets/img/sports/1.jpg",
  "/assets/img/sports/2.jpg",
  "/assets/img/sports/3.jpg",
  "/assets/img/sports/4.jpg",
  "/assets/img/sports/5.jpg",
  "/assets/img/sports/6.jpg",
  "/assets/img/sports/7.jpg",
  "/assets/img/sports/8.jpg",
  "/assets/img/sports/9.jpg",
  "/assets/img/sports/10.jpg",
  "/assets/img/sports/11.jpg",
  "/assets/img/sports/12.jpg",
  "/assets/img/sports/13.jpg",
  "/assets/img/sports/14.jpg",
  "/assets/img/sports/15.jpg",
  "/assets/img/sports/16.jpg",
    "/assets/img/sports/17.jpg",
     "/assets/img/sports/18.jpg",
  "/assets/img/sports/19.jpg",
  "/assets/img/sports/20.jpg",
    "/assets/img/sports/21.jpg",
    "/assets/img/sports/22.jpg",
  "/assets/img/sports/23.jpg",
  "/assets/img/sports/24.jpg",
  "/assets/img/sports/25.jpg",
  "/assets/img/sports/26.jpg",
    "/assets/img/sports/27.jpg",
     "/assets/img/sports/28.jpg",
  "/assets/img/sports/29.jpg",
  "/assets/img/sports/30.jpg",
   

];
export default function ImageSection() {
  return (
    <section >
      <div className="container" style={{marginBottom:"150px" , marginTop: "100px"}}>
        <div className="row g-4">
          {images.map((image, index) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-4"
              key={index}
            >
              <div className="gallery-item">
                <img
                  src={image}
                  alt={`School gallery ${index + 1}`}
                  className="img-fluid"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .image-gallery-section {
          padding-right: 0;
          padding-top:60px;
          padding-bottom:160px;
          margin-bottom: 0;
          position: relative;
          z-index: 1;
        }

        .gallery-item {
        
        
           box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
    width: 100%;
    height: 419px;
          overflow: hidden;
          border-radius: 12px;
          background: #f5f5f5;
        }

        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }

        .gallery-item:hover img {
          transform: scale(1.05);
        }

        @media (max-width: 991px) {
          .image-galsectionlery- {
            padding: 50px 0;
          }

          .gallery-item {
            height:444px;
          }
        }

        @media (max-width: 575px) {
          .image-gallery-section {
            padding: 35px 15px;
          }

          .gallery-item {
            height: 444px;
            border-radius: 10px;
          }
        }
      `}</style>
    </section>
  );
}