import React, { useEffect } from 'react'
import './index.scss'
import TagCloud from 'TagCloud'

const Sphere = () => {
  const setSphereRadius = () => {
    const container = '.tagcloud'
    const texts = [
      'Python',
      'C',
      'Java',
      'MySQL',
      'SQL',
      'Streamlit',
      'TensorFlow',
      'Keras',
      'OpenCV',
      'NumPy',
      'Pandas',
      'HTML',
      'CSS',
      'JavaScript',
      'Git',
      'GitHub',
    ]

    const options = {
      radius: window.innerWidth <= 768 ? 120 : 300,
      maxSpeed: 'fast',
      initSpeed: 'fast',
      keep: false,
    }

    const existingSphere = document.querySelector(container)
    if (existingSphere) {
      existingSphere.innerHTML = ''
    }

    TagCloud(container, texts, options)
  }

  const debounce = (func, delay) => {
    let timeout
    return () => {
      clearTimeout(timeout)
      timeout = setTimeout(func, delay)
    }
  }

  useEffect(() => {
    setSphereRadius()

    const debouncedSetSphereRadius = debounce(setSphereRadius, 300)
    window.addEventListener('resize', debouncedSetSphereRadius)

    return () => {
      window.removeEventListener('resize', debouncedSetSphereRadius)
    }
  }, [])

  return (
    <>
      <div className="Sphere">
        <span className="tagcloud"></span>
      </div>
    </>
  )
}

export default Sphere
