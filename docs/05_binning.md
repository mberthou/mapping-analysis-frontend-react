# Binning

Binning is the process of categorizing/grouping individual items - into bins/categories/groups - based on certain criteria or rules.

## In the semiconductor context

Each device (die, test element) is measured for parameters such as:

- Forward voltage (`Vf`)
- Leakage current (`Ir`)
- Breakdown voltage (`Vb`)
- On-resistance (`Ron`)

These measurements are compared against predefined thresholds or formulas. Each device is assigned to a bin (category) according to the results.

## Example

- Bin 1: High-quality devices that pass the strictest limits
- Bin 2: Devices that pass slightly relaxed limits
- Bin 3: Devices that fail the top bins but are still usable
- Bin 4: Rejects that do not meet minimum specifications

## Why It Matters

- Enables selling the same wafer output as different product grades
- Improves yield by using parts that fail higher-grade specs for lower-grade products
- Supports visualization of quality distribution across a wafer (color maps, histograms)
