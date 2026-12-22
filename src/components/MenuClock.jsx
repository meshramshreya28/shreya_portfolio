'use client';

import { useEffect, useState } from 'react';

const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
const marks = Array.from({ length: 60 }, (_, i) => i);

// The Contact picture in the menu: the real time in India, with one mark for each second.
export default function MenuClock({ running }) {
    const [now, setNow] = useState(() => time.format(new Date()));

    useEffect(() => {
        if (!running) return undefined;
        const tick = () => setNow(time.format(new Date()));
        tick();
        const timer = setInterval(tick, 1000);
        return () => clearInterval(timer);
    }, [running]);

    const [hours, minutes, seconds] = now.split(':');

    return (
        <div className="clock">
            <svg viewBox="-100 -100 200 200">
                {marks.map((i) => (
                    <line
                        key={i}
                        y1={i % 5 ? -92 : -88}
                        y2="-98"
                        transform={`rotate(${i * 6})`}
                        className={i === Number(seconds) ? 'is-now' : i < Number(seconds) ? 'is-past' : undefined}
                    />
                ))}
            </svg>
            <div className="clock-words">
                <small>My time in India</small>
                <p>{hours}:{minutes}</p>
                <span>Write to me any time</span>
            </div>
        </div>
    );
}