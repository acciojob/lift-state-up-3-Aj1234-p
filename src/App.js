import { useState } from "react";
import './styles/App.css';
import ChildComponent1 from "./Component/ChildComponent1";
import ChildComponent2 from "./Component/ChildComponent2";

function App(){
  const [selectedOption,setSelectedOption] = useState('');
    return(
      <>
       <div className="parent">
         <h1>Parent Component</h1>
         <ChildComponent1 setSelectedOption={setSelectedOption}/>
         <ChildComponent2 setSelectedOption={setSelectedOption}/>
         <p>Selected option: {selectedOption}</p>
       </div>
      </>
    )
}
export default App;