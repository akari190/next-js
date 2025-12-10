import Image from "next/image"
import Link from "next/link"

const getSingleItem = async(id) => {
    //console.log(id)
    const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/item/readsingle/${id}`,
        {cache:"no-store"}
    )
    const jsonData = await response.json()
    //console.log(jsonData)
    const singleItem = jsonData.singleItem
    return singleItem
    //console.log(jsonData.singleItem)
    
}

const ReadSingleItem = async(context) =>{
    //console.log(context)
    const params =await context.params
    const singleItem = await getSingleItem(params.id)
    //console.log(singleItem)
    return(
        <div className="grid-container-si">
            <div>
            {singleItem?.image && singleItem.image !== "none" && (
                <Image
                    src={
                        singleItem.image.startsWith("http")
                            ? singleItem.image
                            : "/" + singleItem.image.replace(/^\/+/, "") // ← ここで //img3.jpg を /img3.jpg に矯正
                    }
                    width={750}
                    height={500}
                    alt="item-image"
                    priority
                />
            )}

            </div>
            <div>
                <h1>{singleItem.title}</h1>
                <h2>¥{singleItem.price}</h2>
                <hr/>
                <p>{singleItem.description}</p>
                    <div>
                        <Link href ={`/item/update/${singleItem._id}`}>
                        アイテム編集
                        </Link>
                        <Link href ={`/item/delete/${singleItem._id}`}>
                        アイテム削除
                        </Link>
                    </div>
            </div>
        </div>
    )
}
export default ReadSingleItem