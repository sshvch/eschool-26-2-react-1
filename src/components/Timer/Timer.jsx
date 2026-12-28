import { useEffect, useState } from "react";
import TimerDisplay from "./TimerDisplay";
import TimerControls from "./TimerControls";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  function toggleTimer() {
    setIsRunning((prev) => !prev);
  }

  function goBack() {
    setSeconds((prev) => Math.max(0, prev - 5));
  }

  function goForward() {
    setSeconds((prev) => prev + 5);
  }

  return (
    <section>
      <h2>Таймер</h2>
      <TimerDisplay seconds={seconds} />
      <TimerControls
        isRunning={isRunning}
        onToggle={toggleTimer}
        onBack={goBack}
        onForward={goForward}
      />
    </section>
  );
}

export default Timer;
