// Builds the résumé PDF from src/data/profile.ts, so the PDF always matches the website.
// Plain layout on purpose: black text, no tags or icons, verb-first bullets.
//
//   npm run resume            -> public/resume.pdf  (public: no phone number; served by the website)
//   npm run resume:private    -> private/Jed-Padro-Resume.pdf  (adds phone, location and the objective from resume.private.json)
//
// Options: --private (phone, location and objective from resume.private.json), --letter (US Letter instead of the default A4), --out <file>.
// The internship is covered by a non-disclosure agreement: keep its bullets general.
// Needs Chrome or Edge; set CHROME_PATH if it is not found.
import { writeFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const args = process.argv.slice(2)
const isPrivate = args.includes('--private')
const out = resolve(args.includes('--out') ? args[args.indexOf('--out') + 1] : (isPrivate ? 'private/Jed-Padro-Resume.pdf' : 'public/resume.pdf'))

const { profile, certificates, education, seniorHigh, scholarship } = await import('../src/data/profile.ts')
const isA4 = !args.includes('--letter')
// A4 is 0.23 in narrower than Letter: its side margins shrink to match, so lines wrap the same on both.
const paper = isA4 ? { name: 'A4', width: '210mm', height: '297mm', side: '0.5in' } : { name: 'Letter', width: '8.5in', height: '11in', side: '0.6in' }
const priv = isPrivate && existsSync('resume.private.json') ? JSON.parse(readFileSync('resume.private.json', 'utf8')) : {}
const { phone, objective } = priv

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const bare = url => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

const sep = '<span class="sep">|</span>'
const links = [
  `<a href="${profile.github}">${esc(bare(profile.github))}</a>`,
  `<a href="${profile.linkedin}">${esc(bare(profile.linkedin))}</a>`,
  `<a href="https://jeedp.github.io/portfolio/">jeedp.github.io/portfolio</a>`,
]
const email = `<a href="mailto:${profile.email}">${esc(profile.email)}</a>`
// Private copies add location and phone, so the contacts take two lines: how to reach me, then where to look.
const contact = phone
  ? `<p class="contact">${[esc(profile.location), esc(phone), email].join(sep)}</p><p class="contact contact-2">${links.join(sep)}</p>`
  : `<p class="contact">${[email, ...links].join(sep)}</p>`

// title, place, dates, bullets
const job = (title, org, dates, items) => `
  <div class="entry">
    <div class="row"><p><b>${title}</b></p>${dates ? `<p class="date">${dates}</p>` : ''}</div>
    <p class="org">${org}</p>
    ${items ? `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
  </div>`

const certs = certificates.filter(c => !c.placeholder)
// One line on the résumé: the courses closest to software and embedded work (the site lists them all).
const resumeCourses = ['Data Structure and Algorithms', 'Object Oriented Programming', 'Software Design', 'Operating Systems', 'Computer Network and Security']
  .filter(c => education.coursework.includes(c))

// Only the Cisco courses closest to engineering work go on the résumé; the site lists all of them.
const resumeCisco = ['Introduction to Cybersecurity', 'Hardware and Upgrade Support']

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(profile.name)} Résumé</title>
<style>
  ${[400, 600, 700].map(w => `@font-face { font-family: Inter; font-weight: ${w}; font-display: block; src: url(https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.18/files/inter-latin-${w}-normal.woff2) format("woff2"); }`).join(' ')}
  @page { size: ${paper.name}; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { width: ${paper.width}; height: ${paper.height}; padding: 0.42in ${paper.side}; font: 400 9.4pt/1.38 Inter, Arial, sans-serif; color: #111; }
  a { color: inherit; text-decoration: none; }
  h1 { font-size: 21pt; font-weight: 700; letter-spacing: -0.01em; text-align: center; }
  .contact { margin-top: 4px; text-align: center; font-size: 8.4pt; white-space: nowrap; color: #333; }
  .contact-2 { margin-top: 1px; }
  .sep { margin: 0 4px; color: #999; }
  .objective { margin-top: 6px; text-align: center; font-style: italic; }
  h2 { margin-top: 9px; padding-bottom: 2px; border-bottom: 1px solid #111; font-size: 10pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; }
  .entry { margin-top: 5px; }
  .row { display: flex; justify-content: space-between; gap: 16px; }
  .date { flex-shrink: 0; }
  .org { font-style: italic; color: #222; }
  ul { margin-top: 2px; padding-left: 15px; }
  li { margin-top: 0; }
  .plain { margin-top: 4px; }
  .skills { margin-top: 5px; display: grid; grid-template-columns: 1.2in 1fr; row-gap: 1px; }
  .skills dt { font-weight: 700; }
  .certs-from { margin-top: 3px; }
  .certs-top { margin-top: 5px; }
  .certs { margin-top: 3px; display: grid; grid-template-columns: 1fr 1fr; column-gap: 36px; row-gap: 1px; }
</style></head><body>
  <h1>${esc(profile.name)}</h1>
  ${contact}
  ${objective ? `<p class="objective">${esc(objective)}</p>` : ''}

  <h2>Education</h2>
  ${job(esc(education.degree), `${esc(education.school)}, ${esc(education.location)}`, `Aug 2023 – May 2027 (expected)`, [
    `${esc(scholarship.name)} (${esc(scholarship.law)}), 2023 – present`,
    `Coursework: ${esc(resumeCourses.join(', '))}`,
  ])}
  ${job(`${esc(seniorHigh.level)}`, `${esc(seniorHigh.school)}, ${esc(seniorHigh.location)} · Graduated with honors`, '2021 – 2023')}

  <h2>Experience</h2>
  ${job('Web Developer Intern, Project LODI', 'DOST Central Office, Planning and Evaluation Service, Information Technology Division · Remote', 'Jul – Sep 2026', [
    'Fixed and documented bugs in an internal web application as part of a remote development team.',
    'Traced each issue through the front end, back end and database before fixing it.',
    'Worked in Git branches and submitted each fix as a <b>pull request</b>, reviewed before merging.',
  ])}

  <h2>Projects</h2>
  ${job('SLSU Campus Wayfinding System', 'Undergraduate thesis · JavaScript, Node.js, Express, SQLite, Raspberry Pi', '2026', [
    'Built an <b>offline touchscreen kiosk</b> with one teammate that guides visitors around campus.',
    'Cut floor-plan files from 14 MB to under 3 MB each to keep the map smooth on a <b>Raspberry Pi 4</b>.',
    'Built a QR code hand-off that continues the route on a visitor’s phone with live GPS.',
  ])}
  ${job('Flood-Aware Jeepney Rerouting', 'Data science challenge, Team Bangan · Python, scikit-learn, pandas, NetworkX', '2024', [
    'Built the <b>Random Forest</b> flood prediction model on UMAP features, validated with <b>10-fold cross-validation</b>.',
    'Optimized and parallelized the Monte Carlo simulation and graph search used to reroute jeepneys.',
  ])}
  ${job('Smart Parking Gate System', 'Team project, hardware built by teammates · C++, ESP32, FreeRTOS, Firebase, JavaScript', '2026', [
    'Wrote the <b>ESP32 firmware</b> for RFID entry, the two servo gates and the free-space count.',
    'Ran gate control and Firebase sync as separate <b>FreeRTOS</b> tasks on the two cores.',
    'Built the web dashboard with Bluetooth LE gate control, and unit-tested the gate and RFID logic.',
  ])}
  ${job('TrainSMART', 'Solo project · C#, Windows Forms, SQL Server', '2025', [
    'Built a Windows workout app with a <b>122-exercise</b> library, set logging and body measurement tracking.',
    'Designed a nine-table <b>SQL Server</b> database and added user accounts with hashed passwords.',
  ])}

  <h2>Skills</h2>
  <dl class="skills">
    <dt>Languages</dt><dd>C, C++, C#, Java, Python, JavaScript, PHP, SQL</dd>
    <dt>Web &amp; backend</dt><dd>HTML, CSS, Laravel, Node.js, Express</dd>
    <dt>Databases</dt><dd>MySQL, SQL Server, SQLite, Firebase</dd>
    <dt>Embedded</dt><dd>Arduino, ESP32, Raspberry Pi, FreeRTOS</dd>
    <dt>Tools</dt><dd>Git, GitHub, VS Code, Visual Studio, PlatformIO, Laragon, Claude</dd>
  </dl>

  <h2>Certifications and awards</h2>
  ${certs.filter(c => !c.issuer.startsWith('Cisco')).map(c => `<div class="row certs-top"><p><b>${esc(c.title)}</b>, ${esc(c.issuer)}</p><p class="date">${esc(c.date)}</p></div>`).join('')}
  <p class="org certs-from">Cisco Networking Academy, through the DICT-ITU DTC Initiative</p>
  <div class="certs">${certs.filter(c => c.issuer.startsWith('Cisco') && resumeCisco.includes(c.title)).map(c => `<div class="row"><p>${esc(c.title)}</p><p class="date">${esc(c.date)}</p></div>`).join('')}</div>
</body></html>`

const tmp = join(tmpdir(), `jed-resume-${isPrivate ? 'private' : 'public'}.html`)
writeFileSync(tmp, html)
const browser = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean).find(p => existsSync(p))
if (!browser) { console.error('No Chrome or Edge found. Set CHROME_PATH and run again.'); process.exit(1) }
mkdirSync(dirname(out), { recursive: true })
const before = existsSync(out) ? statSync(out).mtimeMs : 0
// A separate profile, so an already-running Chrome/Edge can't swallow the job without printing.
const profileDir = join(tmpdir(), `jed-resume-browser-${Date.now()}`)
execFileSync(browser, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${profileDir}`, '--virtual-time-budget=8000', `--print-to-pdf=${out}`, pathToFileURL(tmp).href], { stdio: 'ignore' })
// Edge's launcher can return before the PDF is written; wait for a fresh file (up to 30 s).
const started = Date.now()
while (!(existsSync(out) && statSync(out).mtimeMs > before && statSync(out).size > 0)) {
  if (Date.now() - started > 30000) { console.error(`Timed out waiting for ${out}`); process.exit(1) }
  await new Promise(r => setTimeout(r, 250))
}
await new Promise(r => setTimeout(r, 300)) // let the writer finish
console.log(`Wrote ${out}${isPrivate ? ' (private: includes phone)' : ' (public: no phone)'}`)
