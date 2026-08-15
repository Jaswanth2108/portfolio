import { Link, NavLink } from 'react-router-dom'
import './index.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faEnvelope,
  faHome,
  faUser,
  faPen,
} from '@fortawesome/free-solid-svg-icons'
import {
  faLinkedin,
  faGithub,
} from '@fortawesome/free-brands-svg-icons'

const Sidebar = () => (
  <div className="nav-bar">
    <Link className="logo-link" to="/">
      <div className="logo-badge-sidebar">J</div>
      <span className="logo-subtitle-sidebar">jaswanth</span>
    </Link>
    
    <nav>
      <NavLink exact="true" activeclassname="active" to="/">
        <FontAwesomeIcon icon={faHome} color="#4d4d4e" />
      </NavLink>
      <NavLink
        exact="true"
        activeclassname="active"
        className="about-link"
        to="/about"
      >
        <FontAwesomeIcon icon={faUser} color="#4d4d4e" />
      </NavLink>
      <NavLink
        exact="true"
        activeclassname="active"
        className="blogs-link"
        to="/blogs"
      >
        <FontAwesomeIcon icon={faPen} color="#4d4d4e" />
      </NavLink>
      <NavLink
        exact="true"
        activeclassname="active"
        className="contact-link"
        to="/contact"
      >
        <FontAwesomeIcon icon={faEnvelope} color="#4d4d4e" />
      </NavLink>
    </nav>
    
    <ul>
      <li>
        <a
          target="_blank"
          rel="noreferrer"
          className="github-link"
          href="https://github.com/Jaswanth2108"
        >
          <FontAwesomeIcon icon={faGithub} color="#000000" />
        </a>
      </li>
      <li>
        <a
          target="_blank"
          rel="noreferrer"
          href="https://www.linkedin.com/in/pittala-jaswanth-kumar-43268a243/"
        >
          <FontAwesomeIcon icon={faLinkedin} color="#4d4d4e" />
        </a>
      </li>
      <li>
        <a
          target="_blank"
          rel="noreferrer"
          href="tel:+917993273882"
        >
          <svg className="phone-icon-sidebar" viewBox="0 0 24 24" fill="none" stroke="#4d4d4e" strokeWidth="2" style={{ width: '16px', height: '16px', display: 'block', margin: '0 auto' }}>
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
        </a>
      </li>
      <li>
        <a
          target="_blank"
          rel="noreferrer"
          href="mailto:pjaswanth234@gmail.com"
        >
          <FontAwesomeIcon icon={faEnvelope} color="#4d4d4e" />
        </a>
      </li>
    </ul>
  </div>
)

export default Sidebar
