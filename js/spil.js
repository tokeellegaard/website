window.addEventListener("load", sidenVises);
let point;
let liv;
function randomNummer(maksimum) {
  return Math.floor(Math.random() * maksimum);
}
const godtElement = document.querySelector("#kniv_container");
const darligtElement = document.querySelector("#pensel_container");
function sidenVises() {
  console.log("sidenVises");
  //Skjul andre skærme
  //Vis startskærm
  //gør start_knap klikbar

  startSpil();
}

function startSpil() {
  console.log("startSpil");
  //skjul andre skærme
  //start baggrundsmusik
  document.querySelector("#minut_viser").classList.add("minut_animation");
  document.querySelector("#time_viser").classList.add("time_animation");
  //random position og delay gode
  //random position og delay dårlige
  point = 0;
  console.log(point + " point som du har i linje 20");
  liv = 3;
  console.log(liv + " liv som du har i linje 24");
  document.querySelector("#score_board").innerHTML = point;
  document.querySelector("#life_board").innerHTML = liv;
  godtElement.classList.add("flyv");
  darligtElement.classList.add("flyv");
  godtElement.classList.add("pos" + randomNummer(4));
  darligtElement.classList.add("pos" + randomNummer(4));
  darligtElement.classList.add("delay" + randomNummer(3));
  godtElement.classList.add("delay" + randomNummer(3));
  godtElement.addEventListener("mousedown", clickGod);
  darligtElement.addEventListener("mousedown", clickDarlig);
  godtElement.addEventListener("animationiteration", godReset);
  darligtElement.addEventListener("animationiteration", darligReset);
  document.querySelector("#minut_viser").addEventListener("animationend", stopSpillet);
}

function clickGod() {
  console.log("clickGod");
  godtElement.classList.add("frys");
  point++;
  document.querySelector("#score_board").textContent = point;
  godtElement.removeEventListener("mousedown", clickGod);
  //skriv point ud
  //afspil lyd ja tak
  document.querySelector("#kniv_sprite").classList.add("forsvind_gode");
  //lyt efter god_forsvind animationen er færdig
  godtElement.addEventListener("animationend", godReset);
}

function godReset() {
  console.log("godReset");
  godtElement.classList = "";
  document.querySelector("#kniv_sprite").classList = "";
  godtElement.removeEventListener("mousedown", clickGod);
  godtElement.offsetLeft;
  godtElement.classList.add("flyv");
  godtElement.classList.add("pos" + randomNummer(4));
  godtElement.classList.add("delay" + randomNummer(3));
  godtElement.addEventListener("mousedown", clickGod);
  //vis element igen
  //ny random position
}

function clickDarlig() {
  console.log("clickDarlig");
  liv--;
  document.querySelector("#life_board").textContent = liv;
  darligtElement.removeEventListener("mousedown", clickDarlig);
  //Afspil umuligt lyd
  document.querySelector("#pensel_sprite").classList.add("forsvind_darlige");
  //check efter om der er liv tilbage
  darligtElement.classList.add("frys");
  darligtElement.addEventListener("animationend", darligReset);
}

function darligReset() {
  console.log("darligReset");
  darligtElement.classList = "";
  document.querySelector("#pensel_sprite").classList = "";
  darligtElement.removeEventListener("mousedown", clickDarlig);
  darligtElement.offsetLeft;
  darligtElement.classList.add("flyv");
  darligtElement.classList.add("pos" + randomNummer(4));
  darligtElement.classList.add("delay" + randomNummer(3));
  darligtElement.addEventListener("mousedown", clickDarlig);
  //Vis element igen
  //Ny random position
}

function stopSpillet() {
  console.log("stopSpillet");
  //fjern alle animationer
  //Fjern alle eventListerner-ere
  //check om jeg har mere end 10 point
  //check om jeg har liv tilbage
}

function gameOver() {
  console.log("gameOver");
  //vis tabt skærm
  //gør prov_igen klikbar
  //vis hvor mange point man fik
}

function levelComplete() {
  console.log("levelComplete");
  //vis vundet skærm
  //gør prov_igen klikbar
  //vis hvor mange point du fik
}

Math.floor(Math.random() * 3);
