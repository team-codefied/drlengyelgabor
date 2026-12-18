/* ============================================================
   LINKS: paste the real addresses here, between the quotes.
   One change here updates every page of the site.
   ============================================================ */
var LINKS = {
  ebook:      "https://payhip.com/b/KnX0D",   // e-book shop (Payhip) of Hotel Trianon
  googlePlay: "",   // Google Play Books page of Hotel Trianon (after Google approval)
  facebook:   "https://www.facebook.com/gabor.lengyel.1800",   // Facebook page of the author
  instagram:  "https://www.instagram.com/lgabor70/",   // Instagram profile of the author
  formEndpoint: ""  // contact form endpoint, e.g. "https://formspree.io/f/XXXXXXX"
                    // (empty = the form opens the visitor's e-mail program instead)
};
var AUTHOR_EMAIL = "drlengyelgabor21@gmail.com";

(function () {
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var url = LINKS[a.getAttribute("data-link")];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
    else { a.href = "#"; a.addEventListener("click", function (e) { e.preventDefault(); }); }
  });
  var top = document.querySelector(".top"), b = document.querySelector(".burger");
  if (b) b.addEventListener("click", function () {
    var open = top.classList.toggle("open");
    b.setAttribute("aria-expanded", open ? "true" : "false");
  });
  var f = document.getElementById("cform");
  if (f) f.addEventListener("submit", function (e) {
    e.preventDefault();
    var m = document.getElementById("fmsg"); m.className = "fmsg";
    if (!f.checkValidity()) { m.textContent = "Kérjük, töltse ki a csillaggal jelölt mezőket, adjon meg érvényes e-mail-címet, és fogadja el az adatkezelési tájékoztatót."; m.classList.add("err"); return; }
    if (f._gotcha.value) return;
    var d = { nev: f.nev.value, email: f.email.value, targy: f.targy.value, uzenet: f.uzenet.value };
    if (LINKS.formEndpoint) {
      m.textContent = "Küldés...";
      fetch(LINKS.formEndpoint, { method: "POST", headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name: d.nev, email: d.email, _subject: d.targy || "Üzenet a drlengyelgabor.com oldalról", message: d.uzenet }) })
      .then(function (r) { if (!r.ok) throw 0; f.reset(); m.textContent = "Köszönjük! Üzenetét megkaptuk, hamarosan válaszolunk."; m.classList.add("ok"); })
      .catch(function () { m.textContent = "Az üzenetet most nem sikerült elküldeni. Kérjük, írjon közvetlenül: " + AUTHOR_EMAIL; m.classList.add("err"); });
    } else {
      var body = d.uzenet + "\n\n" + d.nev + " (" + d.email + ")";
      location.href = "mailto:" + AUTHOR_EMAIL + "?subject=" + encodeURIComponent(d.targy || "Üzenet a drlengyelgabor.com oldalról") + "&body=" + encodeURIComponent(body);
      m.textContent = "Megnyílt az e-mail programja az üzenettel. Kérjük, ott kattintson a Küldés gombra."; m.classList.add("ok");
    }
  });
  var y = document.getElementById("ev"); if (y) y.textContent = new Date().getFullYear();
})();
