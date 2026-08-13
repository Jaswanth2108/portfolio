import './index.scss'

const Logo = () => {
  return (
    <div className="logo-container-3d">
      {/* 3D Extrusion Side (Back layer in 3D space) - colored cyan */}
      <div className="logo-layer back-layer">
        <svg viewBox="0 0 500 500" aria-hidden="true">
          <path 
            d="M 250, 80 L 370, 80 L 370, 320 C 370, 420 300, 440 220, 440 C 130, 440 110, 390 110, 320 L 210, 320 C 210, 350 220, 360 240, 360 C 260, 360 270, 350 270, 320 L 270, 80 L 250, 80 Z" 
            fill="#08fdd8"
            stroke="#08fdd8"
            strokeWidth="2"
          />
        </svg>
      </div>
      
      {/* Front Face (Front layer) - dark grey with white border */}
      <div className="logo-layer front-layer">
        <svg viewBox="0 0 500 500" aria-label="3D Letter J Logo">
          <path 
            d="M 250, 80 L 370, 80 L 370, 320 C 370, 420 300, 440 220, 440 C 130, 440 110, 390 110, 320 L 210, 320 C 210, 350 220, 360 240, 360 C 260, 360 270, 350 270, 320 L 270, 80 L 250, 80 Z" 
            fill="#1d1d1d"
            stroke="#ffffff"
            strokeWidth="4"
          />
        </svg>
      </div>
    </div>
  )
}

export default Logo
