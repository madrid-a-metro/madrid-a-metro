(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
    });
  }

  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));

    function select(index) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (panel, i) {
        panel.hidden = i !== index;
      });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        select(i);
        tab.focus();
      });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
        if (event.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = tabs.length - 1;
        if (next === null) return;
        event.preventDefault();
        select(next);
        tabs[next].focus();
      });
    });
  });

  var filter = document.querySelector("#doc-filter");
  var empty = document.querySelector("#doc-empty");
  if (filter) {
    filter.addEventListener("input", function () {
      var query = filter.value.trim().toLowerCase();
      var visible = 0;
      document.querySelectorAll(".doc-group").forEach(function (group) {
        var heading = (group.querySelector("h2") || group).textContent.toLowerCase();
        var headingHit = query && heading.indexOf(query) !== -1;
        var items = group.querySelectorAll("li");
        var any = false;
        if (!items.length) {
          any = !query || group.textContent.toLowerCase().indexOf(query) !== -1;
        } else {
          items.forEach(function (item) {
            var show = !query || headingHit || item.textContent.toLowerCase().indexOf(query) !== -1;
            item.hidden = !show;
            if (show) any = true;
          });
        }
        group.hidden = !any;
        if (any) visible += 1;
      });
      if (empty) empty.hidden = visible !== 0;
    });
  }
})();
