window.addEventListener("load", sidenVises);
let point;
let liv;
function randomNummer(maksimum) {
  return Math.floor(Math.random() * maksimum);
}
const godtElement1 = document.querySelector("#god_container1");
const godtElement2 = document.querySelector("#god_container2");
const godtElement3 = document.querySelector("#god_container3");
const godtElement4 = document.querySelector("#god_container4");
const darligtElement1 = document.querySelector("#bad_container1");
const darligtElement2 = document.querySelector("#bad_container2");
const darligtElement3 = document.querySelector("#bad_container3");
const darligtElement4 = document.querySelector("#bad_container4");

function sidenVises() {
  console.log("sidenVises");
  //Skjul andre skærme
  //Vis startskærm
  //gør start_knap klikbar
  //hide andre skærme
  //hide game over
  document.querySelector("#startknap").addEventListener("click", startSpil);
  document.querySelector("#level_complete").classList.add("hide");
  document.querySelector("#game_over").classList.add("hide");
}

function startSpil() {
  console.log("startSpil");
  document.querySelector("#start").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");
  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#vogn").currentTime = 2;
  document.querySelector("#vogn").play();
  document.querySelector("#vogn").volume = 0.3;
  document.querySelector("#supermarked").currentTime = 0;
  document.querySelector("#supermarked").play();
  document.querySelector("#supermarked").volume = 0.3;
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
  godtElement1.classList.add("flyv");
  darligtElement1.classList.add("flyv");
  godtElement1.classList.add("pos" + randomNummer(4));
  darligtElement1.classList.add("pos" + randomNummer(4));
  darligtElement1.classList.add("delay" + randomNummer(3));
  godtElement1.classList.add("delay" + randomNummer(3));
  godtElement1.addEventListener("mousedown", clickGod);
  darligtElement1.addEventListener("mousedown", clickDarlig);
  godtElement1.addEventListener("animationiteration", godReset);
  darligtElement1.addEventListener("animationiteration", darligReset);
  godtElement2.classList.add("flyv");
  darligtElement2.classList.add("flyv");
  godtElement2.classList.add("pos" + randomNummer(4));
  darligtElement2.classList.add("pos" + randomNummer(4));
  darligtElement2.classList.add("delay" + randomNummer(3));
  godtElement2.classList.add("delay" + randomNummer(3));
  godtElement2.addEventListener("mousedown", clickGod);
  darligtElement2.addEventListener("mousedown", clickDarlig);
  godtElement2.addEventListener("animationiteration", godReset);
  darligtElement2.addEventListener("animationiteration", darligReset);
  godtElement3.classList.add("flyv");
  darligtElement3.classList.add("flyv");
  godtElement3.classList.add("pos" + randomNummer(4));
  darligtElement3.classList.add("pos" + randomNummer(4));
  darligtElement3.classList.add("delay" + randomNummer(3));
  godtElement3.classList.add("delay" + randomNummer(3));
  godtElement3.addEventListener("mousedown", clickGod);
  darligtElement3.addEventListener("mousedown", clickDarlig);
  godtElement3.addEventListener("animationiteration", godReset);
  darligtElement3.addEventListener("animationiteration", darligReset);
  godtElement4.classList.add("flyv");
  darligtElement4.classList.add("flyv");
  godtElement4.classList.add("pos" + randomNummer(4));
  darligtElement4.classList.add("pos" + randomNummer(4));
  darligtElement4.classList.add("delay" + randomNummer(3));
  godtElement4.classList.add("delay" + randomNummer(3));
  godtElement4.addEventListener("mousedown", clickGod);
  darligtElement4.addEventListener("mousedown", clickDarlig);
  godtElement4.addEventListener("animationiteration", godReset);
  darligtElement4.addEventListener("animationiteration", darligReset);
  document.querySelector("#minut_viser").addEventListener("animationend", stopSpillet);
}

function clickGod() {
  console.log("clickGod", this);
  this.classList.add("frys");
  point++;
  document.querySelector("#score_board").textContent = point;
  this.removeEventListener("mousedown", clickGod);
  //skriv point ud
  //afspil lyd ja tak
  document.querySelector("#jatak").currentTime = 0;
  document.querySelector("#jatak").play();
  document.querySelector("#jatak").volume = 1;
  this.firstElementChild.classList.add("forsvind_gode");
  //lyt efter god_forsvind animationen er færdig
  this.addEventListener("animationend", godReset);
}

function godReset() {
  console.log("godReset");
  this.classList = "";
  this.firstElementChild.classList = "";
  this.removeEventListener("mousedown", clickGod);
  this.offsetLeft;
  this.classList.add("flyv");
  this.classList.add("pos" + randomNummer(4));
  this.classList.add("delay" + randomNummer(3));
  this.addEventListener("mousedown", clickGod);
  //vis element igen
  //ny random position
}

function clickDarlig() {
  console.log("clickDarlig", this);
  this.removeEventListener("mousedown", clickDarlig);
  document.querySelector("#umuligt").currentTime = 0;
  document.querySelector("#umuligt").play();
  document.querySelector("#umuligt").volume = 1;
  this.firstElementChild.classList.add("forsvind_darlige");
  //check efter om der er liv tilbage
  this.classList.add("frys");
  this.addEventListener("animationend", darligReset);
  liv--;
  document.querySelector("#life_board").textContent = liv;
  if (liv <= 0) {
    stopSpillet();
  }
}

function darligReset() {
  console.log("darligReset", this);
  this.classList = "";

  this.firstElementChild.classList = "";
  this.removeEventListener("mousedown", clickDarlig);
  this.offsetLeft;
  this.classList.add("flyv");
  this.classList.add("pos" + randomNummer(4));
  this.classList.add("delay" + randomNummer(3));
  this.addEventListener("mousedown", clickDarlig);
  //Vis element igen
  //Ny random position
}

function stopSpillet() {
  console.log("stopSpillet");
  document.querySelector("#minut_viser").classList.remove("minut_animation");
  document.querySelector("#time_viser").classList.remove("time_animation");
  document.querySelector("#minut_viser").removeEventListener("animationend", stopSpillet);
  godtElement1.classList = "";
  godtElement1.firstElementChild.classList = "";
  darligtElement1.classList = "";
  darligtElement1.firstElementChild.classList = "";
  godtElement1.removeEventListener("mousedown", clickGod);
  darligtElement1.removeEventListener("mousedown", clickDarlig);
  godtElement1.removeEventListener("animationiteration", godReset);
  darligtElement1.removeEventListener("animationiteration", darligReset);
  godtElement1.removeEventListener("animationend", godReset);
  darligtElement1.removeEventListener("animationend", darligReset);
  godtElement2.classList = "";
  godtElement2.firstElementChild.classList = "";
  darligtElement2.classList = "";
  darligtElement2.firstElementChild.classList = "";
  godtElement2.removeEventListener("mousedown", clickGod);
  darligtElement2.removeEventListener("mousedown", clickDarlig);
  godtElement2.removeEventListener("animationiteration", godReset);
  darligtElement2.removeEventListener("animationiteration", darligReset);
  godtElement2.removeEventListener("animationend", godReset);
  darligtElement2.removeEventListener("animationend", darligReset);
  godtElement3.classList = "";
  godtElement3.firstElementChild.classList = "";
  darligtElement3.classList = "";
  darligtElement3.firstElementChild.classList = "";
  godtElement3.removeEventListener("mousedown", clickGod);
  darligtElement3.removeEventListener("mousedown", clickDarlig);
  godtElement3.removeEventListener("animationiteration", godReset);
  darligtElement3.removeEventListener("animationiteration", darligReset);
  godtElement3.removeEventListener("animationend", godReset);
  darligtElement3.removeEventListener("animationend", darligReset);
  godtElement4.classList = "";
  godtElement4.firstElementChild.classList = "";
  darligtElement4.classList = "";
  darligtElement4.firstElementChild.classList = "";
  godtElement4.removeEventListener("mousedown", clickGod);
  darligtElement4.removeEventListener("mousedown", clickDarlig);
  godtElement4.removeEventListener("animationiteration", godReset);
  darligtElement4.removeEventListener("animationiteration", darligReset);
  godtElement4.removeEventListener("animationend", godReset);
  darligtElement4.removeEventListener("animationend", darligReset);

  if (liv <= 0) {
    console.log("du har tabt");
    gameOver();
  } else if (point >= 10) {
    console.log("Vundet");
    levelComplete();
  } else {
    console.log("tabt");
    gameOver();
  }
}

function gameOver() {
  console.log("gameOver");
  document.querySelector("#game_over").classList.remove("hide");
  document.querySelector("#tabtpoint").textContent = point;
  document.querySelector("#vogn").pause();
  document.querySelector("#provigen").addEventListener("click", startSpil);
  //vis tabt skærm
  //gør prov_igen klikbar
  //vis hvor mange point man fik
}

function levelComplete() {
  console.log("levelComplete");
  document.querySelector("#level_complete").classList.remove("hide");
  document.querySelector("#vundetpoint").textContent = point;
  document.querySelector("#vogn").pause();
  document.querySelector("#provigen2").addEventListener("click", startSpil);
  //vis vundet skærm
  //gør prov_igen klikbar
  //vis hvor mange point du fik
}
