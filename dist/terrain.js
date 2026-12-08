const canvas = document.querySelector("#terrain");
const context = canvas.getContext("2d");

// Illustrative contours inspired by the orchard mapping work.
function drawTerrain() {
  if (!context) return;
  const { width, height } = canvas.getBoundingClientRect();
  const scale = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);

  const centerX = width * 0.59;
  const centerY = height * 0.43;
  const spacing = Math.min(width, height) / 29;
  for (let ring = 1; ring <= 34; ring++) {
    const radius = ring * spacing;
    context.beginPath();
    for (let point = 0; point <= 180; point++) {
      const angle = point * Math.PI / 90;
      const warp = 1 + 0.19 * Math.cos(3 * angle + ring / 12)
        + 0.13 * Math.sin(2 * angle - ring / 10) + 0.05 * Math.sin(7 * angle);
      const x = centerX + radius * warp * Math.cos(angle) * 1.07;
      const y = centerY + radius * warp * Math.sin(angle) * 0.79;
      if (point === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
    context.lineWidth = ring % 4 === 0 ? 1.3 : 0.8;
    context.strokeStyle = ring % 4 === 0 ? "#d8f38b9c" : "#bfdc8466";
    context.stroke();
  }

  for (const [x, y] of [[0.59, 0.43], [0.31, 0.71], [0.78, 0.65]]) {
    context.beginPath();
    context.arc(width * x, height * y, 10, 0, Math.PI * 2);
    context.fillStyle = "#102821bc";
    context.fill();
    context.strokeStyle = "#dcf78ec0";
    context.lineWidth = 1;
    context.stroke();
    context.beginPath();
    context.arc(width * x, height * y, 3, 0, Math.PI * 2);
    context.fillStyle = "#ecffab";
    context.fill();
  }
}
new ResizeObserver(drawTerrain).observe(canvas);
