import React from "react"
import { createRoot } from "react-dom/client"

const PRESETS = [
  { label: "1 min", seconds: 60 },
  { label: "3 min", seconds: 3 * 60 },
  { label: "5 min", seconds: 5 * 60 },
  { label: "10 min", seconds: 10 * 60 },
  { label: "30 min", seconds: 30 * 60 },
  { label: "1 hr", seconds: 60 * 60 }
]

function formatTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return [
    String(hours).padStart(2, "0"),
    String(minutes).padStart(2, "0"),
    String(seconds).padStart(2, "0")
  ].join(":")
}

function TimerApp() {
  const [selectedSeconds, setSelectedSeconds] = React.useState(0)   // 总设定时间
  const [remainingSeconds, setRemainingSeconds] = React.useState(0) // 剩余时间
  const [isRunning, setIsRunning] = React.useState(false)

  // 按预设分钟按钮（只能在还没开始的时候加）
  function handlePresetClick(secondsToAdd) {
    if (isRunning) return  // 计时中就不再改变时间，先简单这样

    setSelectedSeconds(prev => prev + secondsToAdd)
    setRemainingSeconds(prev => prev + secondsToAdd)
  }

  // Start
  function handleStart() {
    if (isRunning) return
    if (selectedSeconds <= 0) return  // 没设时间就不开始

    setIsRunning(true)
  }

  // Cancel：清零 & 停止
  function handleCancel() {
    setIsRunning(false)
    setSelectedSeconds(0)
    setRemainingSeconds(0)
  }

  // 倒计时逻辑
  React.useEffect(() => {
    if (!isRunning) return
    if (remainingSeconds <= 0) {
      setIsRunning(false)
      // 这里你可以接你的 alarm 声音
      // alarmSound.play() 之类的
      return
    }

    const id = setInterval(() => {
      setRemainingSeconds(prev => prev - 1)
    }, 1000)

    return () => clearInterval(id)
  }, [isRunning, remainingSeconds])

  const totalMinutes = Math.round(selectedSeconds / 60)

  return (
    <div className="timer-page">
      <div className="timer-circle">
        <div className="time-display">
          {formatTime(remainingSeconds || selectedSeconds)}
        </div>
        <div className="total-label">
          {totalMinutes > 0 ? `${totalMinutes} min` : "Set time"}
        </div>
        {/* 这里可以放一个重置图标按钮，将来想加的话 */}
      </div>

      <div className="preset-grid">
        {PRESETS.map(preset => (
          <button
            key={preset.label}
            className="preset-btn"
            onClick={() => handlePresetClick(preset.seconds)}
            disabled={isRunning}
          >
            {preset.label}
          </button>
        ))}

        <button
          className="start-btn"
          onClick={handleStart}
          disabled={isRunning || selectedSeconds === 0}
        >
          Start
        </button>

        <button
          className="cancel-btn"
          onClick={handleCancel}
          disabled={!isRunning && selectedSeconds === 0}
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

const root = createRoot(document.getElementById("root"))
root.render(<TimerApp />)
