import React, { useState } from 'react' 

const HotelForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        location: "",
        rating: 0,
        website: "",
        phoneNumber: "",
        checkInTime: "",
        checkOutTime: "", 
        amenities: "",
        priceRange: "",
        reservationsNeeded: false,
        isParkingAvailable: false,
        isWifiAvailable: false, 
        isPoolAvailable: false,
        isSpaAvailable: false,
        isRestaurantAvailable: false,
        photos: ""

    }) 

    const handleChange = (e) => {
       const { name, value, type, checked } = e.target 
       setFormData((prevState) => ({
        ...prevState,
        [name] : 
            type === "checkbox"
             ? checked 
             : name === "rating" 
             ? parseInt(value) 
             : name === "amenities"
             ? value.split(",").map((a) => a.trim())
             : name === "photos"
             ? value.split(",").map((p) => p.trim())
             : value 
                  
       }))
    } 

    const handleSubmit = async (event) => {
      event.preventDefault() 

      try {
        const response = await fetch("https://backend-hotel-model.vercel.app/hotels/",
            {
                method: "POST",
                headers: {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify(formData)
            }
        ) 
        
        if(!response.ok){
            throw new Error("Failed to add Hotel.")
        }
        const data = await response.json() 

        console.log("New hotel added: ", data)
        
      } catch (error) {
        console.log(error)
      }
    }

    return (
        <div>
          <h1>Add New Hotel</h1>
          <form onSubmit={handleSubmit}>
            <label>Name: </label>
            <br />
            <input type="text" name='name' value={formData.name} onChange={handleChange} />
            <br />
            <br />
            <label>Category: </label>
            <br />
            <select name="category" value={formData.category} onChange={handleChange} >
                <option value="">Select a Category</option>
                <option value="Budget">Budget</option>
                <option value="Mid-Range">Mid-Range</option>
                <option value="Luxury">Luxury</option>
                <option value="Boutique">Boutique</option>
                <option value="Resort">Resort</option>
                <option value="Other">Other</option>
            </select>
            <br />
            <br />
            <label>Location: </label>
            <br />
            <input type="text" name='location' value={formData.location} onChange={handleChange} />
            <br />
            <br />
            <label>Rating: </label>
            <br />
            <input type="number" name='rating' value={formData.rating} onChange={handleChange} />
            <br />
            <br />
            <label>Website: </label>
            <br />
            <input type="text" name='website' value={formData.website} onChange={handleChange} />
            <br />
            <br />
            <label>Phone Number: </label>
            <br />
            <input type="text" name='phoneNumber' value={formData.phoneNumber} onChange={handleChange} />
            <br />
            <br />
            <label>Check-in-Time: </label>
            <br />
            <input type="text" name='checkInTime' value={formData.checkInTime} onChange={handleChange}/>
            <br />
            <br />
            <label>Check-out-Time: </label>
            <br />
            <input type="text" name="checkOutTime" value={formData.checkOutTime} onChange={handleChange} />
            <br />
            <br />
            <label>Amenities: </label>
            <br />
            <input type="text" name='amenities' value={formData.amenities} onChange={handleChange} />
            <br />
            <br />
            <label>Price Range: </label>
            <br />
            <select name="priceRange" value={formData.priceRange} onChange={handleChange}>
                <option value="">Select a Price Range</option>
                <option value="$$ (11-30)">$$ (11-30)</option>
                <option value="$$$ (31-60)">$$$ (31-60)</option>
                <option value="$$$$ (61+)">$$$$ (61+)</option>
                <option value="Other">Other</option>
            </select>
            <br />
            <br />
            <label>Reservation Needed <input type="checkbox" name="reservationsNeeded" checked={formData.reservationsNeeded} onChange={handleChange} /></label>
            <br />
            <br />
            <label>Parking Available <input type="checkbox" name='isParkingAvailable' checked={formData.isParkingAvailable} onChange={handleChange} /></label>
            <br />
            <br /> 
            <label>Wifi Available <input type="checkbox" name='isWifiAvailable' checked={formData.isWifiAvailable} onChange={handleChange}/></label>
            <br />
            <br />
            <label>Pool Available <input type="checkbox" name='isPoolAvailable' checked={formData.isPoolAvailable} onChange={handleChange}/></label>
            <br />
            <br />
            <label>Space Available <input type="checkbox" name='isSpaAvailable' checked={formData.isSpaAvailable} onChange={handleChange} /></label>
            <br />
            <br />
            <label>Restaurant Available <input type="checkbox" name='isRestaurantAvailable' checked={formData.isRestaurantAvailable} onChange={handleChange}/></label>
            <br />
            <br />
            <label>Photos: </label>
            <br />
            <input type="text" name='photos' value={formData.photos} onChange={handleChange} />
            <br />
            <br />
            <button type='submit'>Submit</button>
            </form>
        </div>
    )
} 

export default HotelForm; 