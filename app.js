let drop = document.querySelector(".drop");
let box = document.querySelector(".box");
let lines = document.querySelector(".lines");
let icon = document.querySelector(".icon");
let sidebar = document.querySelector(".sidebar");
let english = document.querySelector(".english");
let urdu = document.querySelector(".urdu");
let change = document.querySelector(".change");
let line1 = document.querySelector(".line1");
let line2 = document.querySelector(".line2");
let line3 = document.querySelector(".line3");
let move = document.querySelectorAll(".move");
let images = document.querySelectorAll(".images");

drop.addEventListener("click", () => {
  box.style.transform = "translateY(0) scale(1) rotate(360deg)";
  icon.style.transform = "rotate(180deg)";
});

window.addEventListener("click", (e) => {
  if (e.target.classList.contains("drop")) {
    box.style.transform = "translateY(0) scale(1) rotate(360deg)";
    icon.style.transform = "rotate(180deg)";
  } else {
    box.style.transform = "translateY(-60px) scale(0)";
    icon.style.transform = "rotate(0deg)";
  }
});

urdu.addEventListener("click", () => {
  change.innerHTML = "U r d u";
});

english.addEventListener("click", () => {
  change.innerHTML = "English";
});

lines.addEventListener("click", (e) => {
  if (sidebar.classList.contains("show-sidebar")) {
    setTimeout(() => {
      move.forEach((item, index) => {
        item.classList.remove("animate");
      }, 100);
      setTimeout(() => {
        sidebar.classList.remove("show-sidebar");
      }, 200);
    });
  } else {
    sidebar.classList.add("show-sidebar");

    move.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add("animate");
      }, (index + 3) * 110);
    });
  }
  line1.style.transform = "translateY(11px) translateX(3px) rotate(45deg)";
  line3.style.transform = "translateY(6px) translateX(3px) rotate(-46deg)";
  line1.style.width = "33px";
  line1.style.height = "1px";
  line3.style.width = "34px";
  line3.style.height = "1px";
  line2.style.display = "none";
});

move.forEach((item, index) => {
  item.addEventListener("mouseover", () => {
    let text = item.children[1].innerHTML;

    if (text == "Home") {
      images[0].style.opacity = "1";
      images[1].style.opacity = "0";
      images[2].style.opacity = "0";
      images[3].style.opacity = "0";
      images[4].style.opacity = "0";
    } else if (text == "About Us") {
      images[1].style.opacity = "1";
      images[0].style.opacity = "0";
      images[2].style.opacity = "0";
      images[3].style.opacity = "0";
      images[4].style.opacity = "0";
    } else if (text == "Products") {
      images[2].style.opacity = "1";
      images[0].style.opacity = "0";
      images[1].style.opacity = "0";
      images[3].style.opacity = "0";
      images[4].style.opacity = "0";
    } else if (text == "Investors") {
      images[3].style.opacity = "1";
      images[0].style.opacity = "0";
      images[1].style.opacity = "0";
      images[2].style.opacity = "0";
      images[4].style.opacity = "0";
    } else if (text == "Consultancy") {
      images[4].style.opacity = "1";
      images[0].style.opacity = "0";
      images[1].style.opacity = "0";
      images[2].style.opacity = "0";
      images[3].style.opacity = "0";
    } else if (text == "Careers") {
      images[0].style.opacity = "1";
      images[1].style.opacity = "0";
      images[2].style.opacity = "0";
      images[3].style.opacity = "0";
      images[4].style.opacity = "0";
    }
  });
});

//  ......EXTERNAL JS ...
particlesJS("particles-js", {
  particles: {
    number: { value: 600, density: { enable: true, value_area: 1700 } },
    color: { value: "#ffffff" },
    shape: {
      type: "circle",
      stroke: { width: 0, color: "#000000" },
      polygon: { nb_sides: 4 },
      image: { src: "img/github.svg", width: 100, height: 100 },
    },
    opacity: {
      value: 0.4730219797546591,
      random: false,
      anim: { enable: false, speed: 1, opacity_min: 0.1, sync: false },
    },
    size: {
      value: 2,
      random: true,
      anim: { enable: false, speed: 40, size_min: 0.1, sync: false },
    },
    line_linked: {
      enable: true,
      distance: 140,
      color: "#ffffff",
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 4,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false,
      attract: { enable: false, rotateX: 600, rotateY: 1200 },
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "repulse" },
      onclick: { enable: true, mode: "push" },
      resize: true,
    },
    modes: {
      grab: { distance: 400, line_linked: { opacity: 1 } },
      bubble: { distance: 400, size: 40, duration: 2, opacity: 8, speed: 3 },
      repulse: { distance: 200, duration: 0.4 },
      push: { particles_nb: 4 },
      remove: { particles_nb: 2 },
    },
  },
  retina_detect: true,
});
var count_particles, stats, update;
stats = new Stats();
stats.setMode(0);
stats.domElement.style.position = "absolute";
stats.domElement.style.left = "0px";
stats.domElement.style.top = "0px";
document.body.appendChild(stats.domElement);
count_particles = document.querySelector(".js-count-particles");
update = function () {
  stats.begin();
  stats.end();
  if (window.pJSDom[0].pJS.particles && window.pJSDom[0].pJS.particles.array) {
    count_particles.innerText = window.pJSDom[0].pJS.particles.array.length;
  }
  requestAnimationFrame(update);
};
requestAnimationFrame(update);
