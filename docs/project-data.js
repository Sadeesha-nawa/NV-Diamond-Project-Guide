/* Edit this project record, commit to main, and GitHub Pages republishes the guide. */
window.NV_PROJECT = {
  schemaVersion: 1,
  title: 'NV-Diamond Project',
  reviewedAt: '2026-12-02',
  controlEvidenceDate: '2026-10-13',
  stage: 'Control preparation verified offline',
  summary: 'Building an ensemble NV-diamond ODMR experiment by bringing optical excitation, microwave delivery, fluorescence detection and magnetic-field control into one documented setup.',
  statusBasis: 'The control results below are supported by saved offline exercises and validation notes. RF, optics, detection and magnet progress await a current update from their owners. No physical ODMR dataset is documented in this guide.',
  repository: 'https://github.com/Sadeesha-nawa/NV-Diamond-Project-Guide',
  website: 'https://sadeesha-nawa.github.io/NV-Diamond-Project-Guide/',
  team: [
    {name: 'Sadeesha', role: 'Control, lock-in, chopping, sequencing and acquisition'},
    {name: 'Yao', role: 'Microwave source, RF gating, amplifier and antenna'},
    {name: 'Grant', role: 'Detection, magnet, physics prediction and coordination'}
  ],
  workstreams: [
    {id: 'lockin', title: 'Lock-in and analysis', owner: 'Sadeesha', status: 'Offline verified', kind: 'verified', evidence: 'Five synthetic amplitude points, a synthetic baseline trace and the phase-alignment exercise are saved.', next: 'Calibrate real loopback amplitude and phase; record 60 s with a terminated input.', link: 'evidence.html#lock-in', linkLabel: 'Validation record'},
    {id: 'chopping', title: 'Chopping circuit', owner: 'Sadeesha', status: 'Draft + model', kind: 'draft', evidence: 'A comparator schematic and parts list are drafted. The centered model gives 50% duty; a +50 mV shift gives 48.21%.', next: 'Review and build the circuit; measure duty, levels, rise time and delay under the actual load.', link: 'assets/chopping-schematic.svg', linkLabel: 'Draft schematic'},
    {id: 'sequencer', title: 'Red Pitaya pulse sequencing', owner: 'Sadeesha', status: 'Logic verified', kind: 'verified', evidence: 'Generated Verilog matched the Python trace for 8, 48 and 80 ns microwave gates, repeated loops and reset.', next: 'Implement the Red Pitaya wrapper, E1 pins and clock/reset; close timing and verify physical outputs.', link: 'assets/sequence.svg', linkLabel: 'Generated sequence'},
    {id: 'acquisition', title: 'Acquisition software', owner: 'Sadeesha', status: 'Offline verified', kind: 'verified', evidence: 'The saved simulated scan has 126 frequency points and 630 raw readings. Failure handling preserves partial data.', next: 'Validate the PyRPL adapter and real microwave backend; integrate measured acquisition.', link: 'assets/scan.svg', linkLabel: 'Simulated scan'},
    {id: 'rf', title: 'Microwave source and antenna', owner: 'Yao', status: 'Awaiting team update', kind: 'unreported', evidence: 'The task plan specifies ADF4351 bring-up, antenna simulation / PCB review and an amplifier shortlist. Completion has not been reported in this guide.', next: 'Add source measurements, antenna simulation or measured S11, selected parts and RF-gating decision.', link: '', linkLabel: ''},
    {id: 'physics', title: 'Optics, detection and magnetic field', owner: 'Grant / optics owner TBD', status: 'Awaiting team update', kind: 'unreported', evidence: 'The plan specifies LED / BPW34 / TIA detection, an adjustable magnet, Hall calibration and the sample prediction. Current bench evidence has not been supplied here.', next: 'Add the optical layout, detection/noise results, measured field curve and confirmed sample details.', link: '', linkLabel: ''}
  ],
  decisions: [
    {status: 'Decided', title: 'Sequence directly on Red Pitaya', detail: 'The Red Pitaya FPGA and E1 digital I/O provide the pulse gates. No separate sequencer board is part of this architecture.'},
    {status: 'Constraint', title: 'Separate FPGA images', detail: 'The prepared standalone sequencer and PyRPL designs use different images. A combined design is needed only if concurrent operation is required.'},
    {status: 'Open', title: 'Choose the microwave gate', detail: 'Confirm accessible PDBRF control, voltage, polarity and RF response; otherwise choose an external RF switch.'},
    {status: 'Open', title: 'Confirm the optical layout', detail: 'Choose excitation / collection optics, filtering, working distance and ownership with antenna clearance in mind.'},
    {status: 'Open', title: 'Define fast pulsed readout', detail: 'Select a suitable detector and acquisition path. A 304 ns gate does not establish 304 ns-resolved measurement through the prototype TIA or 10 Hz lock-in.'}
  ],
  milestones: [
    {date: '2026-09-30', title: 'Prototype task plan', detail: 'Shared parameters, team responsibilities and initial verification targets were recorded.'},
    {date: '2026-10-13', title: 'Offline control exercises recorded', detail: 'Lock-in, chopping, sequencing and the 126-point simulated scan ran. The expanded local suite reported ten passing checks.'},
    {date: '2026-12-02', title: 'Red Pitaya architecture and project guide', detail: 'Red Pitaya-only sequencing was confirmed. The interactive guide brings the setup, interfaces, recorded evidence and open decisions together.'}
  ],
  signals: [
    {name: 'LOCKIN_REF', from: 'Red Pitaya OUT1', to: 'Chopping comparator', value: '1 kHz sine; 0.9 V amplitude setting', mode: 'PyRPL / chopping', status: 'Actual amplitude, load and offset pending'},
    {name: 'CHOP_TTL', from: 'Comparator output', to: 'LED switching input or RF gate, by mode', value: 'Nominal 0/3.3 V; 49–51% duty', mode: 'Detection test / CW', status: 'Levels, polarity, load and delays pending'},
    {name: 'LOCKIN_IN', from: 'Photodiode TIA', to: 'Red Pitaya IN1', value: 'Target within ±1 V in LV mode', mode: 'PyRPL', status: 'Offset, amplitude and clipping pending'},
    {name: 'LOCKIN_X', from: 'PyRPL IQ0 sampler', to: 'Python acquisition', value: '1 kHz demodulation; requested 10 Hz filter', mode: 'PyRPL', status: 'Hardware gain / phase calibration pending'},
    {name: 'LASER_EN', from: 'Red Pitaya E1 sequencer', to: 'Reviewed light-driver input', value: 'Nominal 0/3.3 V logic', mode: 'Pulsed', status: 'Pin, polarity, levels and source speed pending'},
    {name: 'MW_GATE', from: 'Red Pitaya E1 sequencer', to: 'Reviewed microwave gate', value: '48 ns example = 6 clock ticks', mode: 'Pulsed', status: 'Logic simulated; physical timing pending'},
    {name: 'READOUT_GATE', from: 'Red Pitaya E1 sequencer', to: 'Fast acquisition interface TBD', value: '304 ns example = 38 clock ticks', mode: 'Pulsed', status: 'Acquisition mechanism and pin pending'},
    {name: 'SYNC', from: 'Red Pitaya E1 sequencer', to: 'Scope / integration', value: 'One 8 ns tick per loop in the draft', mode: 'Pulsed', status: 'Width is an assumption; physical interface pending'}
  ]
};
