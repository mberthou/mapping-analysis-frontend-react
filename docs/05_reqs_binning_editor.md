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
5. Ensure a **non-invasive** UX – show this only on demand.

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
- Editable bin names - col 1, max 50 chars
- Editable formulas - col 2, max 255 chars
- Delete button - col 3
- Dynamic row creation
- Apply button - global to the table, to trigger binning
- Hidden unless explicitly shown (read more in following section)

Enforces:

- Min 2 bins
- Max 10 bins
- Default bin color = black (no bin matched or invalid formula)
- Validation errors for empty or invalid formulas

### "Hidden unless explicitly shown":

The **binning UI (the whole table component)** should **not be visible by default**.

Instead, the **user must deliberately open or activate it** — for example:

- Clicking an **“Edit Binning”** button
- Opening a **“Binning Settings”** tab or panel
- Selecting a **menu option** like “Classify Devices”

The idea is:

- Don’t **interrupt the user** or display bin logic unless they **ask for it**
- It behaves like a **config panel or modal** that opens **on demand**

### UX Examples: Triggers to Show Binning UI

| Pattern                          | Description                                                                 |
| -------------------------------- | --------------------------------------------------------------------------- |
| **Toolbar Button**               | A button in a toolbar: “⚙️ Binning Rules” or “🧮 Edit Classification”       |
| **Dropdown Menu**                | Under “Actions” or “Settings” → an option like “Edit Binning”               |
| **Context Menu**                 | Right-click on a wafer or data table → “Edit Binning Rules”                 |
| **Sidebar Panel**                | Collapsible side panel with tabs (e.g., “Binning”, “Color Map”, etc.)       |
| **Modal Dialog**                 | Clicking a button opens a modal with the full binning table                 |
| **Floating Action Button (FAB)** | A floating “+” or gear icon that reveals binning options when clicked       |
| **Keyboard Shortcut**            | e.g., `Ctrl+B` toggles binning editor                                       |
| **First-Time Tip**               | A one-time tooltip or helper suggests: “Click here to define binning rules” |
| **Inline Button Near Graph**     | A button near a color map or wafer view: “Edit Bins”                        |

### Best Practice:

Keep the binning UI:

- **Hidden** by default
- **Persistent** if the user opens it (until manually closed)
- **Context-aware** (only show when viewing a wafer or device data)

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

## Next Steps

If you're implementing this:

1. **Create a bin manager component** (React or other)
2. **Set up a parser** to evaluate the formula strings
3. **Scan the JSON structure**, collect all devices with measurements
4. **Try assigning each device to a bin**, tagging them with a `"bin"` field
5. **Prepare UI hooks** for showing classification results (color map, etc.)
