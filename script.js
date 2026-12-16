const WIDTH = 600; // matches the viewBox width
const PAD = 12; // keep the line ends away from the edges

function xFor(i, steps) {
  return PAD + i * ((WIDTH - 2 * PAD) / (steps - 1));
}

const timeSeriesBumps = [
  0, 0.1, -0.08, 0.05, -0.12, 0.09, 0.02, -0.06, 0.11, -0.03, 0.07, -0.05, 0.08,
  -0.1, 0.04, -0.02,
];

function timeSeriesPoints(bottom, top, steps) {
  let points = [];
  let value = 0.2;
  for (let i = 0; i < steps; i++) {
    if (i > 0) {
      value = value + 0.045 + timeSeriesBumps[i];
      if (value < 0) {
        value = 0;
      }
      if (value > 1) {
        value = 1;
      }
    }
    let y = bottom - value * (bottom - top);
    points.push({ x: xFor(i, steps), y: y });
  }
  return points;
}

function seasonalPoints(bottom, top, steps) {
  let points = [];
  let value = 0;
  for (let i = 0; i < steps; i++) {
    value = 0.3 + 0.03 * i + 0.2 * Math.sin((2 * Math.PI * i) / 4);
    if (value < 0) {
      value = 0;
    }
    if (value > 1) {
      value = 1;
    }
    let y = bottom - value * (bottom - top);
    points.push({ x: xFor(i, steps), y: y });
  }
  return points;
}
function lossPoints(bottom, top, steps) {
  let points = [];
  let value = 0;
  for (let i = 0; i < steps; i++) {
    value = 0.02 + 0.93 * Math.exp(-i / 3);
    if (value < 0) {
      value = 0;
    }
    if (value > 1) {
      value = 1;
    }
    let y = bottom - value * (bottom - top);
    points.push({ x: xFor(i, steps), y: y });
  }
  return points;
}

function drawLine(path, points) {
  let d = "M" + points[0].x + "," + points[0].y;
  for (let i = 1; i < points.length - 1; i++) {
    let midX = (points[i].x + points[i + 1].x) / 2;
    let midY = (points[i].y + points[i + 1].y) / 2;
    d = d + " Q" + points[i].x + "," + points[i].y + " " + midX + "," + midY;
  }

  let last = points[points.length - 1];
  d = d + " L" + last.x + "," + last.y;
  path.setAttribute("d", d);
}

const walks = document.querySelectorAll(".walk");

drawLine(walks[0], timeSeriesPoints(285, 15, 16));
drawLine(walks[1], seasonalPoints(285, 15, 16));
drawLine(walks[2], lossPoints(285, 15, 16));
