const SVG_NS = "http://www.w3.org/2000/svg"; // needed to create SVG elements
const WIDTH = 600; // matches the viewBox width
const PAD = 12; // keeps the first and last dots from being cut off at the edges

function xFor(i, steps) {
  return PAD + i * ((WIDTH - 2 * PAD) / (steps - 1));
}

const timeSeriesPoints = [
  0, 0.1, -0.08, 0.05, -0.12, 0.09, 0.02, -0.06, 0.11, -0.03, 0.07, -0.05, 0.08,
  -0.1, 0.04, -0.02,
];

function timeSeriesPoints(bottom, top, steps) {
  let points = [];
  let value = 0.2;
  for (let i = 0; i < steps; i++) {
    if (i > 0) {
      value = value + 0.045 + timeSeriesPoints[i];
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
}

const walks = document.querySelectorAll(".walk");

drawLine(walks[0], timeSeriesPoints(285, 15, 16), "dot-1");
drawLine(walks[1], seasonalPoints(285, 15, 16), "dot-2");
drawLine(walks[2], lossPoints(285, 15, 16), "dot-3");
