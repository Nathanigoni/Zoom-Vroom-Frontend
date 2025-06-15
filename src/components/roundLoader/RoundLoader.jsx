import { useState, useEffect } from "react";

function RoundLoader() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const progressEndValue = 90;
        const speed = 100;

        const interval = setInterval(() => {
            setProgress((prevProgress) => {
                const newProgress = prevProgress + 1;
                if (newProgress === progressEndValue) {
                    clearInterval(interval);
                }
                return newProgress;
            });
        }, speed);

        return () => {
            clearInterval(interval);
        };
    }, []);

    return (
        <div className="containerR">
            <div className="circular-progress" style={{ background: `conic-gradient(#7d2ae8 ${progress * 3.6}deg, #ededed 0deg)` }}>
                <span className="progress-value">{progress}%</span>
            </div>
            <span className="text">HTML & CSS</span>
        </div>
    );
}

export default RoundLoader;