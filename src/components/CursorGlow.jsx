import { useEffect, useState } from "react";

function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-50"
      style={{
        transform: `translate(${position.x - 150}px, ${position.y - 150}px)`,
        transition: "transform 0.08s linear",
      }}
    >
      <div
        className="w-[250px] h-[250px] rounded-full 
                   bg-[#d5a26f]/20 blur-3xl"
      />
    </div>
  );
}

export default CursorGlow;