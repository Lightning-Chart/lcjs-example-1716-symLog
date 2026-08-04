window.lcjsSmallView = window.devicePixelRatio >= 2
const lcjs = require('@lightningchart/lcjs')
const xydata = require('@lightningchart/xydata')
const { lightningChart, Themes, DataSet, synchronizeAxisIntervals, AxisScrollStrategies, combineAttachables } = lcjs
const { createProgressiveTraceGenerator } = xydata

const exampleContainer = document.getElementById('chart') || document.body
if (exampleContainer === document.body) {
    exampleContainer.style.width = '100vw'
    exampleContainer.style.height = '100vh'
    exampleContainer.style.margin = '0px'
}
exampleContainer.style.display = 'flex'
exampleContainer.style.flexDirection = 'column'

// Initialize LightningChart JS
const lc = lightningChart({
            resourcesBaseUrl: new URL(document.head.baseURI).origin + new URL(document.head.baseURI).pathname + 'resources/',
        })

const containerChart1 = document.createElement('div')
exampleContainer.append(containerChart1)
const chart = lc
    .ChartXY({
        container: containerChart1,
        defaultAxisX: { type: 'linear' },
        theme: (() => {
    const t = Themes[new URLSearchParams(window.location.search).get('theme') || 'darkGold'] || undefined
    return t && window.lcjsSmallView ? lcjs.scaleTheme(t, 0.5) : t
})(),
textRenderer: window.lcjsSmallView ? lcjs.htmlTextRenderer : undefined,
    })
    .setTitle(`Symlog chart`)
containerChart1.style.flex = '2'

const containerChart2 = document.createElement('div')
exampleContainer.append(containerChart2)
const chart2 = lc
    .ChartXY({
        container: containerChart2,
        theme: (() => {
    const t = Themes[new URLSearchParams(window.location.search).get('theme') || 'darkGold'] || undefined
    return t && window.lcjsSmallView ? lcjs.scaleTheme(t, 0.5) : t
})(),
textRenderer: window.lcjsSmallView ? lcjs.htmlTextRenderer : undefined,
    })
    .setTitle('Full datasets on single lin axis')
containerChart2.style.flex = '1'

chart.axisY.dispose()
const yAxisLogPositive = chart
    .addAxisY({ iStack: 1, type: 'logarithmic' })
    .setScrollStrategy(AxisScrollStrategies.fitting({ start: false }))
    .setInterval({ start: 1, end: 1100, stopAxisAfter: false })
    .setLength({ relative: 5 }) // Axis.setLength() can be used to tweak the visual axis ratios
const yAxisLin = chart.addAxisY({ iStack: 0, type: 'linear' }).setInterval({ start: -0.99, end: 0.99 }).setLength({ relative: 2 })
const yAxisLogNegative = chart
    .addAxisY({ iStack: -1, type: 'logarithmic' })
    .setInterval({ start: -1100, end: -1 })
    .setLength({ relative: 5 })
chart.forEachAxisY((axis) => axis.setUserInteractions(undefined).setScrollMargins(0))

const promises = []
for (let i = 0; i < 2; i++) {
    const promise = createProgressiveTraceGenerator()
        .setNumberOfPoints(1_000_000)
        .generate()
        .toPromise()
        .then((data) => {
            const dataSet = new DataSet({ schema: { x: { pattern: 'progressive' }, y: { pattern: null } } })
            dataSet.appendJSON(data)

            const seriesLogPositive = chart
                .addLineSeries({ axisY: yAxisLogPositive, automaticColorIndex: i * 2, legend: null })
                .setName(`Series ${i + 1}`)
            const seriesLin = chart.addLineSeries({ axisY: yAxisLin, automaticColorIndex: i * 2, legend: null }).setName(`Series ${i + 1}`)
            const seriesLogNegative = chart
                .addLineSeries({ axisY: yAxisLogNegative, automaticColorIndex: i * 2, legend: null })
                .setName(`Series ${i + 1}`)
            ;[seriesLogPositive, seriesLin, seriesLogNegative].forEach((series) => {
                series.setHighlightOnHover(false).setDataSet(dataSet, { x: 'x', y: 'y' })
            })

            // Single legend entry to represent the 3 series as one
            chart.legend.add(combineAttachables(seriesLogPositive, seriesLin, seriesLogNegative))

            // Show original data set on linear chart below
            const series2 = chart2
                .addLineSeries({ schema: { x: { pattern: 'progressive' }, y: { pattern: null } }, automaticColorIndex: i * 2 })
                .setName(`Series ${i + 1}`)
                .appendJSON(data)
        })
    promises.push(promise)
}
Promise.all(promises).then(() => {
    synchronizeAxisIntervals(chart.axisX, chart2.axisX)
})
