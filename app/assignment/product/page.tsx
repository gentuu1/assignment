"use client"
import { productType } from "@/app/utils/action"
import { deleteProduct, fetchProduct } from "@/app/utils/products"
import { useEffect, useState } from "react"



const Page = () => {
    const [proDucts, setproDucts] = useState<productType[]>([])
    useEffect(()=>{
        const displayProduct =async()=>{
          const products =  await fetchProduct()

          setproDucts(products)
        }

        displayProduct()
    }, [])

    const deLete =async(id:string)=>{
        const confirmDelete = confirm('Are you sure you want to delete')
        if(confirmDelete){
           await deleteProduct({id})
           
         }  
    }

  return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-6 h-full bg-gray-50 overflow-y-auto`}>
          {proDucts.map((eachProduct, index) => (
              <div
                  key={index}
                  className="border border-gray-200 rounded-lg shadow-sm bg-white p-4 flex flex-col items-center hover:shadow-lg hover:scale-[1.02] transition-all duration-200 h-80"
              >
                 <div className="w-[80%] mb-2 h-40">
                      <img
                          src={eachProduct.image}
                          alt=""
                          className="h-full w-full  object-cover"
                      />
                 </div>
                  <p className="text-gray-800 font-semibold text-center line-clamp-2 capitalize">
                      {eachProduct.title}
                  </p>
                  <p className="text-green-600 font-bold mt-2">${eachProduct.price}</p>

                  <div className="flex gap-2 p-2 justify-between mt-2 w-[80%]">
                      <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors">
                          Buy
                      </button>
                      <button
                          onClick={()=>deLete(eachProduct.id)}
                       className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors">
                          Delete
                      </button>
                  </div>
              </div>
          ))}
      </div>

  )
}

export default Page
