import { NextResponse } from "next/server";
import connectDB from "../../../../utils/database";
import { ItemModel } from "../../../../utils/schemaModels";

//PUT：HTTPメソッドを修正するより
export async function PUT(request,context){
    //.json():requestの追加、中身を解析する
    //reqBody:データを格納する
    const params = await context.params; // ← await を忘れない
    const reqBody = await request.json().catch(()=> ({})) //フロントエンドから送られてきた修正済みのデータを受け取るため
    try{
        await connectDB()
        const singleItem = await ItemModel.findById(params.id)

        //アイテムを作成した人と、修正を試みる人が同じかどうかを確認する
        if(singleItem.email == reqBody.email){
            //_id:とする意味：データの特定にはIDが必要であることを指定する必要があるため
            await ItemModel.updateOne({_id:params.id},reqBody)  //updateOne：修正
            return NextResponse.json({message:"アイテム編集成功"})
        }else{
            return NextResponse.json({message:"ほかの人が作成したアイテムです"})
        }

    }catch{
        return NextResponse.json({message:"アイテム編集失敗"})
    }
}