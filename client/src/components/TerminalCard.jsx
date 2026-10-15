import React, { useState, useEffect } from 'react';

const terminalData = [
  { command: 'who am i', output: 'Tsegaye Mekonnen - Fullstack Developer & CS Senior Student' },
  { command: 'cat skills.json', output: '["React.js", "Node.js", "Express", "Tailwind CSS", "MySQL", "PHP"]' },
  { command: 'echo $CURRENT_GOAL', output: '🚀 Ready for 2027 Internship & Building Scalable Web Apps!' },
];

export default function TerminalCard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (currentStep >= terminalData.length) return;

    const fullText = terminalData[currentStep].command;
    let charIndex = 0;

    setIsTyping(true);
    setDisplayedText('');

    const typingInterval = setInterval(() => {
      if (charIndex < fullText.length) {
        setDisplayedText((prev) => prev + fullText.charAt(charIndex));
        charIndex++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 80);

    return () => clearInterval(typingInterval);
  }, [currentStep]);

  const handleNext = () => {
    if (!isTyping && currentStep < terminalData.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setCurrentStep(0); // Restart loop
    }
  };

  return (
    <div className="card-3d w-full max-w-xl mx-auto overflow-hidden font-mono text-sm shadow-2xl">
      {/* Terminal Header Bar */}
      <div className="flex items-center justify-between border-b border-border bg-surface-2 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500 inline-block"></span>
          <span className="h-3 w-3 rounded-full bg-yellow-500 inline-block"></span>
          <span className="h-3 w-3 rounded-full bg-green-500 inline-block"></span>
          <span className="text-xs text-muted ml-2">tsegaye@portfolio:~</span>
        </div>
        <button 
          onClick={handleNext}
          className="text-xs text-accent hover:underline cursor-pointer"
        >
          {currentStep < terminalData.length - 1 ? 'Next ➔' : 'Restart ↻'}
        </button>
      </div>

      {/* Terminal Body */}
      <div className="p-5 space-y-4 bg-surface text-text min-h-[220px] flex flex-col justify-between">
        <div className="space-y-3">
          {/* Render past commands */}
          {terminalData.slice(0, currentStep).map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center gap-2 text-muted">
                <span className="text-accent">➜</span>
                <span className="text-accent-2">~</span>
                <span className="text-text">{item.command}</span>
              </div>
              <div className="pl-5 text-muted/90 whitespace-pre-wrap">{item.output}</div>
            </div>
          ))}

          {/* Current typing command */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-muted">
              <span className="text-accent">➜</span>
              <span className="text-accent-2">~</span>
              <span className="text-text">
                {displayedText}
                {isTyping && <span className="animate-pulse bg-accent inline-block w-2 h-4 ml-1 align-middle"></span>}
              </span>
            </div>
            {!isTyping && (
              <div className="pl-5 text-accent-2 animate-fadeIn font-semibold">
                {terminalData[currentStep].output}
              </div>
            )}
          </div>
        </div>

        <div className="text-[11px] text-muted/60 border-t border-border/50 pt-2 flex justify-between">
          <span>Interactive Shell v2.4</span>
          <span>Press Next to explore</span>
        </div>
      </div>
    </div>
  );
}