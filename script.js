(function () {
  document.getElementById("year").textContent = new Date().getFullYear();

  var screen = document.getElementById("screen");
  var strip = document.getElementById("strip");
  var title = document.getElementById("cap-title");
  var note = document.getElementById("cap-note");
  var links = Array.prototype.slice.call(strip.querySelectorAll("a"));

  // Loads YouTube only once someone presses play.
  function play(link) {
    links.forEach(function (l) { l.removeAttribute("aria-current"); });
    link.setAttribute("aria-current", "true");
    var name = link.textContent.trim();
    title.textContent = name;
    note.textContent = link.dataset.note;
    var frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + link.dataset.id + "?autoplay=1&rel=0";
    frame.title = name;
    frame.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    screen.replaceChildren(frame);
  }

  function reveal() {
    var top = screen.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.35) screen.scrollIntoView({ block: "start" });
  }

  function plain(e) { return !(e.metaKey || e.ctrlKey || e.shiftKey); }

  strip.addEventListener("click", function (e) {
    var link = e.target.closest("a");
    if (!link || !plain(e)) return;
    e.preventDefault();
    play(link);
    reveal();
  });
  document.getElementById("play").addEventListener("click", function () { play(links[0]); });
  document.getElementById("play-reel").addEventListener("click", function (e) {
    if (!plain(e)) return;
    e.preventDefault();
    play(links[0]);
    reveal();
  });
})();
