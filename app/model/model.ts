import mongoose, { models } from "mongoose";

interface ProductInter {
    image?:string
    price:number
    title:string
}

const productSchema = new mongoose.Schema<ProductInter>({
    image:{type:String, require:true},
    price:{type:Number, require:true},
    title:{type:String, require:true}
})

export const productModel = models.product || mongoose.model('product', productSchema)