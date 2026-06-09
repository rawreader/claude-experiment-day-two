// Hero background animation — cursor ripple on a plain Porcelain field.
// Uses p5.js instance mode so globals never collide with main.js.

const heroSketch = (p) => {
  const BG = [253, 250, 247];           // Porcelain
  const RIPPLE_COLOR = [242, 196, 206]; // My Melody Pink
  const MAX_RADIUS = 80;
  const LIFESPAN = 40;                  // frames
  const MAX_RIPPLES = 8;

  let ripples = [];
  let reducedMotion = false;
  let container;

  p.setup = () => {
    container = document.getElementById('hero-canvas');
    const c = p.createCanvas(container.offsetWidth, container.offsetHeight);
    c.parent('hero-canvas');
    c.style('pointer-events', 'none'); // let clicks pass through to content
    p.noFill();

    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      p.background(BG);
      p.noLoop(); // static field, no animation
    }
  };

  p.draw = () => {
    p.background(BG);
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      const t = (p.frameCount - r.birth) / LIFESPAN; // 0 → 1
      if (t >= 1) {
        ripples.splice(i, 1);
        continue;
      }
      const radius = t * MAX_RADIUS;
      const alpha = (1 - t) * 120;
      p.stroke(RIPPLE_COLOR[0], RIPPLE_COLOR[1], RIPPLE_COLOR[2], alpha);
      p.strokeWeight(1.5);
      p.circle(r.x, r.y, radius * 2);
    }
  };

  p.mouseMoved = () => {
    if (reducedMotion) return;
    if (p.mouseX < 0 || p.mouseY < 0 ||
        p.mouseX > p.width || p.mouseY > p.height) return;
    if (ripples.length >= MAX_RIPPLES) ripples.shift();
    ripples.push({ x: p.mouseX, y: p.mouseY, birth: p.frameCount });
  };

  p.windowResized = () => {
    p.resizeCanvas(container.offsetWidth, container.offsetHeight);
    if (reducedMotion) p.background(BG);
  };
};

new p5(heroSketch);
