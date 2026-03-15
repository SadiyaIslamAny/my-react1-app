import { useState } from "react"

export default function Batsman (){
    const [runs, setRuns] = useState(0);
    const [sixes , setSixes] = useState(0);

    const handleSingles = () =>{
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }

    const handleFour = () =>{
        const updatedRuns = runs + 4;
        setRuns(updatedRuns);
    }

    const handleSix = () =>{
        const updatesRuns = runs + 6;
        const updateSixes = sixes + 1;
        setSixes(updateSixes);
        setRuns(updatesRuns);
    }

    
    return(
        <div>
            <h3>player: bangladeshi batsman</h3>
            <p><small>six:{sixes}</small></p>
            {
                runs > 50 && <p>Your Score: 50</p>
            }
            <h3>score: {runs}</h3>
            <button onClick={handleSingles}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}