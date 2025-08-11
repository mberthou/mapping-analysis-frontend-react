# Intro On Devices

Device = Semiconductor Device ≈ Die ≈ Test Element

A device, or semiconductor device, refers to individual components such as **diodes** and **transistors**.

Devices are fabricated and tested on the wafer.

Devices are any small electrical structures that:

- Exist as repeated **elements** on a wafer
- Are individually **measured** and **binned**
- Can range from **simple** (diode) to **complex** (RF front-ends or sensors)

You can customize your binning logic depending on which type you're classifying.

---

## Device = Semiconductor Device ≈ Die ≈ Test Element

These terms are related but **not identical** and they are **not always interchangeable**. They refer to different levels or types of structures on a wafer.

| Term                   | Purpose                                                       | Includes Test Structures? | Includes Product Dies? |
| ---------------------- | ------------------------------------------------------------- | ------------------------- | ---------------------- |
| (Semiconductor) Device | (Formal) Broad term - can be used for `Die` or `Test Element` | Yes                       | Yes                    |
| Die                    | Complete chip that will be packaged and sold                  | No                        | Yes                    |
| Test Element           | Test structures to track manufacturing quality, not sold      | Yes                       | No                     |

(Semiconductor) Device is "parent" of Die and Test Element, whereas Die and Test Element are siblings.

### Test Element = Test Structure = Process Monitoring Structure

Not intended for packaging or sale.

A small, dedicated monitor area on the wafer. Can be as simple as: a single transistor, a diode, a resistor chain, or such.

Purposes:

- Measuring process parameters - process monitoring and process characterization
- Monitoring manufacturing quality
- Characterizing material or device behavior
- Provide data to verify that the fabrication process is within specification.
- Detect defects or drifts before they affect product dies.
- Support binning, SPC (statistical process control), and yield improvement.

---

## Common Types of Devices on a Semiconductor Wafer

Below is a list of devices you might encounter, depending on the product type:

### Discrete Power Devices

| Device Type         | Description                                                  |
| ------------------- | ------------------------------------------------------------ |
| **Diode**           | Allows current in one direction (e.g. for rectification)     |
| **MOSFET**          | Voltage-controlled switch; widely used in power electronics  |
| **IGBT**            | Combines BJT and MOSFET behavior; used in high-power control |
| **SCR / Thyristor** | Latching switch used in AC power control                     |
| **Zener Diode**     | Designed for precise reverse breakdown voltage               |

### Analog / Mixed-Signal Devices

| Device Type                     | Description                                  |
| ------------------------------- | -------------------------------------------- |
| **Bipolar Transistor (BJT)**    | Current-controlled amplifier or switch       |
| **Operational Amplifier**       | Analog signal amplifier, often part of an IC |
| **Analog Switch / Multiplexer** | Routes analog signals; controlled digitally  |
| **Bandgap Reference**           | Provides a stable voltage reference          |

### Digital Devices / Logic

| Device Type                 | Description                                            |
| --------------------------- | ------------------------------------------------------ |
| **CMOS Logic Gate**         | Core digital building block (e.g., AND, OR, NOT gates) |
| **Flip-Flop / Latch**       | Stores 1-bit digital state                             |
| **Memory Cell (SRAM/DRAM)** | Stores bits; tested for retention and speed            |
| **Microcontroller Core**    | Embedded logic for control functions                   |

### RF / High-Frequency Devices

| Device Type             | Description                         |
| ----------------------- | ----------------------------------- |
| **LNA (Low Noise Amp)** | Amplifies weak RF signals           |
| **Mixer**               | Frequency translation in RF systems |
| **Oscillator (VCO)**    | Generates clock or RF frequency     |

### Sensor / MEMS Devices

| Device Type            | Description                                            |
| ---------------------- | ------------------------------------------------------ |
| **MEMS Accelerometer** | Measures acceleration using micromechanical structures |
| **Pressure Sensor**    | Detects force/pressure variations                      |
| **Temperature Sensor** | Built-in diode or thermistor structures                |

---

## Device Size

Typical Size of a Semiconductor Device varies widely depending on what it is. Here's a breakdown by category:

### Discrete Power Devices (e.g. diodes, MOSFETs)

| Type            | Typical Size (mm²) | Notes                                   |
| --------------- | ------------------ | --------------------------------------- |
| **Power Diode** | 0.1 – 2 mm²        | Larger for high voltage/current ratings |
| **MOSFET**      | 0.5 – 5 mm²        | Area depends on Rdson, voltage rating   |
| **IGBT**        | 5 – 10 mm²         | High voltage devices use more die area  |

### Analog & Mixed-Signal ICs

| Type                    | Typical Size (mm²) | Notes                         |
| ----------------------- | ------------------ | ----------------------------- |
| **Op Amp / Comparator** | ~0.1 – 0.5 mm²     | Simple analog circuits        |
| **ADC / DAC**           | ~0.5 – 3 mm²       | Depends on resolution & speed |
| **Voltage Regulator**   | ~0.2 – 2 mm²       | Can include power transistors |

### Digital ICs

| Type                      | Typical Size (mm²) | Notes                            |
| ------------------------- | ------------------ | -------------------------------- |
| **Microcontroller (MCU)** | 1 – 10 mm²         | Embedded Flash increases size    |
| **Logic Gate Arrays**     | <1 mm² – 5 mm²     | Varies with gate count           |
| **CPU/GPU Cores**         | 20 – 600 mm²       | Large dies only on 300 mm wafers |

### RF / High-Frequency Devices

| Type          | Typical Size (mm²) | Notes                          |
| ------------- | ------------------ | ------------------------------ |
| **LNA / PA**  | ~0.1 – 2 mm²       | Sensitive to layout, shielding |
| **RF Switch** | ~0.1 mm²           | Common in mobile/RF front ends |

### MEMS / Sensors

| Type                  | Typical Size (mm²) | Notes                            |
| --------------------- | ------------------ | -------------------------------- |
| **Accelerometer**     | 1 – 3 mm²          | Includes mechanical structure    |
| **Pressure Sensor**   | 1 – 5 mm²          | May include cavity structures    |
| **Temperature Diode** | <0.05 mm²          | Can be tiny, integrated in logic |

### Additional Notes

- **Test Structures** (e.g., Dev1–Dev16 in your JSON) can be very small:  
  **~0.05 – 0.5 mm²**
- Devices are often arranged in a grid like **100 × 100** on a wafer
- Size tradeoffs affect:
  - **Cost per die**
  - **Yield**
  - **Performance** (e.g., thermal, capacitance, Rdson)
