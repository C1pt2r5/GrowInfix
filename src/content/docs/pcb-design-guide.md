---
title: 'PCB Design Best Practices'
description: 'Guidelines for designing reliable printed circuit boards'
sidebar_position: 2
---

# PCB Design Best Practices

A collection of guidelines and best practices for designing reliable, manufacturable PCBs.

## Schematic Design

### Organization

- **Hierarchical sheets**: Group related circuitry (power, MCU, interfaces)
- **Consistent naming**: Use prefixes (U for ICs, R for resistors, C for capacitors, J for connectors)
- **Net labels**: Use meaningful names (`VCC_3V3`, `I2C_SDA`, `UART_TX`)
- **Power flags**: Add power symbols to all supply nets for ERC checking

### Decoupling

Place decoupling capacitors as close to power pins as possible:

```
VCC ──[100nF]──┬──[10µF]── GND
               │
            IC Pin
```

- **0.1µF (100nF)**: Per power pin, closest to IC
- **1-10µF**: Per power domain, nearby
- **Bulk (47-100µF)**: At power entry point

### Bypass Capacitor Placement

```kicad
# Good: Capacitor between power pin and via to plane
(pad 1 thru_hole circle (at 0 0) (size 1.2 1.2) (drill 0.4) (layers *.Cu *.Mask))
(pad 2 thru_hole circle (at 2.54 0) (size 1.2 1.2) (drill 0.4) (layers *.Cu *.Mask))
```

## PCB Layout

### Layer Stackup (4-layer)

```
Layer 1: Top (Signals + Components)
Layer 2: Ground Plane (GND)
Layer 3: Power Plane (VCC_3V3, VCC_5V, etc.)
Layer 4: Bottom (Signals)
```

### Impedance Control

For high-speed signals (USB, Ethernet, DDR):

| Signal Type | Target Impedance | Trace Width (4-layer, 1.6mm) |
|-------------|------------------|-------------------------------|
| USB 2.0     | 90Ω differential | ~0.15mm / 0.15mm gap         |
| USB 3.0     | 90Ω differential | ~0.12mm / 0.12mm gap         |
| Ethernet    | 100Ω differential| ~0.15mm / 0.15mm gap         |
| Single-ended| 50Ω              | ~0.25mm                      |

### Component Placement

1. **Connectors first** - Fixed mechanical constraints
2. **Power supply** - Near power entry, keep loops small
3. **MCU/Processor** - Center, room for decoupling
4. **High-speed interfaces** - Short, direct routes
5. **Passive components** - Near associated ICs

### Routing Guidelines

- **Trace width**: 0.15mm (6mil) minimum for signals, wider for power
- **Spacing**: 0.15mm (6mil) minimum between traces
- **Via size**: 0.3mm (12mil) drill, 0.6mm (24mil) pad
- **Avoid 90° corners**: Use 45° or curved traces
- **Length matching**: Critical for differential pairs and buses

### Ground Planes

- **Solid ground plane** on layer 2 (4-layer) or layer 2/3 (6-layer)
- **Stitch vias** near signal layer transitions
- **Avoid splits** in ground plane under high-speed signals
- **Via fencing** around sensitive areas (RF, analog)

### Power Distribution

- **Power planes** for main rails (3.3V, 5V)
- **Power pours** for local distribution
- **Current capacity**: 1A per mm trace width (1oz copper, 10°C rise)
- **Via stitching** between power planes on different layers

## High-Speed Design

### Differential Pairs

```
┌─────────────────────────────────────┐
│  Route as pairs, keep parallel      │
│  Length match < 0.1mm (4mil)        │
│  Spacing consistent along length    │
│  Avoid vias (or use matched pairs)  │
└─────────────────────────────────────┘
```

### Serpentining for Length Matching

```
Good:  ┌───┐    ┌───┐    ┌───┐
       │   │    │   │    │   │
       └───┘    └───┘    └───┘

Avoid: ┌─────────┐ (sharp corners)
       └─────────┘
```

### Crosstalk Reduction

- **3W rule**: Spacing ≥ 3× trace width between unrelated signals
- **Ground shielding**: Ground traces between sensitive lines
- **Layer separation**: Route orthogonal on adjacent layers

## Manufacturing Considerations

### Design Rules (Typical)

| Parameter | Standard | Advanced |
|-----------|----------|----------|
| Min trace/space | 0.15mm / 0.15mm | 0.1mm / 0.1mm |
| Min hole size | 0.3mm | 0.2mm |
| Min annular ring | 0.15mm | 0.1mm |
| Copper to edge | 0.2mm | 0.15mm |

### Panelization

- **Mouse bites** or **V-scoring** for breakaway
- **Fiducials**: 3 global (panel) + 2 local (per board)
- **Tooling holes**: 2-3 per panel
- **Keep-out**: 5mm from panel edge

### Silkscreen

- **Reference designators**: All components
- **Pin 1 indicators**: For ICs and connectors
- **Polarity marks**: For diodes, electrolytic caps
- **Test points**: Label with net name

### Solder Mask

- **Expansion**: 0.05-0.1mm (2-4mil) over pads
- **Between pads**: Minimum 0.1mm (4mil) sliver
- **Tented vias**: For vias under components

## Testing & Validation

### Pre-production Checklist

- [ ] ERC (Electrical Rules Check) passes
- [ ] DRC (Design Rules Check) passes
- [ ] Netlist matches schematic
- [ ] BOM matches design
- [ ] Footprints verified against datasheets
- [ ] Mechanical fit verified (3D model)
- [ ] Thermal analysis for power components
- [ ] Signal integrity simulation (high-speed)

### Test Points

Add test points for:
- Power rails (voltage measurement)
- Critical signals (oscilloscope)
- Programming/debug headers
- Boundary scan (JTAG)

```kicad
# Test point footprint
(module "TestPoint" (layer F.Cu)
  (pad 1 thru_hole circle (at 0 0) (size 1.5 1.5) (drill 0.9) (layers *.Cu *.Mask))
)
```

## Documentation

Essential deliverables:
- **Fabrication drawings** (layer stack, drill chart, dimensions)
- **Assembly drawings** (component placement, polarity)
- **BOM** (with manufacturer part numbers)
- **Gerber files** (RS-274X format)
- **Drill files** (Excellon format)
- **Pick-and-place** (CSV for assembly)

## Tools & Resources

### KiCad Plugins

- **Interactive HTML BOM**: Assembly visualization
- **KiCad Action Plugins**: Automation
- **Differential Pair Router**: Built-in (v6+)
- **Push and Shove Router**: Built-in

### Simulation

- **KiCad SPICE**: Built-in circuit simulation
- **QUCS-S**: Open source RF/microwave
- **LTspice**: Free, widely used
- **Sonnet Lite**: EM simulation (limited free)

### References

- [IPC-2221](https://www.ipc.org/) - Generic PCB design standard
- [IPC-7351](https://www.ipc.org/) - Footprint dimensions
- [USB Hardware Design](https://www.usb.org/documents) - USB guidelines
- [HDI Design Guide](https://www.ipc.org/) - High-density interconnect