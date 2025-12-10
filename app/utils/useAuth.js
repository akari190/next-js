//複数のページで使う機能よりutilsに書く
//ログイン状態の判定機能とトークンを解析する処理
import {useRouter} from "next/navigation"
import {jwtVerify} from "jose"
import {useState , useEffect} from "react"
const useAuth = () =>{
    const [loginUserEmail,setLoginUserEmail] = useState("")
    const router = useRouter()
    //ページが表示される前に行いたい処理
    useEffect(()=>{
        //useEffectにはasyncが使用できないため
        const checkToken = async()=>{
        const token = localStorage.getItem("token")
        //トークンがないとき
        if(!token){
            router.push("/user/login")
        }

        try{
            //middlewareで使用しているものと同じシークレットキーが必要より、コピーしてくる
            const secretKey = new TextEncoder().encode("next-market-app-book")
            const decodedJwt = await jwtVerify(token,secretKey) //トークンの解析，decodedJwt:有効なトークンを解析したデータを入れる
            //解析したトークンの中にあるログインユーザのメールアドレスを恰好
            setLoginUserEmail(decodedJwt.payload.email)
        }catch{
            routeModule.push("/user/login")
        }
      }
      checkToken()
    },[router])
    return loginUserEmail
   
}
export default useAuth