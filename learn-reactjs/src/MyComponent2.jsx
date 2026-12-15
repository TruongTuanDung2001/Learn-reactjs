import react, {useState} from 'react';

function MyComponent2(){
    const [cars, setCars] = useState([]);
    const [carYear, setCarYear] = useState(new Date().getFullYear());
    const [carMake, setCarMake] = useState("");
    const [carModel, setCarModel] = useState("");

    //
    function handleAddCar(){
        // [{}, {}, {}, ...];
        const newCar = {
            year: carYear,
            make: carMake, 
            model: carModel,
        }

        // thêm vô
        setCars(c => [...cars, newCar]);
        
        // set rỗng lại
        setCarYear(new Date().getFullYear());
        setCarMake("");
        setCarModel("");
    }

    //
    function handleRemoveCar(index){
        setCars(c => c.filter((_, i) => i !== index));
    }

    //
    function handleYearChange(event){
        setCarYear(event.target.value);
    }

    //
    function handleMakeChange(event){
        setCarMake(event.target.value);
        event.target.value = "";
    }

    //
    function handleModelChange(event){
        setCarModel(event.target.value);
    }

    //
    return (
        <div>
            <h2>List of Car Objects 2</h2>
            <ul>
                {cars.map((car, i) => <li key={i} onClick={() => handleRemoveCar(i)} >Year: {car.year} - Make: {car.make} - Model: {car.model}</li>)}
            </ul>

            {/*  */}
            <input type="number" value={carYear} onChange={handleYearChange} />
            <input type="text" value={carMake} onChange={handleMakeChange} />
            <input type="text" value={carModel} onChange={handleModelChange} />

            <button onClick={handleAddCar}>Add Car</button>
        </div>
    )
}

export default MyComponent2;