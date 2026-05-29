import { useEffect, useState } from 'react'
import eventHero from '../assets/event-hero.png'
import weddingImage from '../assets/carousel-wedding.png'
import corporateImage from '../assets/carousel-corporate.png'
import birthdayImage from '../assets/carousel-birthday.png'
import engagementImage from '../assets/carousel-engagement.png'

const slides = [
  {
    image: eventHero,
    label: 'Signature planning',
    title: 'Premium event decor',
    alt: 'Premium event venue setup with planning details',
  },
  {
    image: weddingImage,
    label: 'Wedding',
    title: 'Floral stage experiences',
    alt: 'Elegant wedding mandap and reception stage decor',
  },
  {
    image: corporateImage,
    label: 'Corporate',
    title: 'Launch-ready venues',
    alt: 'Modern corporate event setup with stage lighting',
  },
  {
    image: birthdayImage,
    label: 'Birthday',
    title: 'Colorful family celebrations',
    alt: 'Colorful birthday party setup with dessert table',
  },
  {
    image: engagementImage,
    label: 'Engagement',
    title: 'Romantic outdoor evenings',
    alt: 'Outdoor engagement ceremony setup with floral arch',
  },
]

function HomeCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, 4200)

    return () => window.clearInterval(timer)
  }, [])

  function showPrevious() {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length)
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % slides.length)
  }

  return (
    <div className="home-carousel" aria-label="SLV Events service gallery">
      <div className="carousel-viewport">
        {slides.map((slide, index) => (
          <figure className={index === activeIndex ? 'carousel-slide active' : 'carousel-slide'} key={slide.title}>
            <img src={slide.image} alt={slide.alt} />
            <figcaption>
              <span>{slide.label}</span>
              <strong>{slide.title}</strong>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="carousel-controls">
        <button type="button" onClick={showPrevious} aria-label="Show previous event image">
          ‹
        </button>
        <div className="carousel-dots" aria-label="Choose event image">
          {slides.map((slide, index) => (
            <button
              className={index === activeIndex ? 'active' : ''}
              key={slide.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${slide.label} image`}
            />
          ))}
        </div>
        <button type="button" onClick={showNext} aria-label="Show next event image">
          ›
        </button>
      </div>
    </div>
  )
}

export default HomeCarousel
