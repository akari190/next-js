import { NextResponse } from "next/server";
import connectDB from "../../../../utils/database";
import { ItemModel } from "../../../../utils/schemaModels";

//読み取り専用よりGET
//context：入力されたURLを取得する
export async function GET(request,context){
    //console.log(context)
    //console.log(context.params.id)  //URLの末尾の文字列のみ取得
    try{
        await connectDB()
        //await ItemModel.findById(context.params.id) //指定したデータを一つ読み取る
        const params = await context.params
        const singleItem = await ItemModel.findById(params.id) //singleItemに読み取ったデータが格納されてNextResponseでブラウザに送られて表示
        return NextResponse.json({message:"アイテム読み取り成功（シングル）",singleItem: singleItem})
    }catch(e){
        return NextResponse.json({message:"アイテム読み取り失敗（シングル）\nエラー: "+e} )

    }
}