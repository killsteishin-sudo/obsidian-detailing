"use strict";
const $ = (selector) => document.querySelector(selector);
const services = [
  {
    name: "Paint Protection Film",
    filter: "PPF",
    price: 1800,
    car: "Porsche 911",
    alt: "Front end in a detailing bay",
    text: "Clear film covers the full hood, front bumper, fenders and mirrors to shield high-impact areas from stone chips.",
  },
  {
    name: "Ceramic Coating",
    filter: "Ceramic",
    price: 950,
    car: "BMW M4",
    alt: "Wiping a dark panel",
    text: "After a wash and decontamination, we apply a hydrophobic layer to painted panels for easier cleaning and a deeper gloss.",
  },
  {
    name: "Paint Correction",
    filter: "Correction",
    price: 650,
    car: "Mercedes-AMG GT",
    alt: "Machine polishing a fender",
    text: "We inspect the clear coat under directional light and use a single machine polishing stage to reduce haze and fine wash marks.",
  },
  {
    name: "Interior Detailing",
    filter: "Interior",
    price: 300,
    car: "Audi Cabin",
    alt: "Brushing dashboard trim",
    text: "Soft brushes lift dust from seams and vents. We deep clean carpets and gently cleanse leather to restore its matte finish.",
  },
];
const money = (value) => "$" + Math.round(value).toLocaleString("en-US");
const carImage = (i) => "assets/car" + i + ".webp";

const motion = matchMedia("(prefers-reduced-motion: no-preference)");
function reveal(element) {
  if (!motion.matches) return;
  element.getAnimations().forEach((animation) => animation.cancel());
  element.animate(
    [
      { opacity: 0.58, transform: "translateY(4px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration: 320, easing: "cubic-bezier(.2,.7,.3,1)" },
  );
}
function navigation() {
  const menu = $("#menu");
  const toggle = (open) => {
    menu.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menu.onclick = () => toggle(menu.getAttribute("aria-expanded") === "false");
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) toggle(false);
  });
  document.addEventListener("focusin", (event) => {
    if (!event.target.closest("header")) toggle(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.matches("[aria-expanded=true]")) {
      toggle(false);
      menu.focus();
    }
  });
  let slide = 0;
  document.querySelectorAll(".controls button").forEach((button, i) => {
    button.onclick = () => {
      slide = (slide + (i ? 1 : 2)) % 3;
      const scene = $("#scene");
      scene.src = slide ? carImage(slide) : "assets/hero0.webp";
      scene.classList.toggle("alternate", slide !== 0);
      $("#caption").textContent = slide ? services[slide].car : "Porsche";
      $("#count").textContent = "0" + (slide + 1);
      $(".track").style.setProperty("--step", slide);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
        scene.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 450 });
    };
  });
}

function treatments() {
  $("#list").innerHTML = services
    .map(
      (s, i) => `
    <details name="service" ${i ? "" : "open"}>
    <summary><small>0${i + 1}</small>${s.name}</summary>
    <p>${s.text}</p><a class="link" href="#estimate">Estimate from ${money(s.price)} ↗</a></details>`,
    )
    .join("");
  document.querySelectorAll("#list details").forEach((item, i) => {
    item.ontoggle = () => {
      if (!item.open) return;
      $("#process").src = "assets/service" + i + ".webp";
      $("#process").alt = services[i].alt;
      reveal($("#process"));
    };
    item.querySelector("a").onclick = () => {
      boxes.forEach((box, j) => (box.checked = i === j));
      calculate();
    };
  });
  const slider = $(".comparison input");
  const update = () => {
    $(".comparison").style.setProperty("--cut", slider.value + "%");
    slider.setAttribute("aria-valuetext", slider.value + "% simulated haze");
  };
  slider.oninput = update;
  update();
}

const modal = $("dialog");
function preview(title, body, image) {
  $("#title").textContent = title;
  $("dialog p").textContent = body;
  $("dialog img").hidden = !image;
  if (image) {
    $("dialog img").src = image;
    $("dialog img").alt = title;
  }
  modal.showModal();
}
$("dialog button").onclick = () => modal.close();
modal.onclick = (e) => {
  const { left, right, top, bottom } = modal.getBoundingClientRect();
  if (
    e.target === modal &&
    (e.clientX < left ||
      e.clientX > right ||
      e.clientY < top ||
      e.clientY > bottom)
  )
    modal.close();
};

function gallery() {
  $("#filters").innerHTML = ["All", ...services.map((s) => s.filter)]
    .map((name, i) => `<button aria-pressed="${!i}">${name}</button>`)
    .join("");
  $("#gallery").innerHTML = services
    .map(
      (s, i) => `
    <button><span class="frame"><img loading="lazy" src="${carImage(i)}" alt=""></span>
    ${s.car}<b aria-hidden="true">↗</b><small>${s.name}</small></button>`,
    )
    .join("");
  const cards = [...document.querySelectorAll("#gallery button")];
  cards.forEach(
    (card, i) =>
      (card.onclick = () =>
        preview(
          services[i].car,
          services[i].name + " · Concept study",
          carImage(i),
        )),
  );
  const filters = [...document.querySelectorAll("#filters button")];
  filters.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        filters.forEach((f) => f.setAttribute("aria-pressed", f === btn));
        cards.forEach((card, j) => {
          card.hidden = !!i && j !== i - 1;
        });
        $("#matches").textContent = i
          ? "1 project · " + services[i - 1].car
          : cards.length + " projects";
        reveal($("#gallery"));
      }),
  );
}

const size = $("#size");
$("#choices").innerHTML = services
  .map(
    (s, i) =>
      `<label><input type="checkbox" ${i ? "" : "checked"}>${s.name}<span></span></label>`,
  )
  .join("");
const boxes = [...document.querySelectorAll("#choices input")];
function calculate() {
  let total = 0;
  const names = [];
  boxes.forEach((box, i) => {
    const price = Math.round(services[i].price * Number(size.value));
    box.nextElementSibling.textContent = money(price);
    if (box.checked) {
      total += price;
      names.push(services[i].name);
    }
  });
  if ($("output").value && $("output").value !== money(total))
    reveal($("output"));
  $("output").value = money(total);
  const plan = $("#plan");
  plan.textContent = total
    ? size.selectedOptions[0].text + " · " + money(total)
    : "Select a treatment to continue.";
  if (total) {
    const selected = document.createElement("span");
    selected.textContent = names.join(", ");
    plan.append(" ", selected);
  }
  $("form button").disabled = !total;
  $("#estimate .btn").textContent = total
    ? "Continue to booking ↓"
    : "Choose a service ↑";
  $("#estimate .btn").href = total ? "#booking" : "#choices";
}
$("#estimate").onchange = calculate;
const date = $("input[type=date]");
function setMinimum() {
  const now = new Date();
  date.min = new Date(now - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}
date.onfocus = setMinimum;
function showDate() {
  date.nextElementSibling.textContent = date.value
    ? new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
        timeZone: "UTC",
      }).format(new Date(date.value + "T00:00:00Z"))
    : "Select a date";
}
date.addEventListener("input", showDate);
showDate();
const fields = [...document.querySelectorAll("form input")];
const messages = [
  "Enter a name.",
  "Enter a valid email address.",
  "Enter a vehicle.",
  "Choose today or a future date.",
];
$("form").noValidate = true;
fields.forEach((field, i) => {
  const error = document.createElement("span");
  error.id = "error-" + i;
  error.className = "error";
  const label = field.closest("label");
  const group = document.createElement("div");
  label.before(group);
  group.append(label, error);
  error.hidden = true;
  field.setAttribute("aria-describedby", error.id);
  field.oninput = () => {
    field.removeAttribute("aria-invalid");
    error.hidden = true;
  };
});
$("form").onsubmit = (e) => {
  e.preventDefault();
  setMinimum();
  if ($("form button").disabled) return;
  let firstInvalid;
  fields.forEach((field, i) => {
    const error = $("#error-" + i);
    const valid = field.validity.valid;
    field.setAttribute("aria-invalid", String(!valid));
    error.hidden = valid;
    if (!valid) {
      error.textContent = messages[i];
      firstInvalid ??= field;
    }
  });
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }
  preview(
    "Demo preview",
    $("#plan").textContent +
      " — " +
      $("#vehicle").value +
      " on " +
      date.value +
      ". No data sent. No appointment reserved.",
  );
};
navigation();
treatments();
gallery();
calculate();
setMinimum();
