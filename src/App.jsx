import { useMemo, useRef, useState } from "react";
import HERPHOTO from "./assets/her-photo.png";

const MESSAGES = [
  "You stole my heart 💘",
  "Forever together 🌹",
  "Your smile is magical ✨",
  "Falling harder for you 💖",
];

function FloatingItem({ emoji, left, duration, delay, size }) {
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: "110%",
        fontSize: `${size}rem`,
        animation: `floatUp ${duration}s linear infinite`,
        animationDelay: `${delay}s`,
        pointerEvents: "none",
      }}
    >
      {emoji}
    </div>
  );
}

export default function App() {
  const [love, setLove] = useState(0);
  const [msg, setMsg] = useState("");
  const [falling, setFalling] = useState(false);

  const audioRef = useRef(null);

  const bgHearts = useMemo(() => {
    return Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: 5 + Math.random() * 5,
      delay: Math.random() * 5,
      size: 1 + Math.random() * 1.5,
      emoji: ["❤️", "💖", "💕", "🌸", "✨"][Math.floor(Math.random() * 5)],
    }));
  }, []);

  const triggerLove = () => {
    setLove((v) => Math.min(v + 10, 100));
    setMsg(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);
    setFalling(true);

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }

    setTimeout(() => setFalling(false), 1200);
    setTimeout(() => setMsg(""), 2000);
  };

  return (
    <div
      onClick={triggerLove}
      style={{
        height: "100vh",
        overflow: "hidden",
        position: "relative",
        background:
          "radial-gradient(circle at top, #ff8fab 0%, #ff4d8d 35%, #8b004f 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        fontFamily: "Poppins, sans-serif",
        cursor: "pointer",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap');

        @keyframes floatUp {
          from { transform: translateY(0); opacity: 0; }
          20% { opacity: 1; }
          to { transform: translateY(-120vh); opacity: 0; }
        }

        @keyframes pulse {
          0%,100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        @keyframes fallDown {
          0% { transform: rotate(0deg) translateY(0px); }
          50% { transform: rotate(-8deg) translateY(20px); }
          100% { transform: rotate(0deg) translateY(0px); }
        }
      `}</style>

      {bgHearts.map((item) => (
        <FloatingItem key={item.id} {...item} />
      ))}

      <h1 style={{
        color: "white",
        fontSize: "3rem",
        animation: "pulse 2s infinite",
      }}>
        💖 Romantic Love Game 💖
      </h1>

      <div style={{
        width: "320px",
        height: "18px",
        borderRadius: "999px",
        background: "rgba(255,255,255,0.2)",
        overflow: "hidden",
        margin: "20px 0",
      }}>
        <div style={{
          width: `${love}%`,
          height: "100%",
          background: "linear-gradient(90deg,#ffe066,#ff4d6d,#ff0054)",
          transition: "0.4s",
        }} />
      </div>

      <div style={{
        animation: falling ? "fallDown 1.2s ease" : "none",
      }}>
        <img
          src={HERPHOTO}
          alt="Her"
          style={{
            width: "340px",
            borderRadius: "30px",
            border: "5px solid white",
            boxShadow: "0 0 40px rgba(255,255,255,0.6)",
          }}
        />
      </div>

      <div style={{
        color: "white",
        marginTop: "20px",
        fontWeight: "bold",
      }}>
        {msg}
      </div>

      <div style={{
        marginTop: "12px",
        padding: "12px 22px",
        borderRadius: "20px",
        background: "rgba(255,255,255,0.15)",
        color: "white",
        fontWeight: "bold",
      }}>
        Love Meter: {love}% 💘
      </div>

      <audio
        ref={audioRef}
        src="https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3"
      />
    </div>
  );
}
