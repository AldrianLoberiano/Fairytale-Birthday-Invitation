import confetti from 'canvas-confetti';

let confettiInstance: confetti.CreateTypes | null = null;

const getConfettiInstance = (): confetti.CreateTypes => {
  if (!confettiInstance) {
    const canvas = document.createElement('canvas');
    Object.assign(canvas.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: '100',
    });
    document.body.appendChild(canvas);
    confettiInstance = confetti.create(canvas, { resize: true, useWorker: false });
  }

  return confettiInstance;
};

export const fireConfetti = (options?: confetti.Options) => getConfettiInstance()(options);
