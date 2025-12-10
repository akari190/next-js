"use client" //クライアントコンポーネントとして動作させるため
import { useState } from "react" //stateを使うためにインポート:state=データを一時的に保管しておこう場所
const Register = () => {
      //ユーザのしめいである名前というデータを保管する場所を作る:()内にstateのデフォルトのデータを入れる
      //初期値にはまだデータが存在していないため空欄
    const [name,setName] = useState("") 
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    //console.log(name)
    const handleSubmit = async(event) => {
        //preventdefaultはeの中に入っているため
        event.preventDefault() //フォームのデフォルトの動作をキャンセル（ページのリロードを防ぐ）
            try{
                //route.jsでのフロントエンドに対するレスポンスを表示させればいい
                const response =await fetch(`${process.env.NEXT_PUBLIC_URL}/api/user/register`,{
                    // この新規ユーザを登録してくださいとバックエンド側にリクエストする
                    //headers:POSTリクエストの補足情報
                    //body:送信するデータ
                    method:"POST",
                    headers:{
                        "Accept":"application/json",
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify({
                        name:name,
                        email:email,
                        password:password   
                    })
                })
                //responseデータはストリーム形式のため、json形式へと変換する必要がある
                const jsonData = await response.json()
                alert(jsonData.message)
            }catch(error){
                console.log("ユーザー登録失敗:",error)
                alert("ユーザー登録失敗")
                
            }
    }
    return (
        <div>
            <header>
                ヘッダ
            </header>
            <h1 className="page-title">ユーザー登録ページ</h1>
            <form onSubmit ={handleSubmit}>
                {/* inputに入力された名前のデータをnameというstateに保管するより ，value:inputに入力されたデータ→event（いろんなデータが入ってる）に入る*/}
                <input value={name} 
                    onChange={(event)=> {
                        setName(event.target.value)
                        //console.log(event)
                    }}  
                    type="text" name="name" placeholder="名前" required/>
                <input value={email} 
                    onChange={(event)=> {
                        setEmail(event.target.value)
                        //console.log(event)
                    }}
                    type="text" name="email" placeholder="メールアドレス" required/>
                <input value={password} 
                    onChange={(event)=> {
                        setPassword(event.target.value)
                        //console.log(event)
                    }}
                    type="text" name="password" placeholder="パスワード" required/>
                <button>登録</button>
            </form>
            <footer>
                フッター
            </footer>
        </div>
    )
}
export default Register;
