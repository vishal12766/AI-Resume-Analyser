import React from 'react'

const logo = (props) => {
  return (
    <div>
        <a className="flex justify-center items-center" href="/">
          <img className="w-20" src="\public\logo.png" alt="Logo" />
          <p className={`font-bold ${props.color}`}>AI Career Copilot</p>
        </a>
    </div>
  )
}

export default logo