import { useEffect,useState } from "react";

function Timer(props){
    const [timeLeft,setTimeLeft] = useState(5*60*1000);


    useEffect(()=>{
        if (!props.isRunning|| props.isSubmit || timeLeft === 0)  return;
        
        const interval = setInterval(()=>{
                setTimeLeft(prev=>{
                    if(prev <= 1000) return 0;
                    return prev - 1000;
                });
            },1000);


        return ()=>{
            clearInterval(interval);
        }  
        
    },[props.isRunning ,props.isSubmit])

    useEffect(() => {
        if (timeLeft === 0) {
            props.onTimeUp();
            
        }

    }, [timeLeft,props.onTimeUp]);
    
    if(props.key){
        setTimeLeft(5*60*60)
    }
    
    function timeFormate(timeLeft){
        let minutes = Math.floor(timeLeft/(1000*60));
        let seconds = Math.floor(timeLeft/(1000)%60);
        
        minutes = String(minutes).padStart(2,'0');
        
        seconds = String(seconds).padStart(2,'0');
        

        return `${minutes}:${seconds}`
    }
    return(
        <div className="timer">
            <p className="time-remining">Time Remaining</p>
            <h2>{timeFormate(timeLeft)}</h2>
        </div>
    )
}
export default Timer;