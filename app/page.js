//"use client" //クライアントコンポーネントとして動作させるため
//import hljs from "highlight.js";
import Link from "next/link"
import Image from "next/image"

//asyncないとawait使えない
//データの取得を行う→サーバーコンポーネントより、console.logの中身がターミナルにだけ表示される
const getALLItems = async() =>{
  const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/item/readall`,
    {cache:"no-store"} //キャッシュを利用しないように設定
  )
  const jsonData = await response.json()
  //console.log(jsonData)
  const allItems = jsonData.allItems  //getAllItemsにより取得されたデータのち、アイテムデータだけがallItemsに格納される
  return allItems
}
const ReadALLItems = async() => {
    //console.log(process.env.NEXT_PUBLIC_URL) //ロ＾カルホスト3000の置き換え
    const allItems = await getALLItems()
    //console.log(allItems)
    //map.で一つ一つのデータに分ける
    //key：個別のIDを付与する必要がある
    return (
        <div className="grid-container-in">
            {allItems.map(item =>
              <Link href={`/item/readsingle/${item._id}`} key={item._id}>
                <img src ={item.image}/>
                  <div>
                      <h2>¥{item.price}</h2>
                      <h3>{item.title}</h3>
                      <p>{item.description.substring(0,80)}...</p>
                  </div>
              </Link>
             )}
        </div>
    )
}

export default ReadALLItems