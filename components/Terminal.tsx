"use client";

import { useEffect, useState } from "react";

const roles = ["développeur.web()", "curieux(true)", "disponible = oui"];

export default function Terminal() {
  const [text, setText] = useState("");

  useEffect(() => {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        setText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          deleting = true;
          timer = setTimeout(tick, 1400);
          return;
        }
      } else {
        charIndex--;
        setText(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      timer = setTimeout(tick, deleting ? 40 : 80);
    };

    timer = setTimeout(tick, 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal-bar">
        <span className="tdot red"></span>
        <span className="tdot yellow"></span>
        <span className="tdot green"></span>
        <span className="terminal-title">whoami.sh</span>
      </div>
      <div className="terminal-body">
        <p>
          <span className="prompt">$</span> whoami
        </p>
        <p className="typed">{text}</p>
        <p>
          <span className="prompt">$</span> <span className="cursor">▌</span>
        </p>
      </div>
    </div>
  );
}
