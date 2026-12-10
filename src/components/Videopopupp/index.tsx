import { useState } from "react";
import Popup from "reactjs-popup";
import YouTube from "react-youtube";
import "reactjs-popup/dist/index.css";
// import "./admissions-short-popup.css";

const playerOptions = {
  width: "100%",
  height: "100%",
  playerVars: {
    playsinline: 1,
    controls: 1,
  },
};

export default function AdmissionsShortPopup() {
  const [isOpen, setIsOpen] = useState(true);

  const closePopup = () => setIsOpen(false);

  if (!isOpen) return null;

  return (
    <Popup
      open={isOpen}
      onClose={closePopup}
      modal
      lockScroll
      closeOnDocumentClick
      closeOnEscape
      className="sss-admissions-short"
    >
      <div className="sss-admissions-short__body">
        <div className="sss-admissions-short__actions">
          <button
            type="button"
            className="sss-admissions-short__close"
            aria-label="Close admissions video"
            onClick={closePopup}
          >
            ×
          </button>
        </div>

        <YouTube
          videoId="prqI9DQ-qpM"
          title="Shiva Shiksha Sadan admissions video"
          className="sss-admissions-short__video"
          opts={playerOptions}
          onReady={({ target }) => {
            target.setVolume(100);
            target.unMute();
            target.playVideo();
          }}
          onEnd={closePopup}
        />
      </div>
    </Popup>
  );
}