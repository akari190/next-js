import { NextResponse} from "next/server"
import connectDB from "../../../utils/database"
import { ItemModel } from "../../../utils/schemaModels"  //データベースからデータの読み取りの機能はModelの中にあるより

export async function GET(){
    try{
        await connectDB() //データの読み取りにはデータベースとの接続が必要より
        //await ItemModel.find()  //すべてのアイテムデータの読み取り
        const allItems = await ItemModel.find() 
        return NextResponse.fson({message:"アイテム読み取り成功（オール）",allItems:allItems})
    }catch{
        return NextResponse.fson({message:"アイテム読み取り失敗（オール）"})
    }
}
export const revalidate = 0  