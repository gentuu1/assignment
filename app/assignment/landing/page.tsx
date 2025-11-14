"use client"
import React, { useState } from 'react'
import Navbar from '../../components/Navbar'
import { BsTiktok } from 'react-icons/bs'
import { FaFacebook, FaLinkedinIn, FaYoutube } from 'react-icons/fa'
import { FaInstagram, FaXTwitter } from 'react-icons/fa6'


const page = () => {
  const [open, setopen] = useState(false)

  const openMenu = () => {
    if (open) {
      setopen(false)
    }
    else {
      setopen(true)
    }
  }

  return (
    <div>
      <header className="w-full hidden lg:block sm:hidden h-15 bg-black content-center">
        <nav className=" text-white flex gap-3 h-12 items-center w-fit m-auto">
          <h1 className="text-lg font-bold">Zendesk AI Summit 2025</h1>
          <p>Join 20,000+ leaders at our biggest digital event to see how AI delivers resolutions at scale.</p>
          <a href="" className="underline font-bold text-sm">Watch now</a>
        </nav>
      </header>

      <div className=' w-full h-8 lg:flex justify-end gap-4 items-center pr-20 hidden sm-hidden '>
        <a href="" className='text-md font-medium hover:underline'>Sign in</a>
        <a href="" className='text-md font-medium hover:underline'>Zendesk Help center</a>
        <a href="" className='text-md font-medium hover:underline'>Company</a>
        <a href="" className='text-md font-medium hover:underline'>Contact us</a>
        <a href="" className='text-md font-medium hover:underline'>Language</a>
      </div>

      <nav className='flex sticky top-0 w-full h-20 justify-between sm:justify-between items-center bg-white border-b border-gray-300 z-2000'>
        <div className=' lg:w-40 w-30 h-20'>
          <img src="/download.svg" alt="" className='size-20 text-bold  lg:m-auto sm:ml-5 ml-5 ' />
        </div>

        <div className=' hidden h-18 sm:hidden lg:flex w-155 gap-5 items-center justify-center text-md font-bold'>
          <div className='group h-18 w-40 flex items-center'>
            <a href="" className='hover:bg-neutral-100 h-15 w-40 rounded-2xl content-center text-center'>Zendesk AI Agents</a>
            <div className=' w-160 bg-white pl-5 shadow-xl absolute top-16 hidden group-hover:flex  left-20 h-100 rounded-xl mt-5'>
              <div className=' h-90 w-[60%] content-center pl-7 mr-7 mt-5 rounded-2xl hover:bg-neutral-50'>
                <h3 className='text-3xl font-medium mb-5'>Zendesk AI Agents</h3>
                <p className='text-[16px] font-normal leading-5'>Resolve customer and employee conversations across any channel</p>
                <img className='w-[90%] rounded-2xl mt-5' src="https://web-assets.zendesk.com/cdn-cgi/image/width=750,q=80,f=auto/is/image/zendesk/Blockframe_AI" alt="" />
              </div>
              <div className=' w-[35%] flex flex-col pt-7 pr-2 '>
                <a className='text-[16px] font-normal w-[95%] py-2 rounded-lg hover:bg-neutral-100 ' href="">AI agents</a>
                <a className='text-[16px] font-normal w-[95%] py-2 rounded-lg hover:bg-neutral-100 ' href="">Copilot</a>
                <a className='text-[16px] font-normal w-[95%] py-2 rounded-lg hover:bg-neutral-100 ' href="">Zendesk AI</a>
                <a className='text-[16px] font-normal w-[95%] py-2 rounded-lg hover:bg-neutral-100 ' href="">AI research</a>
                <a className='text-[16px] font-normal w-[95%] py-2 rounded-lg hover:bg-neutral-100 ' href="">Trust and security</a>
              </div>
            </div>
          </div>

          <div className='group h-18 w-25 flex items-center'>
            <a href="" className='hover:bg-neutral-100 h-15 w-25 rounded-2xl content-center text-center'>Products</a>
            <div className='hidden group-hover:flex  w-[60rem] bg-white shadow-xl absolute top-20 left-40 h-123 rounded-xl'>
              <div className='w-[70%] h-full '>
                <div className='w-full  h-fit flex pl-5 mb-5'>
                  <div className=' h-90 w-[55%] content-center pl-7 mr-7 mt-5 rounded-2xl hover:bg-neutral-50'>
                    <h3 className='text-2xl font-medium mb-5'>Zendesk for customer services</h3>
                    <p className='text-[16px] font-normal leading-5'>The complete AI-powered solution</p>
                    <img className='w-[90%] rounded-2xl mt-5' src="https://web-assets.zendesk.com/cdn-cgi/image/width=750,q=80,f=auto/is/image/zendesk/Blockframe_CustomerService-1" alt="" />
                  </div>

                  <div className=' w-[35%] flex flex-col pt-4'>
                    <h3 className='text-lg font-medium '>FEATURES</h3>
                    <p className='text-[14px] font-medium w-[95%] py-2 rounded-lg hover:bg-neutral-100  pl-5'>AI agents</p>
                    <p className='text-[14px] font-medium w-[95%] py-2 rounded-lg hover:bg-neutral-100  pl-5'>Capilot</p>
                    <p className='text-[14px] font-medium w-[95%] py-2 rounded-lg hover:bg-neutral-100  pl-5'>Ticketing</p>
                    <p className='text-[14px] font-medium w-[95%] py-2 rounded-lg hover:bg-neutral-100 pl-5 '>Messaging and live chat</p>
                    <p className='text-[14px] font-medium w-[95%] py-2 rounded-lg hover:bg-neutral-100  pl-5'>Help center</p>
                    <p className='text-[14px] font-medium w-[95%] py-2 rounded-lg hover:bg-neutral-100  pl-5'>Voice</p>
                    <p className='text-[14px] font-medium w-[95%] py-2 rounded-lg hover:bg-neutral-100  pl-5'>Quality assurance</p>
                    <p className='text-[14px] font-medium w-[95%] py-2 rounded-lg hover:bg-neutral-100  pl-5'>Data privacy and protection</p>
                    <p className='text-[14px] font-medium w-[95%] py-2 rounded-lg hover:bg-neutral-100  pl-5'>Workforce management</p>
                  </div>
                </div>
                <h3 className='text-sm ml-4 mb-3'>ENHANCE YOUR WORKFLOWS</h3>
                <hr className='border-neutral-400 w-[95%] m-auto' />
                <div className=' w-[90%] h-12 m-auto flex flex-wrap '>
                  <a className='font-medium text-[14px] rounded-lg hover:bg-neutral-100 h-6 px-2' href="">Zendesk for employee service <span className='bg-lime-300 rounded-lg'>featured</span> </a>
                  <a className='font-medium text-[14px] rounded-lg hover:bg-neutral-100 h-6 px-2' href="">Zendesk for contact center</a>
                  <a className='font-medium text-[14px] rounded-lg hover:bg-neutral-100 h-6 px-2' href="">Zendesk platform</a>
                  <a className='font-medium text-[14px] rounded-lg hover:bg-neutral-100 h-6 px-2' href="">Integrations</a>
                </div>
              </div>
              <div className='w-[35%] bg-gradient-to-t from-lime-200 via-lime-50 to-white' >
                {/* <img src="" alt="" /> */}
              </div>
            </div>
          </div>

          <a href="" className='hover:bg-neutral-100 h-15 w-25 rounded-2xl content-center text-center'>Solutions</a>
          <a href="" className='hover:bg-neutral-100 h-15 w-25 rounded-2xl content-center text-center'>Resources</a>
          <a href="" className='hover:bg-neutral-100 h-15 w-25 rounded-2xl content-center text-center'>Pricing</a>
        </div>

        <div className='flex w-50 sm:w-50 lg:w-80 items-center'>
          <button className='py-2.5 px-5 mr-5 transition-all duration-300 rounded-2xl font-bold text-md bg-lime-200 hover:bg-lime-300 cursor-pointer '>Try for free</button>
          <button className='py-2.5 hidden sm:hidden lg:block px-5 border rounded-2xl font-bold text-md bg-transparent hover:bg-neutral-100 cursor-pointer'>view demo</button>
          <p className='ml-2 cursor-pointer lg:hidden text-2xl' onClick={() => openMenu()}> <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'} `}> </i></p>
        </div>
      </nav>

      <section className={`sticky top-0 z-1000 bg-white w-full shadow-2xl h-155 ${open ? 'absolute' : 'hidden'}`}>
        <div className='w-full h-full overflow-scroll pb-10'>
          <p className='w-full border border-neutral-100 h-15 content-center text-[16px] font-medium pl-5 hover:bg-neutral-100 transition-all duration-400'>Zendesk AI Agents</p>
          <p className='w-full border border-neutral-100 h-15 content-center text-[16px] font-medium pl-5 hover:bg-neutral-100 transition-all duration-400'>Products</p>
          <p className='w-full border border-neutral-100 h-15 content-center text-[16px] font-medium pl-5 hover:bg-neutral-100 transition-all duration-400'>Solutions</p>
          <p className='w-full border border-neutral-100 h-15 content-center text-[16px] font-medium pl-5 hover:bg-neutral-100 transition-all duration-400'>Resources</p>
          <p className='w-full border border-neutral-100 h-15 content-center text-[16px] font-medium pl-5 hover:bg-neutral-100 transition-all duration-400'>Pricing</p>
          <p className='w-full border border-neutral-100 h-15 content-center text-[16px] font-medium pl-5 hover:bg-neutral-100 transition-all duration-400'>Company</p>
          <p className='w-full border border-neutral-100 h-15 content-center text-[16px] font-medium pl-5 hover:bg-neutral-100 transition-all duration-400'>Language</p>
          <p className='w-full border border-neutral-100 h-15 content-center text-[16px] font-medium pl-5 hover:bg-neutral-100 transition-all duration-400'>Sign in</p>
          <p className='w-full border border-neutral-100 h-15 content-center text-[16px] font-medium pl-5 hover:bg-neutral-100 transition-all duration-400'>Contact</p>

          <button className={'text-[15px] py-3 rounded-2xl w-[90%] ml-5 mt-5 bg-lime-200 font-medium'}>Try for free</button>
          <button className='text-[15px] py-3 rounded-2xl w-[90%] ml-5 mt-5 border bg-transparent font-medium border-neutral-400'>View demo</button>
        </div>
      </section>

      <header className=' w-screen text-center sm:mt-10 mt-10'>
        <div className='lg:w-250 w-screen lg:h-100 sm:h-120 h-130  lg:m-auto content-center'>
          <h2 className=' text-5xl font-medium lg:text-6xl lg:font-bold mb-7'>Deliver beautifully simple service with Zendesk AI Agents</h2>
          <p className='text-2xl lg:font-medium '>Powering over 10,000 AI customers and counting</p>

          <input type="text" className='lg:w-100 w-[90%] lg:inline-block sm:w-160 sm:block sm:m-auto sm:mt-10 h-12 rounded-lg mt-10 outline outline-neutral-500 bg-neutral-200 pl-2  focus:outline-2 focus:outline-black' placeholder='Enter working email' />
          <button className='block m-auto mt-5 sm:w-160 sm:m-auto sm:mt-5 w-[90%] lg:inline-block lg:w-40 h-12 lg:ml-5 transition-all duration-300 rounded-2xl font-bold text-md bg-lime-200 hover:bg-lime-300 cursor-pointer  '>Try for free</button>
          <div className='lg:w-90 lg:ml-52 mt-10  sm:w-100 sm:ml-10 ml-3 w-90'>
            <p className='text-sm'>By submitting, I agree to Zendesk's <a href="" className='underline'>Privacy Notice.</a></p>
          </div>

        </div>
      </header>

      <section className='w-screen h-140 '>
        <div className='bg-gradient-to-t lg:bg-none sm:bg-none from-lime-200 var-lime-100 to-white h-90 sm:h-100 lg:w-300 lg:h-110 lg:m-auto flex items-center justify-center w-screen sm:w-screen px-5 sm:px-8 lg:px-0 '>
          <div className='w-30 hidden sm:block lg:block  h-70 sm:h-60 rounded-l-2xl'><img src="/img1.webp" alt="" className='h-full w-full object-cover rounded-l-2xl object-left' /></div>
          <div className='w-30 hidden sm:block lg:block   h-80 sm:h-70 rounded-l-2xl'><img src="/img2.webp" alt="" className='h-full w-full object-cover object-left rounded-l-2xl ' /></div>

          <div className=' lg:w-180 lg:h-100 sm:h-80 sm:w-130 rounded-2xl h-80  max-w-[85%]sm:w-150'><img src="/Blockframe_Hero-1.webp" alt="" className='lg:object-fill sm:object-fill sm:h-full h-full w-full object-fill' /></div>

          <div className='w-30 hidden sm:block lg:block   h-80 sm:h-70 rounded-r-2xl'><img src="/img4.webp" alt="" className='h-full w-full object-cover object-right rounded-r-2xl ' /></div>
          <div className='w-30 hidden sm:block lg:block   h-70 sm:h-60 rounded-r-2xl'><img src="/img5.webp" alt="" className='h-full w-full object-cover object-right rounded-r-2xl ' /></div>
        </div>


        <div className="flex flex-col sm:flex-row lg:flex-row items-center justify-center w-full lg:w-[90%] sm:w-[95%] lg:gap-20 gap-5 lg:mt-8 sm:mt-10 mt-15">
          <h3 className="text-sm uppercase font-bold lg:ml-10 sm:ml-10 ">
            Trusted by 100,000+ companies
          </h3>

          <div className="relative overflow-hidden w-full">
            <div className="absolute  top-0 left-0 w-32 h-full bg-gradient-to-r from-white via-transparent to-transparent z-10" />
            <div className="absolute  top-0 right-0 w-32 h-full bg-gradient-to-l from-white via-transparent to-transparent z-10" />

            <div className="flex w-[270%] sm:w-[240%] sm:gap-10 lg:w-[250%]  scroll ">
              <div className="flex lg:gap-10 sm:gap-10 gap-5 items-center  w-1/2 sm:w-[45%] ">
                <img className='lg:w-40 lg:h-20 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/Squarespace_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
                <img className='lg:w-30 lg:h-15 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/Uber_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
                <img className='lg:w-30 lg:h-15 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/StanleyBlackDecker_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
                <img className='lg:w-30 lg:h-15 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/Tesco_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
                <img className='lg:w-30 lg:h-15 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/Lush_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
                <img className='lg:w-30 lg:h-15 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/IngramMicro_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
                <img className='lg:w-30 lg:h-15 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/Liberty_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
              </div>

              <div className="flex lg:gap-10 gap-5 items-center max-w-1/2 ml-0 sm:ml-40">
                <img className='lg:w-40 lg:h-20 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/Squarespace_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
                <img className='lg:w-30 lg:h-15 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/Uber_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
                <img className='lg:w-30 lg:h-15 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/StanleyBlackDecker_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
                <img className='lg:w-30 lg:h-15 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/Tesco_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
                <img className='lg:w-30 lg:h-15 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/Lush_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
                <img className='lg:w-30 lg:h-15 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/IngramMicro_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
                <img className='lg:w-30 lg:h-15 w-20 h-10' src="https://web-assets.zendesk.com/is/image/zendesk/Liberty_Default?$primary=%2311110D&$secondary=%235d5d59&$tertiary=%23777773&fmt=webp-alpha&qlt=65&scale=2" alt="" />
              </div>



            </div>
          </div>
        </div>

      </section>

      <section className='lg:w-[90%] w-[95%] h-fit sm:h-230 lg:h-220 flex m-auto mt-25 sm:flex-col flex-col lg:flex-row'>
        <div className="background sm:w-full w-full  lg:w-[35%] lg:h-full sm:h-150 h-100 justify-center  bg-cover flex flex-col lg:justify-center px-7 lg:rounded-t-none rounded-t-2xl lg:rounded-l-2xl sm:pt-10">
          <img className='lg:w-70 mb-5 w-60 sm:ml-[30%] lg:ml-0 ' src="https://web-assets.zendesk.com/zendesk/pages/home/Resources_ZAIS25_3Pillars_Logo.png" alt="" />
          <h1 className='lg:mb-10 lg:text-5xl sm:text-3xl text-4xl mb-7 sm:mb-5 font-bold text-white'>Zendesk AI Summit</h1>
          <p className=' text-white font-medium lg:mb-0 sm:mb-0 mb-5'>Top innovators and leaders from LinkedIn and OperaAI shared how they're making AI work in the real world. their insights, deep dives, and new products on demand.</p>
          <button className=' cursor-pointer text-md font-bold rounded-2xl py-3 lg:py-3 sm:mt-5 lg:mt-5 sm:w-35 bg-lime-300 lg:w-35'>Watch now</button>
        </div>

        <div className=' sm:gap-3 lg:h-full lg:w-[65%] h-420 sm:h-220 w-full sm:w-full flex sm:flex-row gap flex-col lg:flex-col bg-green-950 lg:rounded-bl-none rounded-b-2xl  lg:rounded-r-2xl'>
          <div className=' lg:w-[90%] sm:w-[32%] w-full h-140 sm:h-130 lg:flex-row flex-col lg:gap-2 lg:m-auto lg:h-70 lg:mb-5 flex justify-center lg:justify-none  items-center lg:pl-7 '>
            <img className='lg:h-40 lg:w-50 sm:w-[70%] w-[85%] sm:h-40 sm:mt-0 h-70 mt-15 lg:mt-0 mb-10 lg:mb-0' src="https://web-assets.zendesk.com/zendesk/pages/home/Blockframe_ZAIS25_3Pillars_VoiceAIAgents__en_us.png" alt="" />
            <div className=' lg:w-100 lg:ml-auto pl-10 sm:pl-5 text-white content-center'>
              <h1 className='lg:text-lg lg:mb-5 mb-3 font-bold'>Introducing Zendesk Voice AI agents</h1>
              <p className='mb-5 '>AI agents that are purpose-built for the voice channel and designed to understand natural speech,take action,and resolve issues without needing to escalate.</p>
              <a className='font-bold underline' href="">Find out more</a>
            </div>
          </div>

          <div className='lg:w-[90%] sm:w-[32%] w-full h-140 sm:h-130 lg:flex-row flex-col lg:gap-2 lg:m-auto lg:h-70 lg:mb-5 flex justify-center lg:justify-none  items-center lg:pl-7 '>
            <img className='lg:h-40 lg:w-50 sm:w-[70%] w-[85%] sm:h-40 sm:mt-0 h-70 mt-15 lg:mt-0 mb-10 lg:mb-0' src="https://web-assets.zendesk.com/zendesk/pages/home/Blockframe_ZAIS25_3Pillars_AdminCopilot__en_us.png" alt="" />
            <div className='lg:w-100 lg:ml-auto pl-10 sm:pl-5 text-white content-center'>
              <h1 className='lg:text-lg lg:mb-5 mb-3 font-bold'>Introducing Zendesk Admin Copilot</h1>
              <p className='mb-5 '>The only proactive AI assistant built for admins-delivering a personalized digest to highlight priorities,a conversational assistant,and carrying out approved changes.</p>
              <a className='font-bold underline' href="">Find out more</a>
            </div>
          </div>

          <div className=' lg:w-[90%] sm:w-[32%] w-full h-140 sm:h-130 lg:flex-row flex-col lg:gap-2 lg:m-auto lg:h-70 lg:mb-5 flex justify-center lg:justify-none  items-center lg:pl-7 '>
            <img className='lg:h-40 lg:w-50 sm:w-[70%] w-[85%] sm:h-40 sm:mt-0 h-70 mt-15 lg:mt-0 mb-10 lg:mb-0' src="https://web-assets.zendesk.com/zendesk/pages/home/Blockframe_ZAIS25_3Pillars_ITAM__en_us.png" alt="" />
            <div className=' lg:w-100 lg:ml-auto pl-10 sm:pl-5 text-white content-center'>
              <h1 className='lg:text-lg lg:mb-5 mb-3 font-bold'>Introducing Zendesk IT asset management</h1>
              <p className='mb-5 '>Native IT asset management brings real-time tracking,faster troubleshooting,and proactive lifecycle management-directly from your service desk.</p>
              <a className='font-bold underline' href="">Find out more</a>
            </div>
          </div>
        </div>
      </section>

      <div className='w-screen h-fit flex flex-col sm:flex-row lg:flex-row justify-center gap-5 sm:gap-10 lg:gap-10 sm:mt-20 lg:mt-30 pt-10 '>
        <div className='lg:w-[35%] sm:w-[35%] h-20 lg:h-100 sm:h-100 lg:pt-10 pl-10 sm:pl-0 lg:pl-0 sm:pt-10 '>
          <p className='lg:text-lg sm:text-xl  font-medium lg:font-bold'>Our award-winning service solution</p>
          <h1 className='bg:text-5xl sm:text-4xl text-3xl font-bold lg:mt-5 sm:mt-5'>Recognized by industry leaders</h1>
        </div>
        <div className='w-full lg:w-[50%] sm:w-[55%] sm:h-120 lg:h-120 flex flex-wrap flex-row sm:gap-5 lg:gap-10 items-center justify-center'>
          <img className='w-45 h-50 sm:h-40 sm:w-38' src="https://web-assets.zendesk.com/zendesk/pages/home/Logo_Award_005.svg" alt="" />
          <img className='w-45 h-50 sm:h-40 sm:w-38' src="https://web-assets.zendesk.com/zendesk/pages/home/Logo_Award_006.svg" alt="" />
          <img className='w-45 h-50 sm:h-40 sm:w-38' src="https://web-assets.zendesk.com/zendesk/pages/home/Logo_Award_007.svg" alt="" />
          <img className='w-45 h-50 sm:h-40 sm:w-38 lg:m-auto sm:m-0 ' src="https://web-assets.zendesk.com/zendesk/pages/home/Logo_Award_008.svg" alt="" />
        </div>
      </div>


      <section className='w-screen lg:h-300 sm:h-300 h-400 mt-20'>
        <div className='lg:w-[90%] sm:w-[90%] w-full lg:h-fit sm:h-fit h-200 flex lg:flex-row sm:flex-row  flex-col-reverse  m-auto items-center lg:mb-25 sm:mb-25 mb-10'>
          <div className='lg:w-[50%] sm:w-[45%] w-[90%] lg:h-fit sm:h-fit h-90 lg:ml-5 sm:ml-0 sm:mr-5'>
            <img className='h-full w-full' src="https://web-assets.zendesk.com/is/image/zendesk/ProductImagery_Hero_AIAgents_Upgrade_Alpha?fmt=webp-alpha&qlt=65" alt="" />
          </div>
          <div className='lg:w-[45%] sm:w-[50%] w-[90%] m-auto h-100 sm:h-120 lg:h-130 sm:ml-10 lg:ml-20 pt-10'>
            <h1 className='lg:text-5xl sm:text-3xl text-3xl mb-8 font-medium sm:mb-5 lg:mb-8'>The complete customer service solution</h1>
            <p className='lg:text-xl '>Bring together customer conversations from all channels, giving agents the context they need. Access dashboards and data easily for better service quality. Start resolving requests automatically with Zendesk AI from day one.</p>
            <button className='lg:px-3 lg:py-2 sm:px-4 sm:py-2 py-3 px-30 lg:mr-5 mb-5 border-neutral-400 border rounded-xl sm:mb-5 lg:text-lg font-medium hover:bg-neutral-100 transition-all duration-400 mt-8 cursor-pointer'>Explore customer service</button>
            <a href="" className='font-bold lg:inline sm:block block text-lg underline'><i className="fa-solid fa-play lg:mr-5 sm:mr-3 mr-2"></i>Watch video</a>
          </div>
        </div>

        <div className='lg:w-[90%] sm:w-[90%] w-full lg:h-fit sm:h-fit h-150 flex m-auto items-center lg:flex-row-reverse sm:flex-row-reverse flex-col-reverse'>
          <div className=' lg:w-[50%] sm:w-[45%] w-[90%] h-90 lg:h-fit sm:h-50 rounded-2xl lg:mr-5 sm:mr-0 mt-0'>
            <img className='h-full w-full' src="https://web-assets.zendesk.com/is/image/zendesk/ProductImagery_Hero_AIAgent_EmployeeService_Alpha?fmt=webp-alpha&qlt=65" alt="" />
          </div>

          <div className=' lg:w-[40%] sm:w-[50%] w-[90%] m-auto h-80 lg:h-120 sm:h-120 lg:mr-15 sm:content-center lg:content-center sm:mr-15 lg:mb-10 sm:mb-10'>
            <h1 className='lg:text-5xl sm:text-3xl text-3xl mb-5 font-medium sm:mb-5 lg:mb-8'>Make employee service effortless</h1>
            <p className='lg:text-xl '>Our employee service solution with Zendesk AI makes it simple for teams to get the help they need and stay efficient at scale.</p>
            <button className='lg:px-3 lg:py-2 sm:px-4 sm:py-2 py-3 px-30 lg:mr-5 sm:mr-0 border-neutral-400 border rounded-xl lg:text-lg  font-medium hover:bg-neutral-100 transition-all duration-400 mt-8 cursor-pointer'>Explore employee service</button>
          </div>
        </div>
      </section>

      <div className='bg-[#11110d] flex flex-col text-white px-5 md:px-30 py-20 gap-12'>
        <div className='flex flex-wrap md:flex-row justify-between gap-5'>
          <div className='flex flex-col gap-5'>
            <h1 className="font-bold">Products</h1>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Pricing</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Zendesk for customer service</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Zendesk for employee service </a>
            <div className='flex flex-col gap-1'>
              <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Zendesk for contact center  </a>
              <div><span className='bg-[#d1f470] text-black text-center font-bold rounded-lg py-0.5 px-2'>NEW</span></div>
            </div>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Integrations</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">System status</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Sign in</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Demo</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Zendesk for Enterprise</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Zendesk for Small Business</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Zendesk for Startups</a>
          </div>

          <div className='flex-col flex gap-5'>
            <h1 className="font-bold">Features</h1>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Pricing</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">AI agents</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Copilot</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">AI and automation</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Messaging and live chat</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Advanced Data Privacy and Protection</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Help center</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Ticketing system</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Knowledge base software</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Voice</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Community forums</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Reporting and analytics</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Workforce management</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Quality assurance</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Live chat</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Client portal</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Knowledge base</a>
          </div>

          <div className='flex-col flex gap-5'>
            <h1 className="font-bold">Resources</h1>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Security</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">AI agents</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Blog</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Training</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Partners</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Events and webinars</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Professional services</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Customer stories</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">What is CRM?</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">CRM software guide</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Zendesk Help center</a>
          </div>

          <div className='flex-col flex gap-5'>
            <h1 className="font-bold">Company</h1>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">About us</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Newsroom</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Copilot</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">What is Zendesk?</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Careers</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Inclusion & Belonging</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Accessibility Plan</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Zendesk Foundation </a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Zendesk Ventures</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Legal</a>
          </div>

          <div className='flex-col flex gap-5'>
            <h1 className="font-bold">Features</h1>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Trending</a>
            <div >
              <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">CX Trends 2025</a>
              <span className='bg-[#d1f470] text-black text-center font-bold rounded-lg py-0.5 px-2 ml-0.5'>NEW</span>
            </div>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Product updates</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Sustainability report</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Join our research panel </a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Customer service software</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Help desk ticketing software</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Live chat software</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Forum software</a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Help desk software </a>
            <a href="" className="hover:text-zinc-300 hover:underline text-sm font-semibold">Client portal software  </a>
          </div>

        </div>
        <hr className='text-neutral-50' />
        <div className='flex items-center flex-col md:flex-row gap-20 my-5'>
          <h1 className=" text-3xl lg:text-5xl font-semibold">How can we help? <span className='text-[#d1f470] underline'>Contact us.</span></h1>

          <div className='flex gap-5 items-center'>
            <FaXTwitter size={28} />
            <FaFacebook size={28} />
            <FaLinkedinIn size={28} />
            <FaYoutube size={28} />
            <FaInstagram size={28} />
            <BsTiktok size={28} />
          </div>
        </div>
        <hr className='text-gray-50' />
        <img src="./zendesklogo.jpeg" alt="" />
        <div className='flex flex-wrap text-center md:flex-row gap-3'>
          <a href="" className="text-sm font-semibold hover:text-zinc-300">Terms of Use</a>
          <a href="" className="text-sm font-semibold hover:text-zinc-300">Privacy Notice</a>
          <a href="" className="text-sm font-semibold hover:text-zinc-300">Cookie Notice</a>
          <a href="" className="text-sm font-semibold hover:text-zinc-300">Cookie settings</a>
          <a href="" className="text-sm font-semibold hover:text-zinc-300">Trust Center</a>
          <a href="" className="text-sm font-semibold hover:text-zinc-300">&copy;Zendesk 2025</a>
        </div>
      </div>

    </div>
  )
}

export default page
