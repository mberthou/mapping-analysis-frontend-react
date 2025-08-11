# Binning

Binning is the process of categorizing/grouping individual items - into bins/categories/groups - based on certain criteria.

## In The Semiconductor Context

Binning is done according to device data (measurement data).

Each device (die, test element) is measured for parameters such as:

- Forward voltage (`Vf`)
- Leakage current (`Ir`)
- Breakdown voltage (`Vb`)
- On-resistance (`Ron`)

Each device is assigned to a bin (category) according to the result of a formula that depends on these measurements.

## Example

- Bin 1: High-quality devices that pass the strictest limits
- Bin 2: Devices that pass slightly relaxed limits
- Bin 3: Devices that fail the top bins but are still usable
- Bin 4: Rejects that do not meet minimum specifications

## Why It Matters

- Enables selling the same wafer output as different product grades
- Improves yield by using parts that fail higher-grade specs for lower-grade products
- Supports visualization of quality distribution across a wafer (color maps, histograms)
