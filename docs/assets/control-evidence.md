# Control preparation evidence

Offline validation on 13 October 2026. Documentation reviewed on 2 December 2026. See the [bench evidence](../evidence.html#lock-in) for the Red Pitaya and PyRPL observations from 29 November.

This record covers October software validation and design preparation. Physical ODMR, terminated-input noise, comparator performance, E1 pin assignments and physical sequencing still require bench evidence.

## Lock-in

Five synthetic input amplitudes (1, 3, 10, 30 and 100 mV peak) were processed by an ideal normalized demodulator. The fitted slope was 1.00007885 with R-squared 0.9999996868. The phase exercise gave near-zero X at 90 degrees relative phase and approximately 10 mV for an aligned 10 mV peak input.

A synthetic 60-second baseline contains 6000 samples. Its approximately 57.1 microvolt standard deviation describes the arbitrary filtered noise example, not Red Pitaya hardware noise. Filtered samples are correlated.

## Chopping

The earlier ideal model uses an AC-coupled sine biased at 1.65 V and an ideal hysteretic comparator. A centered threshold gives 50% duty; a +50 mV threshold shift gives approximately 48.21%. The model assumes 6 mV total hysteresis and ideal output switching. Real output levels, rise time, delay, loading and startup behavior remain unmeasured. See the [LM311P first-light draft](lm311p-schematic.svg) for the current circuit design.

## Sequencer

The 125 MHz design uses 8 ns ticks. The assigned example has a 48 ns microwave gate (6 ticks) and a 304 ns readout gate (38 ticks). The full preparation example lasts 8048 ns; changing the microwave width to 80 ns makes it 8080 ns.

Icarus Verilog compiled and simulated 8, 48 and 80 ns microwave cases. Python and HDL outputs agreed on every tick across three loops; reset and restart checks passed. Initialization, dark interval, read-laser, idle, zero readout delay and one-tick SYNC are preparation assumptions.

Architecture update: sequencing runs directly on Red Pitaya E1 digital I/O. The prepared standalone sequencer and PyRPL use separate FPGA images. Board-specific implementation and physical verification remain pending.

## Acquisition

Saved run: `20261013T153242-899114Z`.

- Range: 2750-3000 MHz inclusive, in 2 MHz steps.
- 126 frequency points and 5 readings per point: 630 raw readings.
- Raw and averaged CSV files, metadata and a plot were saved.
- The approximately 1% dips at 2820 and 2920 MHz are arbitrary software fixtures, not a diamond prediction or measurement.
- Simulated waits were skipped; no settling dynamics were modeled.
- The scan does not acquire the sequencer's 304 ns pulsed readout window.

The expanded local suite reported 10 passing tests, covering timing, phase/gain, comparator behavior, saved scan data, failure propagation, partial-data persistence and rejection of mixed simulated/measured inputs.

## Source basis

This record summarizes the project's saved control preparation results, validation notes and progress review, plus the user's Red Pitaya-only architecture decision. The original research-code repository remains separate and private. RF, optics, detection and magnetic-field completion require a current update and supporting evidence from their owners.
