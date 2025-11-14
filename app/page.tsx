import Image from "next/image";
import Navbar from "./components/Navbar";

export default function Home() {

  return (
    <div>
      <div>
      <Navbar text={'Register now'}/>

        <header className="h-25 w-screen flex justify-between items-center outline-1 outline-gray-300 sticky top-0 bg-white">
          <div className="h-20 w-50 content-center ml-10">
            <img src="/download.svg" alt="" />
          </div>

          <div className="w-70 h-20 content-center mr-15  ">
            <button className=" p-2.5 font-bold bg-lime-200 rounded-2xl">Try for free</button>
            <button className="p-2 font-bold border rounded-2xl ml-10">view demo</button>
          </div>  
        </header>

        <section className=" w-130 h-fit m-auto mt-20 pl-8 ">
              <h1 className="text-4xl font-bold mb-5">Sign in to Zendesk</h1>
              <p className="font-medium">yoursubdomain.zendesk.com</p>
              <div className="pl-2 w-110 h-fit flex bg-neutral-200 items-center rounded-lg border-neutral-400 border mt-2 mb-4">
                <input type="text" className=" outline-0 w-80 h-10" />
                <p className="border-l-1 h-fit">.zendesk.com</p>
              </div>

             <p  className="text-sm font-bold"> <a href="" className="underline">Forget your subdomain</a></p>

             <button className="w-110 h-10 bg-lime-200 font-bold rounded-lg mt-3 "> Sign in</button>
             <button className="w-110 h-10 border border-neutral-400 font-bold rounded-lg mt-3 mb-5 ">New here? Start a free trial</button>

            <hr className="border-gray-300 w-110 mt-10" />

            <div className=" h-15 w-115 content-center mt-15" >
              <a href="" className="text-sm font-bold underline mr-3">Sign in to Chat</a>
              <a href="" className="text-sm font-bold underline mr-3">Sign in to Sell</a>
              <a href="" className="text-sm font-bold underline">Sign in to Sunshine Conversations</a>
            </div>
        </section>

        <div className="mt-20 w-fit h-10 m-auto content-center ">
          <a href="" className="text-sm font-medium mr-3">Terms of use</a>
          <a href="" className="text-sm font-medium mr-3">Privacy notice</a>
          <a href="" className="text-sm font-medium mr-3">Cookie Notice</a>
          <a href="" className="text-sm font-medium mr-3">Cookie settings</a>
          <a href="" className="text-sm font-medium mr-3">Trust Center</a>
          <a href="" className="text-sm font-medium">©Zendesk 2025</a>
        </div>
        
      </div>
    </div>

  );
}
