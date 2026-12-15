import { useState } from "react";
import Popup from "reactjs-popup";
import {Link} from "react-router-dom"
import "reactjs-popup/dist/index.css";

const popupBanner = `${import.meta.env.BASE_URL}assets/img/about/popup-banner.jpeg`;

export default function Home() {
  const [isPopupOpen, setIsPopupOpen] = useState(true);

  return (
    <>
      <Popup
        open={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        modal
        lockScroll={false}
        closeOnDocumentClick
        closeOnEscape
        className="sss-home-popup"
      >
       <div className="sss-home-popup__body">
  <div className="sss-home-popup__actions">
    <button
      type="button"
      className="sss-home-popup__close"
      aria-label="Close admissions popup"
      onClick={() => setIsPopupOpen(false)}
    >
      ×
    </button>
  </div>

 <Link to="/happiness-curriculum"> <img
    src={popupBanner}
    alt="Shiva Shiksha Sadan Class PP-I admissions announcement for 2027–28"
    className="sss-home-popup__image"
  /></Link> 
</div>
      </Popup>

      {/* Keep your existing Home page sections here. */}
    </>
  );
}