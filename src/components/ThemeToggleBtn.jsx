import React from 'react'
import assets from '../assets/Agency-AI-Assets/assets/assets'

const ThemeToggleBtn = ({theme ,setTheme}) => {
  return (
    <div>
        <button>
            {theme === 'dark' ? (
                <img onClick={()=> setTheme('light')} src={assets.sun_icon} className='size8.5 p-1.5 border border-gray-500 rounded-full'></img>
            ) : (
                          <img onClick={()=> setTheme('dark')} src={assets.sun_icon} className='size8.5 p-1.5 border border-gray-500 rounded-full'></img>
            )}
        </button>
    </div>
  )
}

export default ThemeToggleBtn