# Device Data

Device Data = Semiconductor Device Data ≈ Die Data ≈ Test Element Data ≈ Measurement Data

Device data refers to the set of measurements, attributes, and identifiers associated with a single semiconductor device on a wafer.

---

## Why It Matters

Device data is used to:

- Evaluate binning formulas
- Classify devices into quality categories
- Generate statistical summaries
- Produce wafer maps, histograms, or tables

---

## Contents of Device Data

A device’s data usually includes:

- **Electrical parameters** measured during testing, such as:
  - Forward voltage (`Vf`)
  - Reverse leakage current (`Ir`)
  - Breakdown voltage (`Vb`)
  - On-resistance (`Ron`)
- **Metadata**:
  - Device name or ID (e.g., `Dev1`, `Dev2`)
  - Coordinates on the wafer (site X, site Y, subsite index)
  - Selection flag (`sel`) indicating if the device is valid for analysis
- **Optional parameters** depending on the device type:
  - Capacitance, gain, threshold voltage, etc.

---

## Device Data = Semiconductor Device Data ≈ Die Data ≈ Test Element Data ≈ Measurement Data

These terms are **not always interchangeable** in semiconductor manufacturing. Here’s how they are typically used:

### Device Data = Semiconductor Device Data ≈ Die Data ≈ Test Element Data

Data for relevant term:

| Term                   | Purpose                                                       | Includes Test Structures? | Includes Product Dies? |
| ---------------------- | ------------------------------------------------------------- | ------------------------- | ---------------------- |
| (Semiconductor) Device | (Formal) Broad term - can be used for `Die` or `Test Element` | Yes                       | Yes                    |
| Die                    | Complete chip that will be packaged and sold                  | No                        | Yes                    |
| Test Element           | Test structures to track manufacturing quality, not sold      | Yes                       | No                     |

(Semiconductor) Device is "parent" of Die and Test Element, whereas Die and Test Element are siblings.

_Note: read more on previous doc page on "devices"._

### Measurement Data

The actual **numerical values** recorded from testing, regardless of whether it comes from a die or a test element.

Could be at wafer-level, die-level, or sub-element level.
