window.addEventListener("load", sidenVises);
let point;
let liv;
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
  //start timer animation
  //random position og delay gode
  //random position og delay dårlige
  point = 0;
  liv = 3;
  document.querySelector("#score_board").innerHTML = point;
  document.querySelector("#life_board").innerHTML = liv;
  document.querySelector("#kniv_container").classList.add("flyv");
  document.querySelector("#pensel_container").classList.add("flyv");
  document.querySelector("#kniv_container").classList.add("pos1");
  document.querySelector("#pensel_container").classList.add("pos2");
  document.querySelector("#kniv_container").addEventListener("mousedown", clickGod);
  document.querySelector("#pensel_container").addEventListener("mousedown", clickDarlig);
  document.querySelector("#kniv_container").addEventListener("animationiteration", godReset);
  document.querySelector("#pensel_container").addEventListener("animationiteration", darligReset);
  //lyt efter om timeranimationen er færdig
}

function clickGod() {
  console.log("clickGod");
  document.querySelector("#kniv_container").classList.add("frys");
  //få et point
  //skriv point ud
  //afspil lyd ja tak
  document.querySelector("#kniv_sprite").classList.add("forsvind_gode");
  //lyt efter god_forsvind animationen er færdig
  document.querySelector("#kniv_container").addEventListener("animationend", godReset);
}

function godReset() {
  console.log("godReset");
  document.querySelector("#kniv_container").classList = "";
  document.querySelector("#kniv_sprite").classList = "";
  document.querySelector("#kniv_container").removeEventListener("mousedown", clickGod);
  document.querySelector("#kniv_container").offsetLeft;
  document.querySelector("#kniv_container").classList.add("flyv");
  document.querySelector("#kniv_container").classList.add("pos1");
  document.querySelector("#kniv_container").addEventListener("mousedown", clickGod);
  //vis element igen
  //ny random position
}

function clickDarlig() {
  console.log("clickDarlig");
  //mist et liv
  //Vis antal liv
  //Afspil umuligt lyd
  document.querySelector("#pensel_sprite").classList.add("forsvind_darlige");
  //lyt efter darlig_forsvind-animation færdig
  //check efter om der er liv tilbage
  document.querySelector("#pensel_container").classList.add("frys");
  document.querySelector("#pensel_container").addEventListener("animationend", darligReset);
}

function darligReset() {
  console.log("darligReset");
  document.querySelector("#pensel_container").classList = "";
  document.querySelector("#pensel_sprite").classList = "";
  document.querySelector("#pensel_container").removeEventListener("mousedown", clickDarlig);
  document.querySelector("#pensel_container").offsetLeft;
  document.querySelector("#pensel_container").classList.add("flyv");
  document.querySelector("#pensel_container").classList.add("pos2");
  document.querySelector("#pensel_container").addEventListener("mousedown", clickDarlig);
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
