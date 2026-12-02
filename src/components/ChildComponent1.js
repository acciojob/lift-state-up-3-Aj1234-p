import '../styles/App.css';
function ChildComponent1({setSelectedOption}){
  function handleOption(e){
    setSelectedOption(e.target.textContent);
  }
    return(
      <>
      <div className='child1'>
        <h1>Child Component 1</h1>
        <button onClick={handleOption}>Option 1</button>
      </div>
      </>
    )
}

export default ChildComponent1;