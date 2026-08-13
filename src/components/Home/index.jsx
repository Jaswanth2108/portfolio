import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './index.scss'
import AnimatedLetters from '../AnimatedLetters'
import Logo from './Logo'
import MouseTrail from '../MouseTrail'
import Background from './Background'

const Home = () => {
  const [letterClass, setLetterClass] = useState('text-animate')
  const [showTrail, setShowTrail] = useState(false)
  const nameArray = ['a', 's', 'w', 'a', 'n', 't', 'h']
  const jobArray = ['W', 'e', 'b', ' ', 'D', 'e', 'v', 'e', 'l', 'o', 'p', 'e', 'r', '.']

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
      <Background />
      <div className="container home-page">
        <div className="text-zone">
          <h1>
            <span className={letterClass}>H</span>
            <span className={`${letterClass} _12`}>i</span>
            <span className={`${letterClass} _12`}>,</span>
            <br />
            <span className={`${letterClass} _13`}>I</span>
            <span className={`${letterClass} _14`}>'m</span>
            {' '}
            <span className="logo-initial-j">J</span>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={nameArray}
              idx={15}
            />
            <br />
            <AnimatedLetters
              letterClass={letterClass}
              strArray={jobArray}
              idx={22}
            />
          </h1>
          <h2>Python Developer / Full Stack Engineer / Deep Learning Specialist</h2>
          <Link to="/contact" className="flat-button">
            CONTACT ME
          </Link>
        </div>
        <Logo />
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

export default Home
