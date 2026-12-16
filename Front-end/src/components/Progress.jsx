

function Progress(props){
    const progressPercent = (props.current / props.len) * 100;

    return (
        
        <div className="progress-container">
            <div className="wrap">
                <div style={{bottom:`${-100 + progressPercent}%`}} className="progress-out"></div>
                <div className="progress-in">{props.current}/{props.len}</div>
            </div>
        </div>
    )
}

export default Progress;