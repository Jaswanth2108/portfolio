import { useEffect, useState } from 'react'
import AnimatedLetters from '../AnimatedLetters'
import Sphere from './Sphere'
import MouseTrail from '../MouseTrail'

const About = () => {
  const [letterClass, setLetterClass] = useState('text-animate')
  const [showTrail, setShowTrail] = useState(false)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 4000)

    const trailTimeout = setTimeout(() => {
      setShowTrail(true)
    }, 1000)

    return () => {
      clearTimeout(timeoutId)
      clearTimeout(trailTimeout)
    }
  }, [])
  
  return (
    <>
      <div className="container about-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={['A', 'b', 'o', 'u', 't', ' ', 'M', 'e']}
              idx={15}
            />
          </h1>
          <p>
            I am a passionate, detail-oriented Computer Science Engineering graduate from <strong>Lendi Institute of Engineering and Technology (2024)</strong>. My fields of expertise lie in both full-stack software development and implementing advanced artificial intelligence modules, particularly Convolutional Neural Networks (CNNs).
          </p>
          <p>
            Professionally, I started my journey as a <strong>Python Developer</strong> at <strong>Volksskatt Infotech Private Limited</strong> in May 2026, where I design backend services, write clean pythonic code, and implement scalable data processing systems.
          </p>
          <p>
            I thrive on problem solving, building highly structured applications, and applying modern design principles to solve real-world problems. I have completed several virtual internships (Zscaler, Fortinet, Alteryx, Celonis, Salesforce, PaloAlto) focusing on network security, process automation, cloud systems, and database queries.
          </p>
          <p>
            In my spare time, I love researching deep learning architectures (like Xception CNN) and developing applications (using Python and Streamlit) that connect neural network models to clean, intuitive user interfaces.
          </p>
        </div>
        <Sphere />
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
      {showTrail && <MouseTrail />}
    </>
  )
}

export default About
