import FacebookEmbed from "../FacebookEmbed"

export default function FacebookSection() {
  return (
    <>
   {/* <!-- brand-area-start --> */}
   <div className="it-brand-3-area  z-index-1 pt-130 pb-110">
      <img className="it-brand-3-shape-1 d-none d-xl-block" src="assets/img/shape/brand-3-1.png" alt="" />
      <div className="container">
         <div className="row ">
            <div className="col-xl-6 col-lg-6 wow itfadeLeft d-flex justify-content-start align-items-center"  data-wow-duration=".9s"
                  data-wow-delay=".5s">
               <div className="it-brand-3-left">
                  <div className="it-brand-section-title-box mb-35">
                     
                     <h4 className="it-section-title">See What’s New at  <br/>Shiva on Facebook</h4>
                  </div>
                  <div className="it-brand-btn">
                     <a href="/https://www.facebook.com/shivashikshasadansnp" className="it-btn-yellow theme-bg border-radius-100">
                        <span>
                           <span className="text-1"> Follow Us</span>
                           <span className="text-2"> Follow Us</span>
                        </span>
                        <i>
                           <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M15.0544 8.1364C15.4058 7.78492 15.4058 7.21508 15.0544 6.8636L9.3268 1.13604C8.97533 0.784567 8.40548 0.784567 8.05401 1.13604C7.70254 1.48751 7.70254 2.05736 8.05401 2.40883L13.1452 7.5L8.05401 12.5912C7.70254 12.9426 7.70254 13.5125 8.05401 13.864C8.40548 14.2154 8.97533 14.2154 9.3268 13.864L15.0544 8.1364ZM0.417969 7.5V8.4H14.418V7.5V6.6H0.417969V7.5Z" fill="currentcolor" />
                           </svg>
                        </i>
                     </a>
                  </div> 
               </div>
            </div>
            <div className="col-xl-6 col-lg-6 wow itfadeRight" data-wow-duration=".9s"
                  data-wow-delay=".7s">
                    
                 <FacebookEmbed/>
            </div>
         </div>
      </div>
   </div> 
   {/* <!-- brand-area-end --> */}
    </>
  )
}
