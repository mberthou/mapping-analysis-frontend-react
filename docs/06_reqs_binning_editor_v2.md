# Requirements For Binning Editor v2

## Status Bar

As a user, I want to see a **Progress Bar** that reflects the current progress of the binning process.

---

## Hide Binning Editor Table By Default

The **binning UI (the whole table component)** should **not be visible by default**.

Instead, the **user must deliberately open or activate it** — for example:

- Clicking an **“Edit Binning”** button
- Opening a **“Binning Settings”** tab or panel
- Selecting a **menu option** like “Classify Devices”

The idea is:

- Don’t **interrupt the user** or display bin logic unless they **ask for it**
- It behaves like a **config panel or modal** that opens **on demand**

## UX Examples: Triggers to Show Binning UI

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

## Best Practice:

Keep the binning UI:

- **Hidden** by default
- **Persistent** if the user opens it (until manually closed)
- **Context-aware** (only show when viewing a wafer or device data)
