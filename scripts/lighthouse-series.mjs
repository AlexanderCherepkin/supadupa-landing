import { chromium } from 'playwright'
import fs from 'fs'

const lighthouse = (await import('lighthouse')).default

const URL = process.env.URL || 'http://127.0.0.1:4173/'
const WARMUP = Number(process.env.WARMUP || 1)
const RUNS = Number(process.env.RUNS || 5)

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
    formFactor: 'mobile',
    screenEmulation: {
      mobile: true,
      width: 390,
      height: 844,
      deviceScaleFactor: 3,
      disabled: false,
    },
    emulatedUserAgent: 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36',
    throttlingMethod: 'simulate',
    throttling: {
      rttMs: 150,
      throughputKbps: 1.6 * 1024,
      requestLatencyMs: 562.5,
      downloadThroughputKbps: 1.6 * 1024,
      uploadThroughputKbps: 750,
      cpuSlowdownMultiplier: 4,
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
  fs.writeFileSync(`lighthouse-measured-${i}.report.json`, row.report)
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
console.log(`\nMeasured: avg=${avgPerf}, min=${minPerf}, max=${maxPerf}, stable ≥85: ${minPerf >= 85}`)
