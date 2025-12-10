"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

const Login =() => {
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const router=useRouter()

    const handleSubmit = async(event) => {
        event.preventDefault() //ボタンを押してリロードされるのを防ぐ
        try{
            //fetch:データの送信
            const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/user/login`,{
                method:"POST",
                headers:{
                    "Accept":"application/json",
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    email:email,
                    password:password
                })
            })
            const jsonData = await response.json()
            //console.log(jsonData)
            localStorage.setItem("token",jsonData.token) //token:保管するデータの名前 jsonData.token:保管するデータ
            alert(jsonData.message)

            router.push("/")
            router.refresh()
        }catch(error){
            alert("ログイン失敗")
        }
    }
    return(
        <div>
            <h1 className="page-title">ログインページ</h1>
            <form onSubmit={handleSubmit}>
                <input 
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                 type="text" name="email" placeholder="メールアドレス" required/>
                <input 
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 type="text" name="password" placeholder="パスワード" required/>
                <button>ログイン</button>
            </form>
        </div>

    )
}
export default Login