function randomWalk(steps) {
  let y = 10 + Math.random() * 280;
  let path = "M0," + y;

  for (let i = 1; i <= steps; i++) {
    let x = i * (600 / steps);
    y = y + (Math.random() - 0.5) * 30;

    if (y < 10) {
      y = 10;
    }
    if (y > 290) {
      y = 290;
    }
    path = path + " L" + x + "," + y;
  }
  return path;
}

const walks = document.querySelectorAll(".walk");

walks.forEach((walk) => {
  walk.setAttribute("d", randomWalk(40));
});
