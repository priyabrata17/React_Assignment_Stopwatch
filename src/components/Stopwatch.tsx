import { useState, useEffect } from "react";
import { VscDebugRestart } from "react-icons/vsc";
import { IoPlaySkipForwardCircleOutline, IoPauseCircleOutline } from "react-icons/io5";
import { TiStopwatch } from "react-icons/ti";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const formattedTime = (): string => {
    const hrs = String(Math.floor(time / 3600)).padStart(2, "0");
    console.log("hrs",hrs);
    const mins = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
    console.log("min",mins);
    const secs = String(Math.floor(time % 60)).padStart(2, "0");
    console.log("sec",secs);

    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <>
      <div className="max-w-6xl w-full mx-auto bg-[#eff1f9] shadow-lg my-4 p-3 rounded-sm">
        <h1 className="flex items-center justify-center gap-2 text-4xl my-4 text-center">
          <span className="mt-1 text-4xl text-[#693d6f]"><TiStopwatch /></span>StopWatch
        </h1>
        <h2 className="text-3xl my-4 text-center text-red-700">
          {formattedTime()}
        </h2>
        <div className="flex justify-center items-center my-4 p-4">
          <button
            onClick={() => setIsRunning(true)}
            className="flex items-center justify-center gap-2 bg-blue-200 p-2 text-2xl rounded-sm mx-3 hover:bg-blue-300 transition duration-150 delay-100 hover:scale-110"
          >
            Start<span className="mt-1 text-3xl"><IoPlaySkipForwardCircleOutline /></span>
          </button>
          <button
            onClick={() => setIsRunning(false)}
            className="flex items-center justify-center gap-2 bg-yellow-400 p-2 text-2xl rounded-sm mx-3 hover:bg-yellow-500 transition duration-150 delay-100 hover:scale-110"
          >
            Pause<span className="mt-1 text-3xl"><IoPauseCircleOutline /></span>
          </button>
          <button
            onClick={() => {
              setIsRunning(false);
              setTime(0);
            }}
            className="flex items-center justify-center gap-2 bg-red-500 text-white p-2 text-2xl rounded-sm mx-3 hover:bg-red-600 transition duration-150 delay-100 hover:scale-110"
          >
            Reset<span className="mt-1 text-[28px]"><VscDebugRestart /></span>
          </button>
        </div>
      </div>
    </>
  );
}
