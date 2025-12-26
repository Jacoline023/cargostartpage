let particles = [];
const particleCount = 80;
let hotspots = [];
let time = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  noCursor();
  textFont('Courier New');
  textStyle(BOLD);
  
  for (let i = 0; i < particleCount; i++) {
    let angle = random(TWO_PI);
    let radius = random(50, min(width, height) * 0.45);
    let x = width / 2 + cos(angle) * radius;
    let y = height / 2 + sin(angle) * radius;
    particles.push({
      x: x,
      y: y,
      angle: angle,
      radius: radius,
      baseRadius: radius,
      speed: map(radius, 50, min(width, height) * 0.45, 0.003, 0.0008),
      size: random(2, 5),
      opacity: random(80, 200),
      orbitOffset: random(1000)
    });
  }
  
  hotspots = [
    { x: width * 0.2, y: height * 0.25, radius: 120, strength: 0, link: '/project-one', label: 'jenga' },
    { x: width * 0.8, y: height * 0.3, radius: 120, strength: 0, link: '/project-two', label: 'axis' },
    { x: width * 0.25, y: height * 0.75, radius: 120, strength: 0, link: '/project-three', label: 'untouch' },
    { x: width * 0.75, y: height * 0.7, radius: 120, strength: 0, link: '/project-four', label: 'carol' }
  ];
}

function draw() {
  background(255);
  time += 0.01;
  
  let centerX = width / 2;
  let centerY = height / 2;
  
  for (let h of hotspots) {
    let d = dist(mouseX, mouseY, h.x, h.y);
    if (d < h.radius) {
      h.strength = lerp(h.strength, 1, 0.04);
    } else {
      h.strength = lerp(h.strength, 0, 0.02);
    }
  }
  
  let activeHotspot = null;
  let maxStrength = 0;
  for (let h of hotspots) {
    if (h.strength > maxStrength && h.strength > 0.1) {
      maxStrength = h.strength;
      activeHotspot = h;
    }
  }
  
  for (let p of particles) {
    p.angle -= p.speed;
    
    let wobble = sin(time * 2 + p.orbitOffset) * 10;
    let currentRadius = p.baseRadius + wobble;
    
    let targetX = centerX + cos(p.angle) * currentRadius;
    let targetY = centerY + sin(p.angle) * currentRadius;
    
    if (activeHotspot) {
      let sphereAngle1 = p.angle * 3 + p.orbitOffset;
      let sphereAngle2 = p.orbitOffset * 2;
      let sphereRadius = 30 + sin(p.orbitOffset) * 15;
      
      let sphereX = activeHotspot.x + cos(sphereAngle1) * cos(sphereAngle2) * sphereRadius * activeHotspot.strength;
      let sphereY = activeHotspot.y + sin(sphereAngle1) * sphereRadius * activeHotspot.strength;
      
      targetX = lerp(targetX, sphereX, activeHotspot.strength * 0.9);
      targetY = lerp(targetY, sphereY, activeHotspot.strength * 0.9);
    }
    
    p.x = lerp(p.x, targetX, 0.1);
    p.y = lerp(p.y, targetY, 0.1);
    
    let hideParticle = false;
    for (let h of hotspots) {
      if (h.strength > 0.3) {
        let textW = textWidth(h.label) + 10;
        let textH = 24;
        if (p.x > h.x - textW / 2 && p.x < h.x + textW / 2 &&
            p.y > h.y - textH / 2 && p.y < h.y + textH / 2) {
          hideParticle = true;
          break;
        }
      }
    }
    
    if (!hideParticle) {
      noStroke();
      fill(0, p.opacity);
      ellipse(p.x, p.y, p.size);
    }
  }
  
  stroke(0, 20);
  strokeWeight(0.5);
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      let d = dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
      let threshold = activeHotspot ? lerp(80, 40, activeHotspot.strength) : 80;
      if (d < threshold) {
        stroke(0, map(d, 0, threshold, 30, 0));
        line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
      }
    }
  }
  
  for (let h of hotspots) {
    if (h.strength > 0.05) {
      noFill();
      stroke(0, h.strength * 30);
      strokeWeight(1);
      ellipse(h.x, h.y, h.radius * 2 * (1 - h.strength * 0.3));
      
      if (h.strength > 0.1) {
        noStroke();
        fill(0, h.strength * 255);
        textAlign(CENTER, CENTER);
        textSize(16);
        text(h.label, h.x, h.y);
      }
    }
  }
  
  fill(255);
  stroke(0);
  strokeWeight(1);
  ellipse(mouseX, mouseY, 22, 22);
}

function mousePressed() {
  for (let h of hotspots) {
    let d = dist(mouseX, mouseY, h.x, h.y);
    if (d < h.radius) {
      window.top.location.href = h.link;
      return;
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  hotspots[0].x = width * 0.2;
  hotspots[0].y = height * 0.25;
  hotspots[1].x = width * 0.8;
  hotspots[1].y = height * 0.3;
  hotspots[2].x = width * 0.25;
  hotspots[2].y = height * 0.75;
  hotspots[3].x = width * 0.75;
  hotspots[3].y = height * 0.7;
}
