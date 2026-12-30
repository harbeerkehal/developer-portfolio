import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectScreenshot } from '../data/projects';

import './DesktopGallery.css';

interface DesktopGalleryProps {
  screenshots: ProjectScreenshot[];
  title: string;
  variant: 'card' | 'case';
}

function DesktopGallery({
  screenshots,
  title,
  variant,
}: DesktopGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<string[]>([]);

  if (!screenshots.length) {
    return null;
  }

  const index = activeIndex % screenshots.length;
  const screenshot = screenshots[index];
  const src = variant === 'card'
    ? screenshot.previewSrc
    : screenshot.src;

  function move(direction: number) {
    setActiveIndex((previous) =>
      (previous + direction + screenshots.length) % screenshots.length
    );
  }

  return (
    <figure
      className={`desktop-gallery desktop-gallery--${variant}`}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
      onKeyDown={(event) => {
        if (screenshots.length < 2) return;

        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          move(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          move(1);
        }
      }}
    >
      <div className="desktop-gallery-stage">
        {failedImages.includes(src) ? (
          <p className="desktop-gallery-unavailable">
            Screenshot unavailable
          </p>
        ) : (
          <img
            key={src}
            className="desktop-gallery-image"
            src={src}
            alt={screenshot.alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() =>
              setFailedImages((previous) =>
                previous.includes(src) ? previous : [...previous, src]
              )
            }
          />
        )}
      </div>

      <figcaption className="desktop-gallery-toolbar">
        <div className="desktop-gallery-caption">
          <span
            className="desktop-gallery-label"
            aria-live="polite"
            aria-atomic="true"
          >
            {screenshot.label}
          </span>

          <span className="desktop-gallery-note">
            Original application screenshot
          </span>
        </div>

        {screenshots.length > 1 && (
          <div className="desktop-gallery-controls">
            <span
              className="desktop-gallery-count"
              aria-label={`Screenshot ${index + 1} of ${screenshots.length}`}
            >
              {index + 1} / {screenshots.length}
            </span>

            <button
              type="button"
              className="desktop-gallery-button"
              aria-label="Previous screenshot"
              onClick={() => move(-1)}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="desktop-gallery-button"
              aria-label="Next screenshot"
              onClick={() => move(1)}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </figcaption>
    </figure>
  );
}

export default DesktopGallery;
