"use server"
const nodemailer = require("nodemailer");
require('dotenv').config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.NODE_MAIL,
        pass: process.env.NODE_MAIL_PASS
    },
});





export const sendMail = async (details :{fullName:string, eMail:string}) =>{
    const {fullName, eMail} = details

    const Mail = {
        from: process.env.NODE_MAIL,
        to: eMail,
        subject: "WELCOME MESSAGE",
        html: `<div>
            <div className=" w-full pt-15 ">
                <h1 className="text-3xl font-bold ml-5">Welcome to Our Community</h1>

                <div className="w-full h-90 pl-5 pt-10 pr-4">
                    <p className="text-xl font-medium capitalize ">Hello ${fullName}</p>
                    <p className="text-lg mt-5 mb-5">We're thrilled to have you join our community. Here, you'll find opportunities to learn, connect and grow. Feel free to explore and start your journey with us today.</p>
                    <a className="underline text-lg text-white bg-blue-600" href="http://localhost:3001/assignment/request">Get Started</a>
                    <p className="text-lg ">© 2025 Our Community. All rights reserved.</p>
                </div>
            </div>
        </div>
`,
    };

    await transporter.sendMail( Mail, function(err:string) {
        if (err) {
            console.log(err);
        }

    });

    
}


export interface productType {
    id:string
    image: string
    price: number
    title: string

}