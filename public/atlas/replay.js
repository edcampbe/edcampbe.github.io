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
  ["First observation", "Revision 41 establishes the starting state. The server is running."],
  ["Retirement recorded", "Revision 43 is newer than 41. It contains a full snapshot, so Atlas can accept it before 42 arrives."],
  ["Duplicate ignored", "The collector retried revision 43. Its contents match the original, so the history stays at two snapshots."],
  ["Late report saved", "Revision 42 fills a gap in history. Its running state predates the retirement at 43, so the server stays retired."]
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
