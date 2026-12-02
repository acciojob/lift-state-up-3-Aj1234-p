import '../styles/style.css';
function ChildComponent2({setSelectedOption}){
  function handleOption(e){
      
       setSelectedOption(e.target.textContent);
  }
    return(
      <>
       <div className='child2'>
        <h1>Child Component 2</h1>
        <button onClick={handleOption}>Option 2</button>
       </div>
      </>
    )
}

export default ChildComponent2;