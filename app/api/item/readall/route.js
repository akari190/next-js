import { NextResponse} from "next/server"
import connectDB from "../../../utils/database"
import { ItemModel } from "../../../utils/schemaModels"  //データベースからデータの読み取りの機能はModelの中にあるより

export async function GET(request,context){
    try{
        await connectDB() //データの読み取りにはデータベースとの接続が必要より
        //await ItemModel.find()  //すべてのアイテムデータの読み取り
        const allItems = await ItemModel.find() 
        return NextResponse.json({message:"アイテム読み取り成功（オール）",allItems:allItems})
    }catch{
        return NextResponse.json({message:"アイテム読み取り失敗（オール）"})
    }
}

//パフォーマンス向上のためにリクエストごとにデータを取得しないのがデホォルトの動作
export const revalidate = 0  //キャッシュを無効化するために追加  