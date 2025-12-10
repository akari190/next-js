"use client"
import {useState,useEffect} from "react"
import {useRouter,useParams} from "next/navigation" //トップページに移動させる
import useAuth from "./../../../utils/useAuth"

const UpdateItem = (context) =>{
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
            const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/item/update/${params.id}`,{
                method:"PUT",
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
            alert("アイテム編集失敗")
        }
    }
    if(loginUserEmail == email){
        return(
            <div className = "page-title">
                <h1>アイテム編集</h1>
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
                        name="description" rows={15} placeholder="商品説明" required></textarea>
                    <button>編集</button>                
                </form>
            </div>
        )
        }else{
                return <h1>権限がありません</h1>
        }
}
export default UpdateItem