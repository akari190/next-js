"use client"
import {useState} from "react"
import {useRouter} from "next/navigation" //トップページに移動させる
import useAuth from "../../utils/useAuth"

//データを送る機能
const CreateItem = () =>{
    const [title,setTitle] = useState("")
    const [price,setPrice] = useState("")
    const [image,setImage] = useState("")
    const [description,setDescription] = useState("")

    const router = useRouter()
    const loginUserEmail = useAuth()
    //console.log(loginUserEmail)

    //データの送信処理を行う
    const handleSubmit = async(e) =>{
        e.preventDefault()
        try{
            //データの投稿
            //データの送信が完了したときに、バックエンドから返されるレスポンスを確認するため、レスポンスデータを格納する
            const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/item/create`,{
                method:"POST",
                headers: {
                    "Accept":"application/json",
                    "Content-Type":"application/json",
                    "Authorization":`Bearer ${localStorage.getItem("token")}` //トークンを置く変数を用意
                },
                body:JSON.stringify({
                    title:title,
                    price:price,
                    image:image,
                    description:description,
                    email:loginUserEmail
                })
            })
            const jsonData = await response.json()
            alert(jsonData.message)
            router.push("/")
            router.refresh()
        }catch{
            alert("アイテム作成失敗")
        }
    }
    //loginUSerEMailにログインユーザのメールアドレスがあるときのみ
    if(loginUserEmail){
        return(
            <div className="page-title">
                <h1>アイテム作成</h1>
                <form onSubmit = {handleSubmit}>
                    <input value={title} 
                        onChange={(event)=> {
                            setTitle(event.target.value)
                            //console.log(event)
                        }}  
                        type="text" name="title" placeholder="アイテム名" required/>
                    <input value={price} 
                        onChange={(event)=> {
                            setPrice(event.target.value)
                            //console.log(event)
                        }}  
                        type="text" name="price" placeholder="価格" required/>
                    <input value={image} 
                        onChange={(event)=> {
                            setImage(event.target.value)
                            //console.log(event)
                        }}  
                        type="text" name="image" placeholder="画像" required/>
                    <textarea value={description} 
                        onChange={(event) => {
                            setDescription(event.target.value)
                        }}
                        name="description" rows={15} placeholde="商品説明" required></textarea>
                    <button>作成</button>                
                </form>
            </div>
        )
    }
}
export default CreateItem