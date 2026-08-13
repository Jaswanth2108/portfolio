import { useEffect, useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import AnimatedLetters from '../AnimatedLetters'
import './index.scss'
import { MapContainer, Marker, Popup } from 'react-leaflet'
import { createTileLayerComponent } from '@react-leaflet/core'
import L from 'leaflet'
import '@maplibre/maplibre-gl-leaflet'

import mapStyle from './mapStyle.json'

const createVectorTileLayer = (props, context) => {
  const instance = L.maplibreGL({
    style: mapStyle,
    pixelRatio: window.devicePixelRatio || 1,
    ...props
  })
  return { instance, context }
}

const updateVectorTileLayer = (instance, props, prevProps) => {
  if (props.style !== prevProps.style) {
    if (instance.getMaplibreMap) {
      instance.getMaplibreMap().setStyle(props.style);
    }
  }
}

const VectorTileLayer = createTileLayerComponent(
  createVectorTileLayer,
  updateVectorTileLayer
)

const Contact = () => {
  const [letterClass, setLetterClass] = useState('text-animate')
  const refForm = useRef()

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 4000)

    return () => {
      clearTimeout(timeoutId)
    }
  }, [])

  const sendEmail = (e) => {
    e.preventDefault()

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (serviceId && templateId && publicKey) {
      emailjs
        .sendForm(serviceId, templateId, refForm.current, publicKey)
        .then(
          () => {
            alert('Message successfully sent!')
            window.location.reload(false)
          },
          (err) => {
            console.error('EmailJS error:', err)
            alert('Failed to send the message, please try again. Error: ' + err.text)
          }
        )
    } else {
      // Local fallback simulation when EmailJS config keys are not loaded
      const formData = new FormData(refForm.current)
      const name = formData.get('from_name')
      const subject = formData.get('subject')
      
      alert(`Thank you, ${name}! Your simulated message about "${subject}" has been successfully sent to Jaswanth.`)
      refForm.current.reset()
    }
  }

  // Bobbili, Vizianagaram coordinates in India
  const position = [18.5670, 83.3667]

  return (
    <>
      <div className="container contact-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={['C', 'o', 'n', 't', 'a', 'c', 't', ' ', 'M', 'e']}
              idx={15}
            />
          </h1>
          <p>
            I am currently looking for entry-level roles in software development, full-stack programming, or cloud/AI solutions. If you have any opportunities, collaborations, or questions, please don't hesitate to reach out!
          </p>
          <div className="contact-form">
            <form ref={refForm} onSubmit={sendEmail}>
              <input type="hidden" name="to_name" value="Jaswanth" />
              <ul>
                <li className="half">
                  <input placeholder="Name" type="text" name="from_name" required />
                </li>
                <li className="half">
                  <input
                    placeholder="Email"
                    type="email"
                    name="reply_to"
                    required
                  />
                </li>
                <li>
                  <input
                    placeholder="Subject"
                    type="text"
                    name="subject"
                    required
                  />
                </li>
                <li>
                  <textarea
                    placeholder="Message"
                    name="message"
                    required
                  ></textarea>
                </li>
                <li>
                  <input type="submit" className="flat-button" value="SEND MESSAGE" />
                </li>
              </ul>
            </form>
          </div>
        </div>
        <div className="info-map">
          Pittala Jaswanth Kumar,
          <br />
          Bobbili, Vizianagaram District,
          <br />
          Andhra Pradesh, India
          <br />
          <span className="mail">pjaswanth234@gmail.com</span>
        </div>
        <div className="map-wrap">
          <MapContainer
            center={position}
            zoom={13}
            scrollWheelZoom={true}
          >
            <VectorTileLayer />
            <Marker position={position}>
              <Popup>Jaswanth lives here, let's connect!</Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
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
export default Contact
