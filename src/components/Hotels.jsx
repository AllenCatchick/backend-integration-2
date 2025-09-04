import useFetch from  "../useFetch" 
import { useState } from "react"

const Hotels = () => {
    const [successMessage, setSuccessMessage] = useState("")
    const { data, loading, error } = useFetch("https://backend-hotel-model.vercel.app/hotels/", [])

    console.log("Fetched Data: ",data)

    const handleDelete = async (hotelId) => {
        try {
            const response = await fetch(`https://backend-hotel-model.vercel.app/hotels/id/${hotelId}`,
                {method: "DELETE"}
            )

            if(!response.ok){
                throw "Failed to delete."
            } 
            
           const data = await response.json()
           if(data){
            setSuccessMessage("Deleted Hotel Successfully.")
            window.location.reload() 
           }
            
        } catch (error) {
            console.log("Failed to delete hotel.")
        }
    }
    return (
        <div>
           {loading && <p>Loading...</p>}
           {error && <p>{error}</p>} 

           <ul>
            {data?.map((hotel) => (
                <li key={hotel._id}>{hotel.name}{" "}{<button onClick={() => handleDelete(hotel._id)}>Delete</button>}</li>
            ))}
           </ul>
        </div>
    )
} 

export default Hotels; 