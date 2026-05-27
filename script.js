(function () {
  const data = window.ETH_DATA;

  // Timeline
  const tl = document.getElementById("timeline-list");
  if (tl && data) {
    tl.innerHTML = data.milestones.map(m => `
      <li>
        <span class="when">${m.when}</span>
        <span class="what">${m.what}</span>
        <p class="why">${m.why}</p>
      </li>
    `).join("");
  }

  // Ecosystem
  const eco = document.getElementById("ecosystem-grid");
  if (eco && data) {
    eco.innerHTML = data.ecosystem.map(e => `
      <article class="card">
        <span class="pill">${e.tag}</span>
        <h3>${e.name}</h3>
        <p>${e.desc}</p>
      </article>
    `).join("");
  }

  // Learn list
  const learn = document.getElementById("learn-list");
  if (learn && data) {
    learn.innerHTML = data.learn.map(l => `
      <li><a href="${l.url}" target="_blank" rel="noopener">
        ${l.title}<span class="desc">— ${l.desc}</span>
      </a></li>
    `).join("");
  }

  // Live ETH price
  const priceEl = document.getElementById("price");
  const changeEl = document.getElementById("change");

  function fmtUsd(n) {
    return "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
  }

  async function loadPrice() {
    try {
      const url = "https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd&include_24hr_change=true";
      const r = await fetch(url);
      if (!r.ok) throw new Error("bad response");
      const j = await r.json();
      const p = j.ethereum.usd;
      const c = j.ethereum.usd_24h_change;
      if (priceEl) priceEl.textContent = fmtUsd(p);
      if (changeEl) {
        const sign = c >= 0 ? "+" : "";
        changeEl.textContent = `${sign}${c.toFixed(2)}% • 24h`;
        changeEl.classList.toggle("up", c >= 0);
        changeEl.classList.toggle("down", c < 0);
      }
    } catch (e) {
      if (priceEl) priceEl.textContent = "—";
      if (changeEl) changeEl.textContent = "price unavailable";
    }
  }

  loadPrice();
  setInterval(loadPrice, 60_000);

  // Smooth scroll for nav
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (ev) => {
      const id = a.getAttribute("href").slice(1);
      const el = document.getElementById(id);
      if (el) { ev.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
    });
  });
})();
