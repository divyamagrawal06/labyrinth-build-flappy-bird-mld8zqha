
import { useState, useEffect } from 'react';

export default function FlappyBird() {
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [pipeX, setPipeX] = useState(0);
  const [birdY, setBirdY] = useState(200);
  const [gravity, setGravity] = useState(0.2);
  const [velocity, setVelocity] = useState(0);
  const [pipes = [], setPipes] = useState([]);
  const [bird = [], setBird] = useState([]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (!gameOver) {
        setVelocity(velocity + gravity);
        setBirdY(birdY + velocity);
        setPipeX(pipeX - 2);
        if (pipeX < -50) setPipeX(800);
        if (birdY < 0 || birdY > 400) setGameOver(true);
        if (
          (pipeX + 50 > birdY &&
            pipeX < birdY + 20 &&
            (birdY + 20 > 350 || birdY < 50))
        )
          setGameOver(true);
        if (pipeX === birdY) setScore(score + 1);
      }
    }, 16);
    return () => clearInterval(intervalId);
  }, [gravity, velocity, birdY, pipeX, score, gameOver]);

  const jump = () => {
    if (!gameOver) {
      setVelocity(-6);
      setTimeout(() => {
        setVelocity(0);
      }, 500);
    }
  };

  return (
    <div style={{ position: 'relative', width: '400px', height: '400px' }}>
      <div
        style={{
          position: 'absolute',
          top: '0px',
          left: '0px',
          width: '50px',
          height: '400px',
          backgroundColor: 'green',
          transform: 'translateX(' + pipeX + 'px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '0px',
          left: '0px',
          width: '20px',
          height: '400px',
          backgroundColor: 'green',
          transform: 'translateX(' + pipeX + 'px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '0px',
          left: '0px',
          width: '20px',
          height: '400px',
          backgroundColor: 'green',
          transform: 'translateX(' + (pipeX + 50) + 'px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '200px',
          left: '200px',
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          backgroundColor: 'blue',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '0px',
          left: '0px',
          fontSize: '24px',
          color: 'black',
          fontWeight: 'bold',
        }}
      >
        Score: {score}
      </div>
      <div
        style={{
          position: 'absolute',
          top: '0px',
          left: '0px',
          fontSize: '24px',
          color: 'red',
          fontWeight: 'bold',
        }}
      >
        Game Over!
      </div>
      <button
        style={{
          position: 'absolute',
          top: '0px',
          left: '0px',
          width: '100px',
          height: '50px',
          fontSize: '24px',
          backgroundColor: 'green',
          color: 'black',
          fontWeight: 'bold',
        }}
        onClick={jump}
      >
        Jump
      </button>
    </div>
  );
}
