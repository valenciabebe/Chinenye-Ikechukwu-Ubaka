import { useState } from "react";

import Envelope from "./components/Envelope.jsx";
import Countdown from "./components/Countdown.jsx";
import RSVP from "./components/RSVP.jsx";
import SectionHeading from "./components/SectionHeading.jsx";

import heroPhoto from "./assets/wedding-picturestest.png";

import { wedding, schedule, galleryImages } from "./weddingData.js";

export default function App() {
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const coupleNames = `${wedding.partnerOne} & ${wedding.partnerTwo}`;

  return (
    <>
      {!invitationOpened && (
        <Envelope onOpen={() => setInvitationOpened(true)} />
      )}

      <div className={`website ${invitationOpened ? "website--visible" : ""}`}>
        <header className="site-header">
          <a className="brand" href="#home">C <span>&</span> I</a>

          <nav aria-label="Main navigation">
            <a href="#home">Home</a>
            <a href="#story">Our story</a>
            <a href="#details">The day</a>
            <a href="#gallery">Gallery</a>
            <a href="#rsvp">RSVP</a>
          </nav>

          <a className="header-rsvp" href="#rsvp">RSVP</a>
        </header>

        <main>
          <section className="hero-section" id="home">
            <div
              className="hero-photo"
              style={{
                backgroundImage: `
                  linear-gradient(
                    rgba(6, 27, 18, 0.68),
                    rgba(6, 27, 18, 0.76)
                  ),
                  url(${heroPhoto})
                `,
              }}
            />

            <div className="hero-content">
              <span className="section-eyebrow">THE WEDDING OF</span>

              <h1>
                {wedding.partnerOne}
                <em>&</em>
                {wedding.partnerTwo}
              </h1>

              <div className="gold-divider" />

              <p className="hero-date">{wedding.dateLabel}</p>

              <p className="hero-invitation">
                Together with our families, we invite you to celebrate our union.
              </p>

              <a className="outline-button" href="#details">
                EXPLORE THE CELEBRATION
              </a>
            </div>

            <p className="hero-footer">
              A DAY TO REMEMBER <span>✦</span> A LOVE TO CELEBRATE
            </p>
          </section>

          <section className="story-section content-section" id="story">
            <SectionHeading eyebrow="A NOTE FROM US">Our story</SectionHeading>
            <p className="story-copy">{wedding.story}</p>
            <p className="story-signature">
              With love,
              <strong>{coupleNames}</strong>
            </p>
          </section>

          <section className="details-section content-section" id="details">
            <SectionHeading eyebrow="SAVE THE DATE">The celebration</SectionHeading>

            <div className="details-grid">
              <article>
                <span>WHEN</span>
                <h3>{wedding.dateLabel}</h3>
                <p>{wedding.ceremonyTime}</p>
              </article>

              <article>
                <span>WHERE</span>
                <h3>{wedding.venue}</h3>
                <p>{wedding.address}</p>
                <a href={wedding.mapUrl} target="_blank" rel="noreferrer">
                  GET DIRECTIONS ↗
                </a>
              </article>

              <article>
                <span>DRESS CODE</span>
                <h3>Celebrate in style</h3>
                <p>Traditional attire and formal celebration wear.</p>
              </article>
            </div>

            <div className="countdown-section">
              <span>COUNTING DOWN TO FOREVER</span>
              <Countdown />
            </div>
          </section>

          <section className="schedule-section content-section">
            <SectionHeading eyebrow="THE ORDER OF THE DAY">
              A beautiful day
            </SectionHeading>

            <div className="schedule-list">
              {schedule.map((item, index) => (
                <article className="schedule-item" key={item.title}>
                  <span className="schedule-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <time>{item.time}</time>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="gallery-section content-section" id="gallery">
            <SectionHeading eyebrow="MOMENTS WE CHERISH">
              A glimpse of us
            </SectionHeading>

            <div className="gallery-grid">
              {galleryImages.map((image) => (
                <button
                  className="gallery-card"
                  type="button"
                  key={image.title}
                  onClick={() => setSelectedPhoto(image)}
                >
                  <img src={image.url} alt={image.title} loading="lazy" />
                  <span>{image.title} ↗</span>
                </button>
              ))}
            </div>
          </section>

          <RSVP />
        </main>

        <footer className="site-footer">
          <strong>{wedding.initials}</strong>
          <p>Made with love, for a day filled with love.</p>
          <small>© 2027 · {coupleNames}</small>
        </footer>
      </div>

      {selectedPhoto && (
        <div
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
        >
          <button type="button" aria-label="Close image">×</button>
          <img src={selectedPhoto.url} alt={selectedPhoto.title} />
        </div>
      )}
    </>
  );
}
