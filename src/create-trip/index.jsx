import React, { useEffect, useState } from 'react'
import { SelectBudgetOptions, SelectTravelsList } from '../constants/options'
import { Button } from "@/components/ui/button"
import { toast } from 'sonner'

const cities = [
  "Paris","London","New York","Tokyo","Sydney","Dubai","Rome","Barcelona","Singapore","Bangkok",
  "Los Angeles","Istanbul","Amsterdam","Berlin","Chicago","Toronto","Moscow","Beijing","Seoul",
  "Mumbai","Delhi","São Paulo","Mexico City","Cairo","Lagos","Johannesburg","Melbourne","Vienna",
  "Lisbon","Stockholm","Madrid","Hong Kong","Kuala Lumpur","San Francisco","Miami","Vancouver",
  "Budapest","Prague","Warsaw","Athens","Oslo","Helsinki","Dublin","Brussels","Copenhagen",
  "Zurich","Geneva","Montreal","Rio de Janeiro","Buenos Aires","Santiago","Lima","Bogotá","Caracas",
  "Jakarta","Manila","Ho Chi Minh City","Hanoi","Beirut","Tel Aviv","Riyadh","Jeddah","Doha",
  "Muscat","Abu Dhabi","Kuwait City","Baghdad","Tehran","Dhaka","Colombo",
  "Kathmandu","Ulaanbaatar","Harare","Nairobi","Kigali","Accra","Abidjan","Casablanca",
  "Marrakech","Algiers","Tunis","Tripoli","Addis Ababa","Dar es Salaam","Lusaka","Luanda","Kinshasa",
  "Pretoria","Cape Town","Durban","Canberra","Brisbane","Perth","Adelaide","Auckland","Wellington",
  "Christchurch","Osaka","Nagoya","Fukuoka","Sapporo","Kyoto","Yokohama","Hiroshima","Sendai",
  "Changsha","Shenzhen","Guangzhou","Shanghai","Chengdu","Xi'an","Hangzhou","Nanjing","Tianjin",
  "Shenyang","Dalian","Qingdao","Suzhou","Wuhan","Singapore","Bangkok","Phuket","Chiang Mai",
  "Ho Chi Minh City","Hanoi","Kuala Lumpur","Penang","Jakarta","Bali","Denpasar","Medan","Surabaya",
  "Manila","Cebu","Quezon City","Davao","Tokyo","Osaka","Nagoya","Fukuoka","Kyoto","Sapporo",
  "Seoul","Busan","Incheon","Daegu","Gwangju","Daejeon","New Delhi","Mumbai","Bangalore","Hyderabad",
  "Chennai","Kolkata","Pune","Ahmedabad","Surat","Jaipur","Lucknow","Kanpur","Nagpur","Indore",
  "Bhopal","Patna","Dhaka","Chittagong","Khulna","Rajshahi","Sylhet","Colombo","Kandy","Galle","Jaffna",
  "Beirut","Amman","Cairo","Alexandria","Giza","Casablanca","Marrakech","Algiers","Tunis","Tripoli","Rabat",
  "Accra","Lagos","Abuja","Kano","Johannesburg","Cape Town","Durban","Pretoria","Nairobi","Mombasa",
  "Addis Ababa","Dar es Salaam","Kigali","Lusaka","Harare","Kinshasa","Luanda","Antananarivo",
  "Maputo","Port Louis","Male","Honiara","Suva","Nuku'alofa","Apia","Pago Pago","Port Moresby",
  "Canberra","Sydney","Melbourne","Brisbane","Perth","Adelaide","Auckland","Wellington","Christchurch","Japan"
];

function CreateTrip() {
  const [formData, setFormData] = useState({});
  const [cityQuery, setCityQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const handleInputChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  useEffect(() => {
    console.log("Form data updated:", formData);
  }, [formData]);

  const handleCityChange = (value) => {
    setCityQuery(value);
    handleInputChange('destination', value);

    if (value.length > 0) {
      // Filter matching cities and remove duplicates
      let matches = [...new Set(cities.filter(city =>
        city.toLowerCase().startsWith(value.toLowerCase())
      ))];

      setSuggestions(matches.slice(0, 10)); // top 10 suggestions
    } else {
      setSuggestions([]);
    }
  };

  const selectCity = (city) => {
    setCityQuery(city);
    handleInputChange('destination', city);
    setSuggestions([]);
  };

  const OnGenerateTrip = () => {
    if (!formData?.destination || !formData?.noOfDays || !formData?.budget || !formData?.traveler) {
      toast("Please fill all details");
      return;
    }
    console.log("Trip generated with:", formData);
    toast("Trip generated successfully!");
  };

  return (
    <div className='sm:px-10 md:px-32 lg:px56 xl:px-10 px-5 mt-10'>
      <h2 className='font-bold text-3xl'>Tell us your Travel preference</h2>
      <p className='mt-3 text-gray-500 text-xl'>
        Just provide some information to generate the trip for you
      </p>

      <div className='mt-20'>
        {/* Destination */}
        <div className='relative'>
          <h2 className='text-xl my-3 font-medium'>What is your destination choice</h2>
          <input
            placeholder="Enter destination (e.g., Paris, Tokyo)"
            type="text"
            className="border p-2 rounded w-full"
            value={cityQuery}
            onChange={(e) => handleCityChange(e.target.value)}
          />
          {suggestions.length > 0 && (
            <ul className="absolute bg-white border rounded w-full mt-1 max-h-40 overflow-y-auto z-10">
              {suggestions.map((city, idx) => (
                <li
                  key={idx}
                  className="p-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => selectCity(city)}
                >
                  {city}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Days */}
        <div>
          <h2 className='text-xl my-3 font-medium'>How many days are you planning?</h2>
          <input
            placeholder="Ex. 4"
            type="number"
            min="1"
            max="30"
            className="border p-2 rounded w-full"
            onChange={(e) => handleInputChange('noOfDays', e.target.value)}
          />
        </div>

        {/* Budget */}
        <div>
          <h2 className='text-xl my-3 font-medium'>What is your Budget</h2>
          <div className='grid grid-cols-3 gap-5'>
            {SelectBudgetOptions.map((item, index) => (
              <div
                key={index}
                onClick={() => handleInputChange('budget', item.title)}
                className={`p-4 border cursor-pointer rounded-lg hover:shadow-lg ${
                  formData?.budget === item.title ? 'shadow-lg border-black' : ''
                }`}
              >
                <h2>{item.icon}</h2>
                <h2>{item.title}</h2>
                <h2>{item.desc}</h2>
              </div>
            ))}
          </div>
        </div>

        {/* Travelers */}
        <div>
          <h2 className='text-xl my-3 font-medium'>
            Who do you plan on travelling with?
          </h2>
          <div className='grid grid-cols-3 gap-5'>
            {SelectTravelsList.map((item, index) => (
              <div
                key={index}
                onClick={() => handleInputChange('traveler', item.people)}
                className={`p-4 border cursor-pointer rounded-lg hover:shadow-lg ${
                  formData?.traveler === item.people ? 'shadow-lg border-black' : ''
                }`}
              >
                <h2>{item.icon}</h2>
                <h2>{item.title}</h2>
                <h2>{item.desc}</h2>
              </div>
            ))}
          </div>
        </div>

        <Button onClick={OnGenerateTrip} className="mt-5">Generate Trip</Button>
      </div>
    </div>
  )
}

export default CreateTrip;
