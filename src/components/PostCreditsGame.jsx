import React, { useEffect, useRef, useState } from "react";

export default function PostCreditsGame({ onExit }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let playerX = canvas.width / 2;
    const playerW = 54;
    const playerH = 10;
    const keys = { left: false, right: false };
    let packets = [];
    let frame = 0;
    let currentScore = 0;
    let isOver = false;

    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = true;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = true;
      if (e.key === "Escape") onExit();
    };
    const onKeyUp = (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = false;
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const loop = () => {
      frame++;
      ctx.fillStyle = "#030303";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle grid
      ctx.strokeStyle = "rgba(20, 92, 255, 0.12)";
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      if (!isOver) {
        if (keys.left) playerX -= 6;
        if (keys.right) playerX += 6;
        playerX = Math.max(playerW / 2, Math.min(canvas.width - playerW / 2, playerX));

        if (frame % 26 === 0) {
          packets.push({
            x: 20 + Math.random() * (canvas.width - 40),
            y: -12,
            speed: 2.6 + Math.min(3.5, currentScore * 0.08),
            isBug: Math.random() < 0.28,
          });
        }

        for (let i = packets.length - 1; i >= 0; i--) {
          const p = packets[i];
          p.y += p.speed;

          ctx.fillStyle = p.isBug ? "#ff3b5c" : "#247BFF";
          ctx.fillRect(p.x - 6, p.y - 6, 12, 12);

          // Collision with paddle
          if (
            p.y + 6 >= canvas.height - 26 &&
            p.y - 6 <= canvas.height - 16 &&
            Math.abs(p.x - playerX) <= playerW / 2 + 6
          ) {
            if (p.isBug) {
              isOver = true;
              setGameOver(true);
            } else {
              currentScore += 10;
              setScore(currentScore);
            }
            packets.splice(i, 1);
            continue;
          }

          if (p.y > canvas.height + 20) {
            packets.splice(i, 1);
          }
        }
      }

      // Draw player paddle
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(playerX - playerW / 2, canvas.height - 26, playerW, playerH);

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [runId, onExit]);

  const handleRestart = () => {
    setScore(0);
    setGameOver(false);
    setRunId((r) => r + 1);
  };

  return (
    <div className="post-credits-overlay" role="dialog" aria-modal="true" aria-label="Post-credits experience">
      <div className="post-credits-inner">
        <div className="post-credits-header">
          <div>
            <span className="chapter-index">POST-CREDITS // HIDDEN LAB</span>
            <h2 className="post-credits-title">PACKET INTERCEPTOR</h2>
          </div>
          <button type="button" onClick={onExit} className="case-close-btn">
            EXIT [ESC]
          </button>
        </div>

        <div className="credits-roll">
          <p>DIRECTED &amp; ENGINEERED BY MITESH YADAV</p>
          <p>STACK: REACT • THREE.JS • GSAP • LENIS • GLSL</p>
        </div>

        <div className="game-hud">
          <span>SCORE: {score}</span>
          <span>CONTROLS: ← / → OR A / D</span>
          <span className="legend-blue">■ DATA (+10)</span>
          <span className="legend-red">■ BUG (FAIL)</span>
        </div>

        <div className="game-canvas-wrap">
          <canvas ref={canvasRef} width={520} height={300} className="game-canvas" />
          {gameOver && (
            <div className="game-over-overlay">
              <p>RUNTIME EXCEPTION // SCORE: {score}</p>
              <button type="button" onClick={handleRestart} className="btn-electric">
                RESTART SIMULATION
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
