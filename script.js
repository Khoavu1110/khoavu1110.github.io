// ===== Hero chart: random line charts with a dot on each point =====

const SVG_NS = "http://www.w3.org/2000/svg"; // needed to create SVG elements
const WIDTH = 600; // matches the viewBox width
const PAD = 12; // keeps the first and last dots from being cut off at the edges

function xFor(i, steps) {
  return PAD + i * ((WIDTH - 2 * PAD) / (steps - 1));
}

const timeSriesBumps = [
  0, 0.1, -0.08, 0.05, -0.12, 0.09, 0.02, -0.06, 0.11, -0.03, 0.07, -0.05, 0.08,
  -0.1, 0.04, -0.02,
];

function timeSeriesPoints(bottom, top, steps) {
  let points = [];
  let value = 0.2;
  for (let i = 0; i < steps; i++) {
    if (i > 0) {
      //   value = value + 0.06 + (Math.random() - 0.5) * 0.25;
      value = value + 0.045 + timeSriesBumps[i];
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
    value = 0.1 + 0.85 * Math.exp(-i / 3);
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

// Draw the line through the points, then put a dot on each point.
function drawLine(path, points, dotClass) {
  let d = "M" + points[0].x + "," + points[0].y;
  for (let i = 1; i < points.length; i++) {
    d = d + " L" + points[i].x + "," + points[i].y;
  }
  path.setAttribute("d", d);

  let svg = path.ownerSVGElement; // the <svg> this path is inside
  points.forEach((point) => {
    let dot = document.createElementNS(SVG_NS, "circle");
    dot.setAttribute("cx", point.x);
    dot.setAttribute("cy", point.y);
    dot.setAttribute("r", 6);
    dot.setAttribute("class", dotClass);
    svg.appendChild(dot);
  });
  console.log(dotClass, JSON.stringify(points));
}

const walks = document.querySelectorAll(".walk");

const savedCharts = [
  // Chart A
  [
    [103, 258, 189, 63, 197, 229, 185, 106, 132, 45, 241, 213],
    [85, 75, 120, 120, 133, 136, 102, 91, 146, 31, 97, 31],
    [217, 117, 231, 167, 39, 205, 280, 62, 32, 106, 105, 59],
  ],
  [
    [17, 141, 57, 133, 223, 279, 178, 67, 227, 21, 268, 74],
    [68, 25, 98, 46, 158, 148, 62, 145, 51, 175, 79, 71],
    [245, 107, 162, 139, 262, 280, 43, 142, 49, 207, 237, 263],
  ],
];

// 12 points each, like 12 months of data
// drawLine(walks[0], timeSeriesPoints(95, 15, 12), "dot-1");
// drawLine(walks[1], seasonalPoints(190, 110, 12), "dot-2");
// drawLine(walks[2], lossPoints(285, 205, 12), "dot-3");

drawLine(walks[0], timeSeriesPoints(285, 15, 16), "dot-1");
drawLine(walks[1], seasonalPoints(285, 15, 16), "dot-2");
drawLine(walks[2], lossPoints(285, 15, 16), "dot-3");
