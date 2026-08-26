---
title: 'Rust Embedded Development Guide'
description: 'Complete guide to setting up and using Rust for embedded systems development'
sidebar_position: 1
---

# Rust Embedded Development Guide

This guide covers everything you need to know to start developing embedded systems with Rust.

## Prerequisites

- Basic Rust knowledge (ownership, borrowing, lifetimes)
- Familiarity with microcontroller concepts (registers, interrupts, peripherals)
- Hardware: A supported development board (STM32, RP2040, ESP32, etc.)

## Toolchain Setup

### 1. Install Rust

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source ~/.cargo/env
```

### 2. Add Embedded Targets

```bash
# ARM Cortex-M
rustup target add thumbv6m-none-eabi      # Cortex-M0/M1
rustup target add thumbv7m-none-eabi      # Cortex-M3
rustup target add thumbv7em-none-eabihf   # Cortex-M4/M7 (with FPU)
rustup target add thumbv8m.main-none-eabihf  # Cortex-M33

# RISC-V
rustup target add riscv32imc-unknown-none-elf

# Xtensa (ESP32)
rustup target add xtensa-esp32-none-elf
rustup target add xtensa-esp32s2-none-elf
rustup target add xtensa-esp32s3-none-elf
```

### 3. Install Essential Tools

```bash
# Flash/debug tools
cargo install probe-rs-tools
cargo install cargo-binutils
rustup component add llvm-tools-preview

# For ESP32
cargo install espflash
cargo install cargo-espflash
```

## Project Template

Use `cargo-generate` with the official template:

```bash
cargo install cargo-generate
cargo generate --git https://github.com/rust-embedded/cortex-m-quickstart
```

Or for ESP32:

```bash
cargo generate esp-rs/esp-idf-template cargo
```

## Project Structure

```
my-project/
├── Cargo.toml
├── memory.x              # Memory layout linker script
├── .cargo/
│   └── config.toml       # Cargo configuration
├── .vscode/
│   └── launch.json       # Debug configuration
└── src/
    ├── main.rs           # Entry point
    ├── lib.rs            # Library code
    └── interrupt.rs      # Interrupt handlers (optional)
```

### Cargo.toml Essentials

```toml
[package]
name = "my-embedded-app"
version = "0.1.0"
edition = "2021"

[dependencies]
# HAL for your MCU
stm32f4xx-hal = "0.15"
cortex-m = "0.7"
cortex-m-rt = "0.7"
panic-halt = "0.2"

# Optional: RTOS
embassy = { version = "0.4", features = ["stm32f4"] }

[profile.dev]
debug = true
opt-level = 0

[profile.release]
debug = true
opt-level = "s"  # Optimize for size
lto = true
```

### .cargo/config.toml

```toml
[build]
target = "thumbv7em-none-eabihf"  # Or your target

[target.thumbv7em-none-eabihf]
runner = "probe-rs run --chip STM32F407VGT6"
rustflags = [
  "-C", "link-arg=-Tlink.x",
  "-C", "link-arg=--nmagic",
]
```

### memory.x (Linker Script)

```ld
MEMORY
{
  FLASH : ORIGIN = 0x08000000, LENGTH = 1024K
  RAM : ORIGIN = 0x20000000, LENGTH = 192K
}

_regions = {
  FLASH : { ORIGIN = 0x08000000, LENGTH = 1024K },
  RAM : { ORIGIN = 0x20000000, LENGTH = 192K }
};

STACK_SIZE = 4K;
HEAP_SIZE = 2K;
```

## Your First Program

```rust
#![no_std]
#![no_main]

use cortex_m_rt::entry;
use panic_halt as _;
use stm32f4xx_hal::{pac, prelude::*};

#[entry]
fn main() -> ! {
    // Setup peripherals
    let dp = pac::Peripherals::take().unwrap();
    let rcc = dp.RCC.constrain();
    let clocks = rcc.cfgr.sysclk(84.MHz()).freeze();

    let gpioa = dp.GPIOA.split();
    let mut led = gpioa.pa5.into_push_pull_output();

    loop {
        led.set_high().unwrap();
        cortex_m::asm::delay(8_000_000);
        led.set_low().unwrap();
        cortex_m::asm::delay(8_000_000);
    }
}
```

## Flashing and Debugging

### Using probe-rs

```bash
# Flash
cargo run

# Or manually
probe-rs download --chip STM32F407VGT6 target/thumbv7em-none-eabihf/debug/my-app
probe-rs reset --chip STM32F407VGT6

# Debug with GDB
probe-rs gdb --chip STM32F407VGT6 target/thumbv7em-none-eabihf/debug/my-app
```

### VS Code Debug Configuration

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug (probe-rs)",
      "type": "cppdbg",
      "request": "launch",
      "program": "${workspaceFolder}/target/thumbv7em-none-eabihf/debug/${workspaceFolderBasename}",
      "cwd": "${workspaceFolder}",
      "MIMode": "gdb",
      "miDebuggerServerAddress": "localhost:3333",
      "miDebuggerPath": "gdb-multiarch",
      "setupCommands": [
        { "text": "target remote localhost:3333", "ignoreFailures": false },
        { "text": "monitor reset halt", "ignoreFailures": false }
      ],
      "preLaunchTask": "cargo build"
    }
  ]
}
```

## Common Patterns

### GPIO with Type States

```rust
use stm32f4xx_hal::gpio::{Input, Output, PushPull, PA5};

let gpioa = dp.GPIOA.split();
let mut led: PA5<Output<PushPull>> = gpioa.pa5.into_push_pull_output();
led.set_high().unwrap();
```

### Interrupt Handling

```rust
use cortex_m_rt::interrupt;

#[interrupt]
fn TIM2() {
    // Clear interrupt flag
    unsafe { (*pac::TIM2::ptr()).sr.modify(|_, w| w.uif().clear_bit()) };
    
    // Handle interrupt
}
```

### Async with Embassy

```rust
use embassy_executor::Spawner;
use embassy_stm32::bind_interrupts;

bind_interrupts!(struct Irqs {
    USART2 => embassy_stm32::usart::InterruptHandler<embassy_stm32::peripherals::USART2>;
});

#[embassy_executor::main]
async fn main(spawner: Spawner) {
    let p = embassy_stm32::init(Default::default());
    // Async peripherals available
}
```

## Resources

- [Embedded Rust Book](https://docs.rust-embedded.org/book/)
- [Discovery Book](https://docs.rust-embedded.org/discovery/)
- [Embassy Book](https://embassy.dev/book/)
- [Awesome Embedded Rust](https://github.com/rust-embedded/awesome-embedded-rust)
- [rust-embedded GitHub](https://github.com/rust-embedded)