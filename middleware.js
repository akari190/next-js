//middoleware.js : ユーザーのログイン状態を判定する機能
import {NextResponse} from "next/server"
import { jwtVerify } from "jose" //トークンを判定

export async function middleware(request){
    //console.log("ミドルウェア")
    //LocalStorageからトークンを取得し、HTTPheaderに格納し、requestとしてばっっくエンドに送信
    const token = await request.headers.get("authorization") ?.split(" ")[1] //フロントエンドから送られたリクエストのauthorizationヘッダーからトークンを取得する
    //const token = "eyJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6ImZpcnN0X3JlZ2lzdEBnbWFpbC5jb20iLCJleHAiOjE3NjUzNDA4MzZ9.v9mmHsUwsUhUsTRL69-_mDSltO34iVG107IWWhk6-aw"
    //await  request
    if(!token){
        return NextResponse.json({message:"トークンがありません"})
    }
    try{
        const secretKey = new TextEncoder().encode("next-market-app-book")
        const decodedJwt = await jwtVerify(token,secretKey)
        //console.log("decodeJwt:",decodedJwt)
        //.next() : このファイルでの処理が問題なく完了したことを報告
        return NextResponse.next()
    }catch(e){
        console.error(e);
        return NextResponse.json({message:"トークンが正しくないので、ログインしてください"})
    }
}

export const config = {
    //[]内に適用したいファイルを書き込む
    //:path* : 内部の[id]などの可変部分を含むすべてのパスに適用する
    matcher: ["/api/item/create","/api/item/update/:path*","/api/item/delete/:path*"],
}