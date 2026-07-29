import { chromium } from 'playwright'
import fs from 'fs'

const lighthouse = (await import('lighthouse')).default

const URL = process.env.URL || 'http://127.0.0.1:4173/'
const WARMUP = Number(process.env.WARMUP || 1)
const RUNS = Number(process.env.RUNS || 3)

const browser = await chromium.launch({
  headless: true,
  args: [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-gpu',
    '--remote-debugging-port=9222',
  ],
})

async function runLighthouse(label) {
  const runnerResult = await lighthouse(URL, {
    port: 9222,
    output: 'json',
    logLevel: 'error',
    onlyCategories: ['performance'],
    formFactor: 'desktop',
    screenEmulation: {
      mobile: false,
      width: 1350,
      height: 940,
      deviceScaleFactor: 1,
      disabled: false,
    },
    emulatedUserAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    throttlingMethod: 'simulate',
    throttling: {
      rttMs: 40,
      throughputKbps: 10 * 1024,
      requestLatencyMs: 0,
      downloadThroughputKbps: 10 * 1024,
      uploadThroughputKbps: 10 * 1024,
      cpuSlowdownMultiplier: 1,
    },
  })

  const r = JSON.parse(runnerResult.report)
  const m = r.audits.metrics.details.items[0]
  const br = r.audits['lcp-breakdown-insight']
  const table = br?.details?.items?.[0]?.items
  const renderDelay = table?.find((item) => item.subpart === 'elementRenderDelay')?.duration
  const lcpNode = br?.details?.items?.find((item) => item.type === 'node')

  return {
    label,
    perf: Math.round(r.categories.performance.score * 100),
    fcp: Math.round(m.firstContentfulPaint),
    lcp: Math.round(m.largestContentfulPaint),
    tbt: Math.round(m.totalBlockingTime),
    cls: Number(m.cumulativeLayoutShift.toFixed(4)),
    si: Math.round(m.speedIndex),
    tti: Math.round(m.interactive),
    renderDelay: renderDelay ? Math.round(renderDelay) : null,
    lcpNode: lcpNode?.nodeLabel || null,
    report: runnerResult.report,
  }
}

const allRuns = []

for (let i = 1; i <= WARMUP; i++) {
  console.log(`\n=== Warm-up ${i} ===`)
  const row = await runLighthouse(`warmup-${i}`)
  console.log(row)
  allRuns.push(row)
}

const measured = []
for (let i = 1; i <= RUNS; i++) {
  console.log(`\n=== Measured run ${i} ===`)
  const row = await runLighthouse(`run-${i}`)
  fs.writeFileSync(`lighthouse-desktop-${i}.report.json`, row.report)
  delete row.report
  console.log(row)
  measured.push(row)
}

await browser.close()

console.log('\n=== Measured runs summary ===')
console.table(measured)

const perfs = measured.map((r) => r.perf)
const avgPerf = Math.round(perfs.reduce((a, b) => a + b, 0) / perfs.length)
const minPerf = Math.min(...perfs)
const maxPerf = Math.max(...perfs)
console.log(`\nMeasured desktop: avg=${avgPerf}, min=${minPerf}, max=${maxPerf}`)
