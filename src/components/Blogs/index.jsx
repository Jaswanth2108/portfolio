import React, { useEffect, useState, useCallback, useRef } from 'react'
import AnimatedLetters from '../AnimatedLetters'
import CardComponent from './Cards'
import './index.scss'

const Blogs = () => {
  const [letterClass, setLetterClass] = useState('text-animate')
  const [activeCard, setActiveCard] = useState(null)
  const [cardState, setCardState] = useState('idle')
  const hiddenCardRef = useRef(null)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 3000)
    return () => clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    if (cardState !== 'idle') {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [cardState])

  const data = [
    {
      title: 'Xception CNN Classifier',
      category: 'Deep Learning',
      content: (
        <>
          <p>
            The core of this system lies in the application of the Xception architecture, utilizing depthwise separable convolutions to achieve high performance with a highly efficient parameter footprint. By initiating with ImageNet weights, the model was fine-tuned specifically to classify 80+ distinct Ayurvedic herbs based on leaf structures.
          </p>
          <h2>Transfer Learning & Fine-Tuning</h2>
          <p>
            We froze the base layer parameters to leverage low-level visual features (edges, textures) and added custom dense layers at the output for our 80-class target labels. Dilation, dropout, and batch normalization were applied to optimize convergence and mitigate overfitting.
          </p>
          <h2>Performance Outcomes</h2>
          <p>
            The model reached high validation scores. Using learning rate schedules and early stopping, convergence was achieved within 30 epochs with robust generalization capabilities.
          </p>
        </>
      )
    },
    {
      title: 'Custom Dataset Augmentation',
      category: 'Data Augmentation',
      content: (
        <>
          <p>
            To train the CNN model, a custom dataset representing 80+ Indian Ayurvedic medicinal herbs was collected under natural conditions. Since deep learning models require vast amounts of data, advanced image preprocessing and augmentation techniques were applied.
          </p>
          <h2>Augmentation Pipeline</h2>
          <p>
            Using libraries like OpenCV and Pillow, we augmented the leaf images via random rotations, zoom, horizontal/vertical flips, shear mapping, and brightness/contrast adjustments. This simulated varied lighting, angles, and background contexts.
          </p>
          <h2>Generalization Strength</h2>
          <p>
            The augmentation expanded the dataset size ten-fold, allowing the Xception network to generalize effectively to on-device photos taken in real-world scenarios.
          </p>
        </>
      )
    },
    {
      title: 'Streamlit Dashboard',
      category: 'Web Application',
      content: (
        <>
          <p>
            An interactive dashboard was developed using Streamlit to make the deep learning model accessible to clinical researchers, practitioners, and students.
          </p>
          <h2>Real-time Inference</h2>
          <p>
            Users can drag and drop leaf images directly onto the dashboard. The application runs the image through the preprocessing pipeline (resizing, scaling, normalization) and generates predictions in real time.
          </p>
          <h2>Data Visualization</h2>
          <p>
            The dashboard displays prediction confidence percentages in clean bar charts, alongside the herb's common botanical names, therapeutic applications, and traditional Ayurvedic properties.
          </p>
        </>
      )
    },
    {
      title: 'Evaluation Metrics',
      category: 'Metrics & Testing',
      content: (
        <>
          <p>
            Evaluating a multi-class deep learning model requires going beyond simple accuracy. We built comprehensive test pipelines to measure precision, recall, and F1-score across all 80+ herb species.
          </p>
          <h2>Confusion Matrix Analysis</h2>
          <p>
            A confusion matrix was generated to track inter-class misclassification patterns. This helped identify species with similar leaf structures (e.g., Tulsi and Mint) and adjust model weights accordingly.
          </p>
          <h2>Prognosis Precision</h2>
          <p>
            The resulting F1-score verified the model's reliability, demonstrating that the system is ready to be used as an educational decision-support tool.
          </p>
        </>
      )
    },
    {
      title: 'RESTful Inference API',
      category: 'Cloud Deployment',
      content: (
        <>
          <p>
            To support integration with mobile apps and other web projects, the leaf classification model was wrapped in a lightweight, high-performance RESTful API.
          </p>
          <h2>Modular Backend</h2>
          <p>
            The API accepts POST requests containing base64-encoded leaf images. It decodes the image, runs the Xception inference session, and returns predictions and confidence levels as structured JSON objects.
          </p>
          <h2>Scalability</h2>
          <p>
            The modular API design allows future upgrades (such as retraining the model on more species) to be deployed instantly without requiring updates to client-side interfaces.
          </p>
        </>
      )
    }
  ]

  const displayData = [...data, ...data]

  const handleCardClick = useCallback((cardData, rect, cardIndex, element) => {
    if (cardState !== 'idle' || activeCard) return
    element.style.visibility = 'hidden'
    hiddenCardRef.current = element
    setActiveCard({ data: cardData, rect, cardIndex })
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setCardState('popped')
      })
    })
  }, [cardState, activeCard])

  const handleOverlayCardClick = useCallback(() => {
    if (cardState === 'popped') {
      setCardState('expanded')
    }
  }, [cardState])

  const restoreFlowCard = useCallback(() => {
    if (hiddenCardRef.current) {
      hiddenCardRef.current.style.visibility = ''
      hiddenCardRef.current = null
    }
  }, [])

  const triggerClose = useCallback(() => {
    if (cardState === 'idle' || cardState === 'closing') return
    setCardState('closing')
    setTimeout(restoreFlowCard, 500)
    setTimeout(() => {
      setActiveCard(null)
      requestAnimationFrame(() => setCardState('idle'))
    }, 700)
  }, [cardState, restoreFlowCard])

  const handleClose = useCallback((e) => {
    e.stopPropagation()
    triggerClose()
  }, [triggerClose])

  const handleBackdropClick = useCallback(() => {
    triggerClose()
  }, [triggerClose])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (cardState !== 'idle' && cardState !== 'closing') {
          e.preventDefault()
          triggerClose()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [triggerClose, cardState])

  const isFlowPaused = cardState !== 'idle'

  const renderRow = (prefix, directionClass) => (
    <div className={`marquee-row ${directionClass}`}>
      <div className="marquee-content">
        {displayData.map((item, index) => (
          <CardComponent
            key={`${prefix}1-${index}`}
            data={item}
            cardIndex={index}
            onClick={handleCardClick}
          />
        ))}
      </div>
      <div className="marquee-content" aria-hidden="true">
        {displayData.map((item, index) => (
          <CardComponent
            key={`${prefix}2-${index}`}
            data={item}
            cardIndex={index}
            onClick={handleCardClick}
          />
        ))}
      </div>
    </div>
  )

  return (
    <>
      <div className={`container blogs-page ${isFlowPaused ? 'flow-paused' : ''}`}>
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={['P', 'r', 'o', 'j', 'e', 'c', 't', 's']}
              idx={15}
            />
          </h1>
        </div>
        <div className="cards-container">
          <div className="isometric-grid">
            {renderRow('a', 'left')}
            {renderRow('b', 'right')}
            {renderRow('c', 'left marquee-third')}
            {renderRow('d', 'right marquee-fourth')}
            {renderRow('e', 'left marquee-fifth')}
          </div>
        </div>
      </div>

      {activeCard && (
        <div
          className={`blog-backdrop ${cardState}`}
          onClick={handleBackdropClick}
        />
      )}

      {activeCard && (
        <div
          className={`blog-card-overlay ${cardState}`}
          style={{
            '--origin-x': `${activeCard.rect.left + activeCard.rect.width / 2}px`,
            '--origin-y': `${activeCard.rect.top + activeCard.rect.height / 2}px`,
            '--origin-w': `${activeCard.rect.width}px`,
            '--origin-h': `${activeCard.rect.height}px`,
          }}
          onClick={handleOverlayCardClick}
        >
          <div className="card-flipper">
            <div className="card-front">
              <CardComponent
                data={activeCard.data}
                cardIndex={activeCard.cardIndex}
                isOverlay
              />
            </div>
            <div className="card-back">
              <button className="close-btn" onClick={handleClose}>
                <span className="close-icon"></span>
              </button>
              <div className="card-back-inner">
                <article className="blog-article">
                  <h1>{activeCard.data.title}</h1>
                  <div className="article-meta">
                    <span>{activeCard.data.category}</span>
                    <span className="meta-dot">·</span>
                    <span>Ayurvedic Leaf CNN</span>
                    <span className="meta-dot">·</span>
                    <span>2024 Project Scope</span>
                  </div>
                  <div className="article-content-body">
                    {activeCard.data.content}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="loader-active">
        <div className="loader-inner pacman">
          <div />
          <div />
          <div />
          <div />
          <div />
        </div>
      </div>
    </>
  )
}

export default Blogs
