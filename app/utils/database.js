/*
monooseを読みこむ

import mongoose  from "mongoose";
const connectDB = () => {}
export default connectDB

×：フロントエンドからリクエストを受け取りレスポンスを返す
→
*/
import mongoose  from "mongoose";
const connectDB = async() => {
    //接続が失敗したケース
    try{ //実行したい処理
        await mongoose.connect("mongodb+srv://aka_practice_db_user:mongodb_138@cluster0.rbftpkm.mongodb.net/nextAPPDataBase?appName=Cluster0")
        console.log("Success:Connected to MongoDB")
    }catch{ //失敗した場合の処理
        console.log("Failure:Unconnected to MongoDB")
        throw new Error()
    }
}
export default connectDB