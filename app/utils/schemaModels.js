import mongoose from "mongoose"
import { type } from "os"
const Schema =mongoose.Schema

//new Schema内で保存したいデータの形と種類を定義
//price は数値型でも可
const ItemSchema = new Schema({

    title:String,
    image:String,
    price:String,
    descritption:String,
    email:String,
})

//ユーザデータを取り扱うため
const UserSchema = new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true, //emailを必須条件にしたいため
        unique:true
    },
    password:{
        type:String,
        required:true

    }
})  
//Model:データベースに対して実行する操作を行うためのもの（ItemModelにょりほかのファイルで読み込んで利用できる）
export const ItemModel = mongoose.models.Item||mongoose.model("Item",ItemSchema)
//ユーザのデータを作成
export const UserModel = mongoose.models.User||mongoose.model("User",UserSchema)