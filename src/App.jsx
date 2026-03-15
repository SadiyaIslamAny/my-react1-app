import './App.css'
import Batsman from './batsman';
import Counter from './counter';

function App() {

function handleClick(){
  alert("I am clicked");
}

//  arrow function
const handleClick3 = () => alert('clicked')

const handleAdd5 = (num) => {
  const newNumber = num + 5;
  console.log(newNumber);
}
  return (
    <>
  
          <h1>Get started</h1>
          <Batsman></Batsman>
          <Counter></Counter>
          <button className='btn' onClick={handleClick}>click me </button>
          <button className='btn' onClick={function handleClick2(){
            alert("clicked me");
          }}>click me 2</button>

          <button className="btn" onClick={handleClick3}>click me 3 </button>
          {/* directly arrow function */}
          <button className="btn" onClick={() => alert("click 4")}>click me 4</button>

         <button className='btn' onClick={() => handleAdd5(10)}>click add 5</button>
    
    </>
  )
}

export default App
