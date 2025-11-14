import React from 'react'

const Navbar = ({text}) => {
  return (
    <div>
        <header className="w-screen border h-15 bg-black content-center">
          <nav className=" text-white flex gap-3 h-12 items-center w-fit m-auto">
            <h1 className="text-lg font-bold">Zendesk AI Summit 2025</h1>
            <p>Join 20,000+ leaders at our biggest digital event to see how AI delivers resolutions at scale.</p>
            <a href="" className="underline font-bold text-sm">{text}</a>
          </nav>
        </header>
    </div>
  )
}

export default Navbar
