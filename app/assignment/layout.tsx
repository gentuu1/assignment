import Link from "next/link";

export default function MailLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="w-full flex h-screen">
            <div className="h-full w-50 bg-green-400 text-white flex flex-col gap-2 p-2">
                <h3 className="text-2xl font-bold">Nav bar</h3>
                <Link className="py-2 px-2 hover:bg-gray-200" href={'/assignment/request'} >request mail</Link>
                <Link className="py-2 px-2 hover:bg-gray-200" href={'/assignment/landing'} >landing</Link>
                <Link className="py-2 px-2 hover:bg-gray-200" href={'/assignment/addProducts'} >Add Product</Link>
                <Link className="py-2 px-2 hover:bg-gray-200" href={'/assignment/product'} >Product</Link>
                
            </div>

            <div className="w-[85%]">
                {children}
            </div>
        </div>
    );
}