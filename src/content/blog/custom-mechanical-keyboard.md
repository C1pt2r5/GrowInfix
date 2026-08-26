---
title: 'Building a Custom Mechanical Keyboard from Scratch'
date: '2024-02-10'
tags: ['hardware', 'electronics', 'pcb-design', 'firmware']
description: 'A deep dive into designing and building a custom mechanical keyboard, from PCB design in KiCad to QMK firmware configuration.'
draft: false
cover: '/images/keyboard-build-cover.jpg'
---

# Building a Custom Mechanical Keyboard from Scratch

There's something deeply satisfying about typing on a keyboard you designed and built yourself. This post walks through the complete process.

## Design Phase

### Layout Planning

Start with a layout editor like [Keyboard Layout Editor](http://www.keyboard-layout-editor.com/). For a 60% layout:

```
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│ Esc │  1  │  2  │  3  │  4  │  5  │  6  │  7  │  8  │  9  │  0  │  -  │  =  │Bksp │
├─────┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┤
│ Tab   │  Q  │  W  │  E  │  R  │  T  │  Y  │  U  │  I  │  O  │  P  │  [  │  ]  │  \  │
├──────┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴────┤
│ Caps   │  A  │  S  │  D  │  F  │  G  │  H  │  J  │  K  │  L  │  ;  │  '  │ Enter │
├────────┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──┬──┴──────┤
│ Shift    │  Z  │  X  │  C  │  V  │  B  │  N  │  M  │  ,  │  .  │  /  │  Shift  │
├──────────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴──────────┤
│ Ctrl │ Win │ Alt │          Space          │ Alt │ Fn  │ Ctrl │←│↓│→│
└──────┴─────┴─────┴─────────────────────────┴─────┴─────┴──────┴──┴──┴──┘
```

### PCB Design in KiCad

Key considerations for the schematic:

1. **Matrix wiring**: Rows × columns = key count (e.g., 5×15 = 75 keys max)
2. **Diodes**: One per switch for N-key rollover (1N4148 SMD)
3. **MCU**: Pro Micro (ATmega32U4) or RP2040 for USB
4. **USB-C**: ESD protection, common mode choke
5. **RGB**: WS2812B LEDs with data line buffering

```kicad
# Key switch footprint (MX style)
(module "MX_Switch" (layer F.Cu) (tedit 1234567890)
  (fp_text reference "SW**" (at 0 0) (layer F.SilkS))
  (pad 1 thru_hole circle (at -2.54 -2.54) (size 1.6 1.6) (drill 0.8)
    (layers *.Cu *.Mask))
  (pad 2 thru_hole circle (at 2.54 -2.54) (size 1.6 1.6) (drill 0.8)
    (layers *.Cu *.Mask))
)
```

### Firmware with QMK

Configure your `rules.mk`:

```makefile
# MCU configuration
MCU = atmega32u4
BOOTLOADER = caterina

# Features
MOUSEKEY_ENABLE = yes
EXTRAKEY_ENABLE = yes
CONSOLE_ENABLE = no
COMMAND_ENABLE = no
NKRO_ENABLE = yes

# RGB
RGBLIGHT_ENABLE = yes
RGBLIGHT_LAYERS = yes
RGBLIGHT_SLEEP = yes
```

Keymap example (`keymap.c`):

```c
#include QMK_KEYBOARD_H

const uint16_t PROGMEM keymaps[][MATRIX_ROWS][MATRIX_COLS] = {
    [0] = LAYOUT_60(
        KC_ESC,  KC_1,    KC_2,    KC_3,    KC_4,    KC_5,    KC_6,    KC_7,    KC_8,    KC_9,    KC_0,    KC_MINS, KC_EQL,  KC_BSPC,
        KC_TAB,  KC_Q,    KC_W,    KC_E,    KC_R,    KC_T,    KC_Y,    KC_U,    KC_I,    KC_O,    KC_P,    KC_LBRC, KC_RBRC, KC_BSLS,
        KC_CAPS, KC_A,    KC_S,    KC_D,    KC_F,    KC_G,    KC_H,    KC_J,    KC_K,    KC_L,    KC_SCLN, KC_QUOT, KC_ENT,
        KC_LSFT, KC_Z,    KC_X,    KC_C,    KC_V,    KC_B,    KC_N,    KC_M,    KC_COMM, KC_DOT,  KC_SLSH, KC_RSFT,
        KC_LCTL, KC_LGUI, KC_LALT, KC_SPC,  KC_RALT, MO(1),   KC_RCTL
    ),
    [1] = LAYOUT_60(
        KC_GRV,  KC_F1,   KC_F2,   KC_F3,   KC_F4,   KC_F5,   KC_F6,   KC_F7,   KC_F8,   KC_F9,   KC_F10,  KC_F11,  KC_F12,  KC_DEL,
        _______, _______, _______, _______, _______, _______, _______, _______, _______, _______, _______, _______, _______, _______,
        _______, _______, _______, _______, _______, _______, _______, _______, _______, _______, _______, _______, _______,
        _______, _______, _______, _______, _______, _______, _______, _______, _______, _______, _______, _______,
        _______, _______, _______, _______, _______, _______, _______
    ),
};
```

## Assembly

### Components Needed

| Component | Quantity | Notes |
|-----------|----------|-------|
| PCB | 1 | JLCPCB, PCBWay, etc. |
| Switches | 61+ | MX style (Cherry, Gateron, Kailh) |
| Keycaps | 61+ | 60% compatible set |
| Diodes | 61 | 1N4148 SOD-123 |
| MCU | 1 | Pro Micro or RP2040 |
| USB-C | 1 | With ESD protection |
| Stabilizers | 5+ | Plate mount (space, enter, shift, backspace) |
| Case | 1 | Acrylic, aluminum, or 3D printed |

### Soldering Order

1. **Diodes** (smallest, flattest)
2. **MCU** (headers first, then board)
3. **Switches** (plate + PCB mount)
4. **Stabilizers** (lube them!)
5. **USB-C** (if separate)
6. **RGB LEDs** (if applicable)

## Testing & Debugging

```bash
# Compile
make mykeyboard:default

# Flash (Pro Micro)
make mykeyboard:default:avrdude

# Flash (RP2040 - UF2)
# Hold BOOTSEL, plug in, drag UF2 file
```

Use the [QMK Configurator](https://config.qmk.fm/) for visual keymap editing.

## Lessons Learned

1. **Prototype on breadboard first** - Verify matrix scanning
2. **Add test points** - For debugging signals
3. **Consider hot-swap sockets** - For switch experimentation
4. **Plan for firmware updates** - Expose BOOT/RESET buttons
5. **Document your pinout** - Future you will thank you

## Resources

- [QMK Documentation](https://docs.qmk.fm/)
- [KiCad Keyboard Library](https://github.com/ai03-2725/MX_Master)
- [r/mechanicalkeyboards](https://reddit.com/r/mechanicalkeyboards)
- [Keyboard Layout Editor](http://www.keyboard-layout-editor.com/)

Building a keyboard teaches you PCB design, firmware, and mechanical engineering—all in one project. Highly recommended!