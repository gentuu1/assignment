"use client"

import { sendMail } from "@/app/utils/action"
import { useRef, useState } from "react"

const Page = () => {
    const [loading, setloading] = useState(false)
    const fullname = useRef<HTMLInputElement>(null)
    const email = useRef<HTMLInputElement>(null)
    

    const sendRequest = async()=>{
        const fullName =  fullname.current?.value
        const eMail = email.current?.value
        
        if(fullName && eMail){
            // setloading(true)
            await sendMail({fullName, eMail})
            // setloading(false)
        }
    }

    return (

        <div className="flex items-center justify-center bg-neutral-100 h-screen w-screen ">
            <div className="w-80 h-fit p-5 flex flex-col bg-white shadow-sm gap-5 rounded-sm">
                <h1 className="text-2xl text-centern font-bold">Join Community</h1>
                <input
                    ref={fullname}
                    type="text"
                    className="h-10 rounded border placeholder:pl-2"
                    placeholder="full name"
                    name='fullname'
                />

                <input
                    ref={email}
                    type="text"
                    className="h-10 rounded border placeholder:pl-2"
                    placeholder="email"
                    name="email"
                />
                <button
                    onClick={sendRequest}
                    className="bg-green-600 hover:bg-green-700 text-white h-10 rounded capitalize transition duration-200"
                >{loading? "Joining....":"Join"}</button>
            </div>
        </div>
    )
}

export default Page
