import { useState } from "react";

export default function Envelope({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  function openInvitation() {
    if (isOpening) return;

    setIsOpening(true);

    window.setTimeout(() => {
      onOpen();
    }, 2600);
  }

  return (
    <section className={`cover-screen ${isOpening ? "cover-screen--opening" : ""}`}>
      <div className="cover-content">
        <p className="cover-eyebrow">YOU ARE CORDIALLY INVITED</p>

        <div className="envelope">
          <div className="invitation-paper">
            <span>C & I</span>
            <small>A celebration of love</small>
          </div>

          <div className="envelope-pocket" />

          <div className="envelope-flap">
            <div className="flap-front" />
            <div className="flap-back" />
          </div>

          <div className="wax-seal" aria-hidden="true">
            <span />
          </div>

          <button
            className="seal-button"
            type="button"
            onClick={openInvitation}
            aria-label="Open wedding invitation"
          />
        </div>

        <p className="cover-title">A Wedding Invitation</p>

        <button className="cover-open-button" onClick={openInvitation}>
          TAP THE SEAL TO OPEN
          <span aria-hidden="true">↓</span>
        </button>
      </div>

      <p className="cover-footer">
        CHINENYE & IKECHUKWU <span>✦</span> 18 DECEMBER 2027
      </p>
    </section>
  );
}
