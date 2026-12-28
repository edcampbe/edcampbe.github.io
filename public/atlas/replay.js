const reports = [
  {
    "revision": 41,
    "state": "running",
    "time": "09:00"
  },
  {
    "revision": 43,
    "state": "retired",
    "time": "09:12"
  },
  {
    "revision": 43,
    "state": "retired",
    "time": "09:12"
  },
  {
    "revision": 42,
    "state": "running",
    "time": "09:06"
  }
]

function replay(deliveries) {
  const history = new Map()
  let current
  let decision
  for (const report of deliveries) {
    const prior = history.get(report.revision)
    if (prior) {
      decision = prior.state === report.state && prior.time === report.time
        ? "duplicate" : "conflict"
      continue
    }
    history.set(report.revision, report)
    if (!current || report.revision > current.revision) {
      decision = "applied"
      current = report
    } else {
      decision = "historical"
    }
  }
  return {current, decision, count: history.size}
}

const get = id => document.getElementById(id)
let index = 0
const notes = [
  ["First report", "At 9:00 the old server is still running. Atlas adds it to the inventory."],
  ["Retirement recorded", "Report 43 says the team retired the server at 9:12. It gives the full status, so Atlas can update the inventory without waiting for report 42."],
  ["Duplicate ignored", "The same retirement report arrived twice. Atlas already saved it, so the server’s history still has just two entries."],
  ["Late report saved", "Report 42 tells us the server was running at 9:06. Atlas saves that detail in the history. Report 43 is newer, so the next shift sees the server as retired."]
]
const rows = reports.map((report, i) => {
  const row = document.createElement("button")
  row.className = "cols report"
  for (const value of ["0" + (i+1), report.time, report.revision, report.state]) {
    const cell = document.createElement("span")
    cell.textContent = value
    row.append(cell)
  }
  row.setAttribute("aria-label", `Delivery ${i+1}, observed ${report.time}, revision ${report.revision}, ${report.state}`)
  row.onclick = () => show(i)
  get("events").append(row)
  return row
})
function show(i) {
  index = i
  const {current, count, decision} = replay(reports.slice(0, i+1))
  rows.forEach((row,j) => row.setAttribute("aria-pressed", String(j===i)))
  get("state").textContent = current.state
  get("rev").textContent = "Rev. " + current.revision
  get("counts").textContent = "edge-07  /  " + count + (count===1 ? " snapshot" : " snapshots")
  get("decision").textContent = notes[i][0]
  get("decision").dataset.outcome = decision
  get("why").textContent = notes[i][1]
  get("progress").textContent = `Step ${i+1} of ${reports.length}`
  get("prev").disabled = i===0
  get("next").textContent = i===reports.length-1 ? "Replay ↺" : "Next report →"
}
get("prev").onclick = () => show(Math.max(0,index-1))
get("next").onclick = () => show((index+1)%reports.length)
show(0)
