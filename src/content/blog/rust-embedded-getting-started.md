---
title: 'Getting Started with Rust on Embedded Systems'
date: '2024-01-15'
updated: '2024-01-20'
tags: ['rust', 'embedded', 'programming']
description: 'A comprehensive guide to setting up Rust for embedded development, covering toolchain installation, target specification, and your first blinky program.'
draft: false
cover: '/images/rust-embedded-cover.jpg'
---

# Getting Started with Rust on Embedded Systems

Rust has been gaining significant traction in the embedded systems world, and for good reason. Its memory safety guarantees without a garbage collector make it an excellent choice for resource-constrained devices.

## Why Rust for Embedded?

Traditional embedded development has been dominated by C and C++. While these languages offer fine-grained control, they also come with significant risks:

- **Memory safety issues**: Buffer overflows, use-after-free, double-free
- **Undefined behavior**: Subtle bugs that manifest differently across platforms
- **Concurrency challenges**: Data races in multi-threaded/RTOS environments

Rust addresses these through its ownership model and borrow checker, catching entire classes of bugs at compile time.

## Setting Up the Toolchain

First, install Rust and the embedded targets:

```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Add embedded targets
rustup target add thumbv7em-none-eabihf  # Cortex-M4/M7
rustup target add thumbv6m-none-eabi    # Cortex-M0/M1
rustup target add riscv32imc-unknown-none-elf  # RISC-V

# Install useful tools
cargo install cargo-binutils
cargo install probe-rs-tools  # For flashing/debugging
```

## Project Structure

A typical embedded Rust project looks like this:

```
my-embedded-project/
├── Cargo.toml
├── memory.x
├── .cargo/
│   └── config.toml
└── src/
    ├── main.rs
    └── lib.rs
```

## Your First Blinky

Let's create a simple LED blink program for an STM32F4 (Cortex-M4):

```rust
#![no_std]
#![no_main]

use cortex_m_rt::entry;
use panic_halt as _;
use stm32f4xx_hal::{pac, prelude::*};

#[entry]
fn main() -> ! {
    let dp = pac::Peripherals::take().unwrap();
    let rcc = dp.RCC.constrain();
    let clocks = rcc.cfgr.sysclk(84.MHz()).freeze();

    let gpioa = dp.GPIOA.split();
    let mut led = gpioa.pa5.into_push_pull_output();

    loop {
        led.set_high().unwrap();
        cortex_m::asm::delay(8_000_000);  // ~100ms at 84MHz
        led.set_low().unwrap();
        cortex_m::asm::delay(8_000_000);
    }
}
```

## Key Differences from Standard Rust

| Aspect | Standard Rust | Embedded Rust |
|--------|---------------|---------------|
| Standard library | ✓ Available | ✗ `#![no_std]` |
| Panic handler | Built-in | Must provide |
| Entry point | `fn main()` | `#[entry] fn main()` |
| Allocation | Global allocator | Optional, custom |
| Testing | `cargo test` | Target-specific |

## Next Steps

- Explore `embassy` for async embedded programming
- Learn about `probe-rs` for flashing and debugging
- Check out `defmt` for efficient logging
- Read the [Embedded Rust Book](https://docs.rust-embedded.org/book/)

The ecosystem is maturing rapidly. Happy hacking!