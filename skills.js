/* Technical skills "universe": skills orbit a central badge, grouped by category. */
(function () {
  var root = document.getElementById("universe");
  if (!root) {
    return;
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SVG_NS = "http://www.w3.org/2000/svg";

  /* Brand marks (Simple Icons paths, 24x24) */
  var BRAND = {"dotnet":"M24 8.77h-2.468v7.565h-1.425V8.77h-2.462V7.53H24zm-6.852 7.565h-4.821V7.53h4.63v1.24h-3.205v2.494h2.953v1.234h-2.953v2.604h3.396zm-6.708 0H8.882L4.78 9.863a2.896 2.896 0 0 1-.258-.51h-.036c.032.189.048.592.048 1.21v5.772H3.157V7.53h1.659l3.965 6.32c.167.261.275.442.323.54h.024c-.04-.233-.06-.629-.06-1.185V7.529h1.372zm-8.703-.693a.868.829 0 0 1-.869.829.868.829 0 0 1-.868-.83.868.829 0 0 1 .868-.828.868.829 0 0 1 .869.829Z","sass":"M12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0zM9.615 15.998c.175.645.156 1.248-.024 1.792l-.065.18c-.024.061-.052.12-.078.176-.14.29-.326.56-.555.81-.698.759-1.672 1.047-2.09.805-.45-.262-.226-1.335.584-2.19.871-.918 2.12-1.509 2.12-1.509v-.003l.108-.061zm9.911-10.861c-.542-2.133-4.077-2.834-7.422-1.645-1.989.707-4.144 1.818-5.693 3.267C4.568 8.48 4.275 9.98 4.396 10.607c.427 2.211 3.457 3.657 4.703 4.73v.006c-.367.18-3.056 1.529-3.686 2.925-.675 1.47.105 2.521.615 2.655 1.575.436 3.195-.36 4.065-1.649.84-1.261.766-2.881.404-3.676.496-.135 1.08-.195 1.83-.104 2.101.24 2.521 1.56 2.43 2.1-.09.539-.523.854-.674.944-.15.091-.195.12-.181.181.015.09.091.09.21.075.165-.03 1.096-.45 1.141-1.471.045-1.29-1.186-2.729-3.375-2.7-.9.016-1.471.091-1.875.256-.03-.045-.061-.075-.105-.105-1.35-1.455-3.855-2.475-3.75-4.41.03-.705.285-2.564 4.8-4.814 3.705-1.846 6.661-1.335 7.171-.21.733 1.604-1.576 4.59-5.431 5.024-1.47.165-2.235-.404-2.431-.615-.209-.225-.239-.24-.314-.194-.12.06-.045.255 0 .375.12.3.585.825 1.396 1.095.704.225 2.43.359 4.5-.45 2.324-.899 4.139-3.405 3.614-5.505l.073.067z","javascript":"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z","html5":"M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z","css":"M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63","git":"M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z"};
  var BRAND_COLOR = {
    dotnet: "#9a82ff",
    sass: "#cc6699",
    javascript: "#f7df1e",
    html5: "#e34f26",
    css: "#3aa0f0",
    git: "#f05133"
  };

  /* Line icons for skills without a brand mark (24x24, stroke) */
  var LINE = {
    data: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    device: '<rect x="3" y="5" width="13" height="10" rx="1.5"/><rect x="15" y="8" width="6" height="11" rx="1.5"/><path d="M7 19h5"/>',
    api: '<path d="M8 8 4 12l4 4M16 8l4 4-4 4M13.5 6l-3 12"/>',
    plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8ZM12 17v4"/>',
    loop: '<path d="M20 12a8 8 0 0 0-14-5.3L4 9M4 4v5h5M4 12a8 8 0 0 0 14 5.3L20 15M20 20v-5h-5"/>',
    rocket: '<path d="M5 19c0-3 1-5 3-7l4-4c3-3 6-4 8-4 0 2-1 5-4 8l-4 4c-2 2-4 3-7 3Z"/><circle cx="15" cy="9" r="1.5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
    cloud: '<path d="M7 18a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.6-1.2A4.6 4.6 0 0 1 17 18H7Z"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 7.6 8 9 4.6-1.4 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>',
    move: '<path d="M4 8h13M13 4l4 4-4 4M20 16H7M11 12l-4 4 4 4"/>',
    board: '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="10" rx="1"/><rect x="17" y="4" width="4" height="13" rx="1"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
    doc: '<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    bot: '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M9 17h6"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h3l2.4 11h10l2-8H7"/>'
  };

  /* Orbits from inner to outer; every skill comes from the resume */
  var ORBITS = [
    {
      id: "lang", name: "Languages", color: "#1f9bef",
      items: [
        { n: "C#", txt: "C#" },
        { n: "VB.NET", txt: "VB" },
        { n: "JavaScript", brand: "javascript" },
        { n: "SQL", txt: "SQL" }
      ]
    },
    {
      id: "dotnet", name: "Microsoft .NET", color: "#8b5cf6",
      items: [
        { n: ".NET Framework", brand: "dotnet" },
        { n: ".NET Core", brand: "dotnet" },
        { n: ".NET 10", txt: "10" },
        { n: "ASP.NET MVC", txt: "MVC" },
        { n: "ASP.NET Core MVC", txt: "ASP" },
        { n: "Blazor Server", ico: "layers" },
        { n: "Blazor Hybrid", ico: "device" },
        { n: ".NET MAUI", txt: "MAUI" }
      ]
    },
    {
      id: "frontend", name: "Frontend", color: "#ec4899",
      items: [
        { n: "Next.js", txt: "Next" },
        { n: "HTML5", brand: "html5" },
        { n: "CSS3", brand: "css" },
        { n: "Multi-platform applications", ico: "device" }
      ]
    },
    {
      id: "azure", name: "Azure & Data", color: "#22d3ee",
      items: [
        { n: "Azure Functions", ico: "bolt" },
        { n: "Azure SQL", ico: "data" },
        { n: "Azure Infrastructure", ico: "cloud" },
        { n: "Azure Active Directory B2C", ico: "shield" },
        { n: "Azure DevOps", ico: "loop" },
        { n: "Microsoft SQL Server", ico: "data" },
        { n: "Relational database design", ico: "table" },
        { n: "Database migration", ico: "move" },
        { n: "Cloud-native solutions", ico: "cloud" }
      ]
    },
    {
      id: "arch", name: "Architecture, DevOps & AI", color: "#34d399",
      items: [
        { n: "REST API development", ico: "api" },
        { n: "API-driven architecture", ico: "plug" },
        { n: "Legacy system migration", ico: "move" },
        { n: "Modular architecture", ico: "layers" },
        { n: "eCommerce platform modernization", ico: "cart" },
        { n: "CI/CD pipelines", ico: "loop" },
        { n: "Git", brand: "git" },
        { n: "Jira", ico: "board" },
        { n: "Agile methodologies", ico: "rocket" },
        { n: "Application security", ico: "shield" },
        { n: "Firebase phone authentication", ico: "phone" },
        { n: "Azure AI Foundry", ico: "spark" },
        { n: "Azure AI Document Intelligence", ico: "doc" },
        { n: "Agentic AI", ico: "bot" }
      ]
    }
  ];

  var space = root.querySelector(".uni-space");
  var orbitsSvg = root.querySelector(".uni-orbits");
  var planetsEl = root.querySelector(".uni-planets");
  var filtersEl = root.querySelector(".uni-filters");
  var readout = root.querySelector(".uni-readout");
  var total = 0;

  function iconMarkup(item) {
    if (item.brand) {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="' + BRAND_COLOR[item.brand] + '" d="' + BRAND[item.brand] + '"/></svg>';
    }
    if (item.ico) {
      return '<svg class="line" viewBox="0 0 24 24" aria-hidden="true">' + LINE[item.ico] + "</svg>";
    }
    return '<span class="uni-txt" aria-hidden="true">' + item.txt + "</span>";
  }

  /* Build planets */
  var planets = [];
  ORBITS.forEach(function (orbit, oi) {
    var count = orbit.items.length;
    total += count;
    orbit.items.forEach(function (item, i) {
      var el = document.createElement("button");
      el.type = "button";
      el.className = "uni-planet";
      el.style.setProperty("--c", orbit.color);
      el.setAttribute("data-orbit", orbit.id);
      el.setAttribute("aria-label", item.n + ", " + orbit.name);
      el.innerHTML = '<span class="uni-ico">' + iconMarkup(item) + '</span><span class="uni-tip">' + item.n + "<small>" + orbit.name + "</small></span>";
      planetsEl.appendChild(el);
      planets.push({
        el: el,
        orbit: oi,
        angle: (i / count) * Math.PI * 2 + oi * 0.6,
        name: item.n,
        group: orbit.name
      });
    });
  });

  /* Orbit geometry depends on the rendered size */
  var geo = { w: 0, h: 0, rings: [] };
  var RADII = [0.24, 0.42, 0.6, 0.78, 0.94];
  var SPEED = [0.075, -0.06, 0.05, -0.04, 0.032];

  function layout() {
    var rect = space.getBoundingClientRect();
    geo.w = rect.width;
    geo.h = rect.height;
    var pad = geo.w < 640 ? 30 : 44;
    var halfW = geo.w / 2 - pad;
    var halfH = geo.h / 2 - pad;
    var radii = geo.w < 720 ? [0.36, 0.52, 0.68, 0.83, 0.96] : RADII;
    geo.rings = radii.map(function (r) {
      return { rx: r * halfW, ry: r * halfH };
    });

    while (orbitsSvg.firstChild) {
      orbitsSvg.removeChild(orbitsSvg.firstChild);
    }
    orbitsSvg.setAttribute("viewBox", "0 0 " + geo.w + " " + geo.h);
    geo.rings.forEach(function (ring, i) {
      var e = document.createElementNS(SVG_NS, "ellipse");
      e.setAttribute("cx", geo.w / 2);
      e.setAttribute("cy", geo.h / 2);
      e.setAttribute("rx", ring.rx);
      e.setAttribute("ry", ring.ry);
      e.setAttribute("class", "uni-ring");
      e.setAttribute("data-orbit", ORBITS[i].id);
      e.style.setProperty("--c", ORBITS[i].color);
      orbitsSvg.appendChild(e);
    });
    draw();
  }

  function draw() {
    planets.forEach(function (p) {
      var ring = geo.rings[p.orbit];
      if (!ring) {
        return;
      }
      var x = Math.cos(p.angle) * ring.rx;
      var y = Math.sin(p.angle) * ring.ry;
      p.el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
    });
  }

  /* Stars */
  var starCount = 46;
  for (var s = 0; s < starCount; s++) {
    var star = document.createElement("i");
    star.className = "uni-star";
    star.style.left = (Math.random() * 100).toFixed(1) + "%";
    star.style.top = (Math.random() * 100).toFixed(1) + "%";
    star.style.setProperty("--d", (Math.random() * 5).toFixed(2) + "s");
    star.style.setProperty("--s", (1 + Math.random() * 1.6).toFixed(1) + "px");
    space.appendChild(star);
  }

  /* Filters */
  function addFilter(id, label, count) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "uni-filter";
    b.setAttribute("data-filter", id);
    b.setAttribute("aria-pressed", id === "all" ? "true" : "false");
    var orbit = ORBITS.filter(function (o) { return o.id === id; })[0];
    b.style.setProperty("--c", orbit ? orbit.color : "#ffffff");
    b.innerHTML = "<i></i>" + label + "<small>" + count + "</small>";
    filtersEl.appendChild(b);
  }
  addFilter("all", "All orbits", total);
  ORBITS.forEach(function (o) {
    addFilter(o.id, o.name, o.items.length);
  });

  var current = "all";
  function setFilter(id) {
    current = id;
    root.setAttribute("data-filter", id);
    Array.prototype.forEach.call(filtersEl.children, function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-filter") === id ? "true" : "false");
    });
    planets.forEach(function (p) {
      var on = id === "all" || ORBITS[p.orbit].id === id;
      p.el.classList.toggle("is-dim", !on);
      p.el.tabIndex = on ? 0 : -1;
    });
    Array.prototype.forEach.call(orbitsSvg.children, function (e) {
      var on = id === "all" || e.getAttribute("data-orbit") === id;
      e.classList.toggle("is-dim", !on);
      e.classList.toggle("is-on", id !== "all" && on);
    });
    readout.textContent = id === "all"
      ? "Hover or focus a planet to see the skill."
      : ORBITS.filter(function (o) { return o.id === id; })[0].name + ": " + ORBITS.filter(function (o) { return o.id === id; })[0].items.map(function (i) { return i.n; }).join(", ");
  }
  filtersEl.addEventListener("click", function (e) {
    var b = e.target.closest(".uni-filter");
    if (b) {
      setFilter(b.getAttribute("data-filter"));
    }
  });

  /* Hover / focus: pause and report the skill */
  var paused = false;
  planets.forEach(function (p) {
    function enter() {
      paused = true;
      p.el.classList.add("is-hot");
      readout.textContent = p.name + " · " + p.group;
    }
    function leave() {
      paused = false;
      p.el.classList.remove("is-hot");
      setFilter(current);
    }
    p.el.addEventListener("pointerenter", enter);
    p.el.addEventListener("pointerleave", leave);
    p.el.addEventListener("focus", enter);
    p.el.addEventListener("blur", leave);
  });

  /* Animation loop, only while the section is on screen */
  var running = false;
  var last = 0;
  function frame(ts) {
    if (!running) {
      return;
    }
    var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0;
    last = ts;
    if (!paused) {
      planets.forEach(function (p) {
        p.angle += SPEED[p.orbit] * dt;
      });
      draw();
    }
    window.requestAnimationFrame(frame);
  }

  function start() {
    if (running || reduceMotion) {
      return;
    }
    running = true;
    last = 0;
    window.requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          start();
        } else {
          stop();
        }
      });
    }, { threshold: 0.05 }).observe(root);
  } else {
    start();
  }

  if ("ResizeObserver" in window) {
    new ResizeObserver(layout).observe(space);
  } else {
    window.addEventListener("resize", layout);
  }

  var count = root.querySelector("[data-skill-count]");
  if (count) {
    count.textContent = String(total);
  }

  layout();
  setFilter("all");
})();
