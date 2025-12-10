import { NextResponse } from "next/server";
import {SignJWT} from "jose" //SinghJWT:JWT（トークン）を発行するためのクラス
import connectDB from "../../../utils/database";    
import { UserModel } from "../../../utils/schemaModels";

export async function POST(request){
    const reqBody = await request.json()
    try{
        await connectDB() //ログインを試みる人のデータがデータベースに存在するかを確認→データの読み取りが必要
        //await UserModel.findOne({email:reqBody.email})  //ログイン画面で入力されたメールアドレスが存在しているかどうか
        const savedUserData = await UserModel.findOne({email:reqBody.email})
        //console.log(savedUserData)
        if(savedUserData){
            //ユーザデータが存在する場合の処理
            if(reqBody.password==savedUserData.password){
                //パスワードが一致した場合の処理
                
                //pulish the secret key 
                //new TextEncoder().encode() : 文字列をUint8Arrayに変換する
                const secretKey = new TextEncoder().encode("next-market-app-book")
                //ペイロード(トークンに含ませるデータ）の作成 : ログイン画面で入力されたデータはreqBodyに格納されている
                const payload = {
                    email: reqBody.email
                }
                //pulish the token
                //発行されたトークンを格納するtokenを用意
                const token = await new SignJWT(payload)
                                        .setProtectedHeader({alg:"HS256"})   //アルゴリズムとしてHS256を指定
                                        .setExpirationTime("1d")              //有効期限：１D
                                        .sign(secretKey)
                                        
                return NextResponse.json({message:"ログイン成功",token:token})
            }else{
                //パスワードが不一致の場合の処理
                return NextResponse.json({message:"ログイン失敗: パスワード間違っています"})
            }
        }else{
            //ユーザデータが存在しない場合の処理
            return NextResponse.json({message:"ログイン失敗 : ユーザ登録をしてください"})
        }
    }catch(e){
        console.error(e);
        return NextResponse.json({message:"ログイン失敗: エラーが発生しました"})
    }

}
