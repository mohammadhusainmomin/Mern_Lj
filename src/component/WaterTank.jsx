import React,{ useState , useEffect} from 'react'
 

const WaterTank = () => {

     const [changeTank,setchangeTank] = useState(0)
     const [tankLevel,setTankLevel] = useState("")

    useEffect(() => {
     
        if (changeTank < 20) {
            setTankLevel("water level is below 20")
        } else if (changeTank >= 20 && changeTank < 60) {
            setTankLevel("water level is below 60")
        } else {
            setTankLevel("water level is Good")
        }  
       
    }, [changeTank])
    

  return (
    <>
    <div className="App">
    <label>Enter Tank Level:</label>
    <input type="number"  onChange={(e) => {setchangeTank(e.target.value)}} />


    <h1>Tank level is:- <span>{tankLevel}</span></h1>
    </div>
    </> 
  )
}

export default WaterTank