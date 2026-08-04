# JavaScript Symlog Scale Line Chart

![JavaScript Symlog Scale Line Chart](symLog-darkGold.png)

This demo application belongs to the set of examples for LightningChart JS, data visualization library for JavaScript.

LightningChart JS is entirely GPU accelerated and performance optimized charting library for presenting massive amounts of data. It offers an easy way of creating sophisticated and interactive charts and adding them to your website or web application.

The demo can be used as an example or a seed project. Local execution requires the following steps:

-   Make sure that relevant version of [Node.js](https://nodejs.org/en/download/) is installed
-   Open the project folder in a terminal:

          npm install              # fetches dependencies
          npm start                # builds an application and starts the development server

-   The application is available at _http://localhost:8080_ in your browser, webpack-dev-server provides hot reload functionality.


## Description

This example showcases the creation of a symmetric logarithmic (symlog) chart. It is a combination of a positive logarithmic axis, a linear axis, and a negative logarithmic axis. This specialized chart type is particularly useful for datasets that span massive magnitudes in both positive and negative directions, as a standard logarithmic scale cannot gracefully handle zero or negative values.

Because the chart utilizes three physically separate axes, the data must be sorted and routed into three distinct  _line series_ based on a defined linear threshold (e.g., -10 to 10).

The layout is achieved by utilizing the `iStack` property, which stacks the independent axes on top of each other. Logarithmic axes are created by supplying the `type: 'logarithmic'` argument when the Axis is created. The linear axis is configured to occupy significantly less vertical space than the logarithmic axes with the `setLength` method:
```typescript
// Remove the default Y axis
chart.axisY.dispose()
// Positive logarithmic axis (Top)
const yAxisLogPositive = chart.addAxisY({ iStack: 1, type: 'logarithmic', base: 10 })
// Linear axis for the zero-crossing (Middle)
const yAxisLinear = chart.addAxisY({ iStack: 0, type: 'linear' })
// Negative logarithmic axis (Bottom)
const yAxisLogNegative = chart.addAxisY({ iStack: -1, type: 'logarithmic', base: 10 })
    
// Axis.setLength can be used to tweak the visual axis ratios
yAxisLogPositive.setLength({ relative: 5 })
yAxisLinear.setLength({ relative: 2 })
yAxisLogNegative.setLength({ relative: 5 })
```

## API Links

* [XY cartesian chart]
* [Axis]
* [Line series]


## Support

If you notice an error in the example code, please open an issue on [GitHub][0] repository of the entire example.

Official [API documentation][1] can be found on [LightningChart][2] website.

If the docs and other materials do not solve your problem as well as implementation help is needed, ask on [StackOverflow][3] (tagged lightningchart).

If you think you found a bug in the LightningChart JavaScript library, please contact sales@lightningchart.com.

Direct developer email support can be purchased through a [Support Plan][4] or by contacting sales@lightningchart.com.

[0]: https://github.com/Arction/
[1]: https://lightningchart.com/lightningchart-js-api-documentation/
[2]: https://lightningchart.com
[3]: https://stackoverflow.com/questions/tagged/lightningchart
[4]: https://lightningchart.com/support-services/

© LightningChart Ltd 2009-2026. All rights reserved.


[XY cartesian chart]: https://lightningchart.com/js-charts/api-documentation/v9.0.0/classes/ChartXY.html
[Axis]: https://lightningchart.com/js-charts/api-documentation/v9.0.0/classes/Axis.html
[Line series]: https://lightningchart.com/js-charts/api-documentation/v9.0.0/classes/PointLineAreaSeries.html

