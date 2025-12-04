import React, {useEffect, useState} from 'react';

import './index.css';


interface FlipUnitProps {
    digit: string;
}


const calculateMinutesLeft = (): string => {
    const now = new Date();
    const target = new Date();

    target.setHours(22, 50, 0, 0);

    if (now.getHours() > 22 || (now.getHours() === 22 && now.getMinutes() >= 50)) {
        target.setDate(target.getDate() + 1);
    }

    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const targetMinutes = target.getHours() * 60 + target.getMinutes() + (target.getDate() - now.getDate()) * 24 * 60;

    const diffMinutes = targetMinutes - nowMinutes;

    return diffMinutes.toString().padStart(4, '0');
};



const FlipUnit: React.FC<FlipUnitProps> = ({digit}) => {
    const [currentDigit, setCurrentDigit] = useState(digit);
    const [prevDigit, setPrevDigit] = useState(digit);
    const [isFlipping, setIsFlipping] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPrevDigit(currentDigit);

        queueMicrotask(() => {
            setCurrentDigit(digit);
            setIsFlipping(true);
        });

        const timer = setTimeout(() => {
            setIsFlipping(false);
        }, 600);

        return () => clearTimeout(timer);
    }, [currentDigit, digit]);


    return (<div className={`flip-unit ${isFlipping ? 'flipping' : ''}`}>
        <div className="upper-card" style={{zIndex: 0}}>
            <span>{currentDigit}</span>
        </div>
        <div className="lower-card" style={{zIndex: 0}}>
            <span>{currentDigit}</span>
        </div>

        <div className="upper-card flip-card-front">
            <span>{prevDigit}</span>
        </div>
        <div className="lower-card flip-card-back">
            <span>{currentDigit}</span>
        </div>
    </div>);
};


const FlipClock: React.FC = () => {
    const [timeStr, setTimeStr] = useState(calculateMinutesLeft);
    useEffect(() => {
        const timer = setInterval(() => {
            const newTimeStr = calculateMinutesLeft();
            if (newTimeStr !== timeStr) {
                setTimeStr(newTimeStr);
            }
        }, 1000);
        return () => clearInterval(timer);
    }, [timeStr]);
    const digits = timeStr.split('');
    return (<div className="flip-clock-container">
        {digits.map((digit, index) => (<FlipUnit key={`digit-${index}`} digit={digit}/>))}
    </div>);
};

export default FlipClock;