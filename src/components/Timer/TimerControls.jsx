function TimerControls({ isRunning, onToggle, onBack, onForward }) {
  return (
    <div>
      <button onClick={onBack}>−5 сек</button>
      <button onClick={onToggle}>{isRunning ? "Стоп" : "Старт"}</button>
      <button onClick={onForward}>+5 сек</button>
    </div>
  );
}

export default TimerControls;
