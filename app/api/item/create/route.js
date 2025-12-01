//1.アイテムの作成：ユーザ（フロントエンド）からアイテムのデータを受け取る
import {NextResponse} from "next/server"
import connectDB from "../../../utils/database"
import { ItemModel } from "../../../utils/schemaModels"
//export async function "HTTPメソッドを指定する"
//request:the data from frontend
export async function POST(request){ //作成だからGETよりPOSTの方が望ましい
    const reqBody = await request.json() //フロントエンドから送られてきたデータを一度reqBoduに格納する
   // console.log(reqBody)
    try{
        //console.log(await request.json())
        //接続、書き込み処理が完全に完了した場合に実行するよりawaitを使用
        await connectDB() //database.jsのconnectDBをこっちで読み込む
        await ItemModel.create(reqBody)  //MongoDBに書き込みを行うコード（createのかっこ内に書き込みたいデータを入れる）
        return NextResponse.json({message:"アイテム作成成功"})
    }catch{
        //保存処理が失敗した場合のコード
        return NextResponse.json({message:"アイテム作成失敗"})
    }
}   

//mongodb+srv://aka_practice_db_user:<db_password>@cluster0.rbftpkm.mongodb.net/?appName=Cluster0