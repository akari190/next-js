//アイテムデータを一つ読み取ると投稿の処理
"use client"
import {useState,useEffect} from "react"
import {useRouter,useParams} from "next/navigation" //トップページに移動させる
import Image from "next/image"
import Link from "next/link"
import useAuth from "../../../utils/useAuth"

const DeleteItem = (context) =>{
    const [title,setTitle] = useState("")
    const [price,setPrice] = useState("")
    const [image,setImage] = useState("")
    const [description,setDescription] = useState("")
    const [email,setEmail] = useState("")

    const router = useRouter()
    const params = useParams()

    const loginUserEmail = useAuth()

    //特定のタイミングで実行したい操作があるとき（ここでは、ページの表示前にアイテムデータを取得するという操作
    useEffect(() => {
        const getSingleItem = async(id) => {
            //console.log(id)
            const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/item/readsingle/${id}`,
                {cache:"no-store"}
            )
            const jsonData = await response.json()
            const singleItem = jsonData.singleItem
            //return singleItem

            //取得したデータを各stateに書き込めば表示できる
            setTitle(singleItem.title)
            setPrice(singleItem.price)
            setImage(singleItem.image)
            setDescription(singleItem.description)
            setEmail(singleItem.email)

        }
    getSingleItem(params.id) //getSingleItemを呼び出し実行する

},[params]) //context:useEffectの動作を一回だけに制限する

    //データの送信処理を行う
    const handleSubmit = async(e) =>{
        e.preventDefault()
        try{
            //データの投稿
            //データの送信が完了したときに、バックエンドから返されるレスポンスを確認するため、レスポンスデータを格納する
            const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/item/delete/${params.id}`,{
                method:"DELETE",
                headers: {
                    "Accept":"application/json",
                    "Content-Type":"application/json",
                    "Authorization":`Bearer ${localStorage.getItem("token")}` //トークンを置く変数を用意
                },
                body:JSON.stringify({
                    email:loginUserEmail
                })
            })
            const jsonData = await response.json()
            alert(jsonData.message)
            router.push("/")
            router.refresh()
        }catch{
            alert("アイテム削除失敗")
        }
    }
    //現在ログインしている人のメアドと各アイテムデータにある作成者のメアドを比較
    if(loginUserEmail==email){
        return(
            <div>
                <h1 className="page-title">アイテム削除</h1>
                <form onSubmit = {handleSubmit}>
                    <h2>{title}</h2>
                    {(
                        image &&
                        typeof image === "string" &&
                        (image.startsWith("http") || image.startsWith("/"))
                    ) ? (
                        <Image 
                            src={image}
                            width={750}
                            height={500}
                            alt="item-image"
                            priority
                        />
                    ) : (
                        <p>No image available</p>
                    )}

                    <h3>¥{price}</h3>
                    <p>{description}</p>
                    <button>削除</button>           
                </form>
            </div>
        )
    }else{
        return <h1>権限がありません</h1>
    }
}
export default DeleteItem