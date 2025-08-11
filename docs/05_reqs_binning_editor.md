# Requirements For Binning Editor

## Project Pitch

A wafer is typically visualized as: histogram, or color map, or die layout, or grid plot, or table.

This project allows you to visualize the wafer as a table. This table also acts as an Editor so you can change parameters such as bin names, and classification formulae.

_Note: read previous doc pages if you do not understand the jargon._

---

## Functional Goals

1. Let the user **define bins** (named classifications) with **custom formulas**.
2. Apply these binning formulas to a sample of devices.
3. Provide an editable **UI table** for bin definition.
4. Delay binning until the user presses “Apply” (to optimize performance).
5. Test this new feature independently

---

## JSON Sample

JSON Sample File: [https://github.com/mberthou/mapping-analysis-frontend-react/tree/main/src/resources/mapping1_10x10.json](https://github.com/mberthou/mapping-analysis-frontend-react/tree/main/src/resources/mapping1_10x10.json)

### Structure

This JSON file `mapping1_10x10.json` contains measurement data for a wafer with a 10x10 grid of `sites` (cells), each with subsites (devices) with electrical parameters.

- `"NOSitesX": 10, "NOSitesY": 10` → This is a **10x10 wafer grid** = 100 cells.
- Each grid cell (site) contains subsites (devices) like `Dev1`, `Dev2`, etc.
- Subsites may include:
  - `Vf`: Forward voltage
  - `Ir600V`: Reverse leakage current at 600V
  - `Vbr`: Breakdown voltage
  - `Ron`: **not found** in this file
- Each device has:
  - `"sel": 1` if selected (i.e., has measurements), `0` otherwise
  - Some devices lack parameters entirely (likely not measured yet)

### Measurement Data

- Some subsites have `"sel": 1`, meaning they are selected/valid for binning.
- Missing parameters indicate the device was not measured or is not applicable.

### Mapping Spec Features to the JSON

| Spec Feature                    | JSON Field                            | Notes                                                                  |
| ------------------------------- | ------------------------------------- | ---------------------------------------------------------------------- |
| Devices measured across a wafer | `Content.sites[x][y].subsites[i]`     | A list of 16+ devices per site, each with coordinates and measurements |
| Parameters used for binning     | `Vf`, `Ir`, `Vb`, `Ron`               | `Vf`, `Ir600V`, `Vbr` are present; `Ron` is not                        |
| Evaluate formula per element    | Use values like `Vf`, `Ir600V`, `Vbr` | Evaluate expressions like `1.0 < Vf < 1.3 and Ir <= 1e-6`              |
| Handling invalid/empty formulas | If missing fields (e.g., no `Ron`)    | Must detect and warn users if a formula references non-existent fields |
| Classification results          | Assign bin labels to each device      | Devices should be tagged (e.g., `bin: "Class 2"`) based on evaluation  |

---

## UI Component Design

Table-style UI with:

- 1 bin per row
- Title Row
  - Editable Binning Name
  - Apply button - global to the table, to trigger binning
- Header Row
  - Text "Bin Name" - Col 1
  - Text "Formula" - Col 2
  - Text "Bin Color" - Col 3
  - No Text - Header Row, Col 4
- Regular Rows
  - Editable Bin Name - Regular Row, Col 1
  - Editable Formula - Regular Row, Col 2
  - Color Picker - Regular Row, Col 3
  - Delete Button or Create Button - Regular Row, Col 4

Enforces:

- Min 2 Bins.
- Max 10 Bins.
- Bin Name has maximum 50 chars.
- Formula has maximum 255 chars.
- Default bin color = black.
  - Landing: before any "binning process" is done, all devices are black.
  - After "Apply Binning": if nothing matches (i.e. no binning is valid), all devices are black.
  - After "Apply Binning": each device gets assigned a color (a classification), all those who match nothing get assigned to black.
- Error: an empty formula should raise an error message. TODO: error shown only when clicking "Apply Binning", right?
- Error: an invalid formula should raise an error message. TODO: error shown only when clicking "Apply Binning", right?

---

## Edge Case Handling (based on JSON content):

| Edge Case                              | Handling Strategy                                          |
| -------------------------------------- | ---------------------------------------------------------- |
| **Empty formula**                      | Skip bin, raise error - e.g., “Bin 3 has an empty formula” |
| **Invalid formula (e.g., bad syntax)** | Skip bin, raise error - e.g., “Invalid formula in Bin 2”   |
| **Missing fields** (`Ron`)             | Error or fallback – e.g., warn "Ron is not available"      |
| **More than 10 bins**                  | Prevent UI from adding more                                |
| **Less than 2 bins**                   | Prevent deletion of the last 2 bins                        |
| **Same device matching multiple bins** | Follow bin priority order (top-most bin matched first)     |

---

## Formula Expression Notes:

For the formula engine to work, you will need to:

- Map `Ir` → `Ir600V`
- Map `Vb` → `Vbr`
- Convert formulas like:
  ```python
  "1.0 < Vf < 1.3 and Ir <= 1e-6 and Vb > 1200 and Ron < 0.01"
  ```
  To:
  ```python
  1.0 < dev["Vf"] < 1.3 and dev["Ir600V"] <= 1e-6 and dev["Vbr"] > 1200
  # but ignore Ron unless it exists
  ```

Use Python’s `eval()` carefully inside a safe environment with guards against bad expressions.

---

## Binning Example Use Case

Lets say a company sells the same device under 3 products, which are in reality 3 classes of quality defined by following criteria :

- class 1 : 1.0V < Vf < 1.3V && Ir <= 1e-6A && Vb > 1200V && Ron < 10mOhm
- class 2 : 1.0V < Vf < 1.3V, 1e-6A < Ir < 10e-6A && Vb > 1200V && Ron < 10mOhm
- class 3 : 1.0V < Vf < 1.3V, 1e-6A < Ir < 10e-6A && Vb > 1000V && Ron < 10mOhm
- class 4 : other devices

Define this classification using the Binning Editor, and then use it to visualize the data (histogram, table, color map, etc.)

---

## Next Steps

1. **Create a bin manager component** (React or other)
2. **Set up a parser** to evaluate the formula strings
3. **Scan the JSON structure**, collect all devices with measurements
4. **Try assigning each device to a bin**, tagging them with a `"bin"` field
5. **Prepare UI hooks** for showing classification results (color map, etc.)
