import {NextResponse} from "next/server"
import connectDB from "../../../utils/database"
import { UserModel } from "../../../utils/schemaModels" 

//regist user : create new data  , so is equal to create item data
export async function POST(request){
    const reqBody = await request.json()
    try{
        await connectDB()
        await UserModel.create(reqBody)
        return NextResponse.json({message:"ユーザ登録成功"})
    }catch(e){
        console.error(e); 
        return NextResponse.json({ message: "ユーザ登録失敗"})
    }
}
