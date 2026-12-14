"use strict";
const byId = id => document.getElementById(id);
const grid = byId("grid");
const errorBox = byId("error");
let current, role = "", filter = "all";

function validate(data) {
  const ids = new Set(), players = new Set();
  const text = value => typeof value === "string" && value.trim();
  if (!Array.isArray(data?.parties) || !data.parties.length) throw Error("Provide a nonempty parties array.");
  for (const [i, p] of data.parties.entries()) {
    if (!p || ![p.id,p.name,p.type].every(text)) throw Error("Party " + (i+1) + " needs an id, name and type.");
    const id = p.id.trim().toLowerCase();
    if (ids.has(id)) throw Error("Duplicate party ID " + p.id);
    ids.add(id);
    if (!["locked","proposed"].includes(p.status)) throw Error(p.id + " needs locked or proposed status.");
    if (!Array.isArray(p.members) || !Number.isInteger(p.capacity) || p.capacity < 1 || p.capacity > 6 || p.members.length > p.capacity)
      throw Error(p.id + " needs a capacity from 1 to 6 and no more members than slots.");
    for (const [j,m] of p.members.entries()) {
      if (!m || !(text(m.name) || m.name === null) || !text(m.class) ||
          !["tank","heal","dps"].includes(m.role) || !Array.isArray(m.weapons) || !m.weapons.every(text))
        throw Error(p.id + " slot " + (j+1) + " needs a name or null, class, role and weapons array.");
      if (m.name === null) continue;
      const key = m.name.trim().toLowerCase();
      if (players.has(key)) throw Error("Duplicate player " + m.name);
      players.add(key);
    }
  }
}

function node(tag, cls, text) {
  const el = document.createElement(tag);
  el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
}

function cardFor(p) {
  const card = node("article", "card " + p.status);
  card.dataset.status = p.status;
  const head = node("div","chead"), label = node("div",""), badge = node("div","cbadge");
  const used = p.members.filter(m => m.name).length;
  label.append(node("div","cname",p.id + " · " + p.name),node("div","ctype",p.type));
  badge.append(node("span","status " + p.status,"◆ " + p.status.toUpperCase()),
    node("span",used < p.capacity ? "cap short" : "cap",used + "/" + p.capacity));
  head.append(label,badge);
  const list = node("ul","roster");
  for (let i=0; i<p.capacity; i++) {
    const m = p.members[i];
    const row = node("li","row " + (m ? m.role + (m.name ? "" : " open") : "empty"));
    row.dataset.role = m?.role || "";
    const who = node("div","who");
    who.append(node("div","nm",m ? m.name || "OPEN" : "Empty slot"));
    if (m) who.append(node("div","cl",m.class));
    const weapons = node("div","wpns");
    for (const w of m?.weapons || []) weapons.append(node("span","wp",w));
    row.append(node("span","av",m?.name ? Array.from(m.name)[0].toUpperCase() : m ? "?" : "–"),who,weapons);
    list.append(row);
  }
  card.append(head,list);
  return card;
}

function refresh() {
  const query = byId("search").value.trim().toLowerCase();
  let count = 0;
  for (const card of grid.children) {
    card.hidden = (filter !== "all" && card.dataset.status !== filter) ||
      !card.textContent.toLowerCase().includes(query);
    if (!card.hidden) count++;
  }
  byId("count").textContent = count + " of " + grid.children.length + " parties";
  grid.querySelectorAll(".row").forEach(row => row.classList.toggle("faded", !!role && row.dataset.role !== role));
  document.querySelectorAll(".chip,.fbtn").forEach(button => {
    const active = button.dataset.role === role || button.dataset.filter === filter;
    button.classList.toggle("active",active);
    button.setAttribute("aria-pressed",String(active));
  });
}

function render(data) {
  validate(data);
  const parties = data.parties;
  const members = parties.flatMap(p => p.members).filter(m => m.name);
  const slots = parties.reduce((sum,p) => sum + p.capacity,0);
  const total = r => members.filter(m => m.role === r).length;
  const stats = [["Parties",parties.length],["Members",members.length],["Tanks",total("tank")],
    ["Healers",total("heal")],["DPS",total("dps")],["Open",slots-members.length]];
  byId("stats").replaceChildren(...stats.map(([label,n]) => {
    const stat = node("div",label === "Open" && n ? "stat warn" : "stat");
    stat.append(node("b","",n),node("span","",label));
    return stat;
  }));
  const locked = parties.filter(p => p.status === "locked").length;
  byId("summary").textContent = "Throne and Liberty · " + slots + " slots · " + locked + " locked parties · " + (parties.length-locked) + " proposed";
  const seeker = m => m.name && /^Seeker\b/i.test(m.class.trim());
  const missing = parties.filter(p => p.capacity === 6 && !p.members.some(seeker)).map(p => p.id);
  const note = byId("note");
  note.hidden = false;
  note.replaceChildren(node("b","",members.filter(seeker).length + " Seekers assigned. "),
    missing.length ? "Six-player parties without a Seeker: " + missing.join(", ") + "." : "All six-player parties have a Seeker.");
  grid.replaceChildren(...parties.map(cardFor));
  current = data;
  errorBox.hidden = true;
  byId("download").disabled = false;
  byId("search").value = "";
  filter = "all";
  role = "";
  refresh();
}

function report(error) {
  errorBox.hidden = false;
  errorBox.textContent = "Could not load roster. " + error.message;
  if (!current) byId("summary").textContent = "Choose a comp.json file with Load JSON.";
}

document.querySelectorAll(".chip").forEach(button => button.onclick = () => {
  role = role === button.dataset.role ? "" : button.dataset.role;
  refresh();
});
document.querySelectorAll(".fbtn").forEach(button => button.onclick = () => {
  filter = button.dataset.filter;
  refresh();
});
byId("search").oninput = refresh;
byId("download").disabled = true;
byId("download").onclick = () => {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([JSON.stringify(current,null,2)+"\n"],{type:"application/json"}));
  link.download = "comp.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href),1000);
};
byId("load").onclick = () => byId("file").click();
let revision = 0;
byId("file").onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  event.target.value = "";
  const token = ++revision;
  try {
    const data = JSON.parse(await file.text());
    if (token === revision) render(data);
  } catch (error) { if (token === revision) report(error); }
};

async function start() {
  const snapshot = byId("snapshot");
  if (snapshot) return render(JSON.parse(snapshot.textContent));
  const response = await fetch("data/comp.json",{cache:"no-store"});
  if (!response.ok) throw Error("data/comp.json returned " + response.status);
  const data = await response.json();
  if (!revision) render(data);
}
start().catch(error => { if (!revision) report(error); });
