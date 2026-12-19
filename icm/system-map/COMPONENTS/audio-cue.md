---
type: component
title: Audio Cue
description: Lazy WebAudio context and synthesized three-note finish chime; no external files.
cluster: audio
universe: live
status: verified
verified: 2026-12-19
commit: 29049e7
source: index.html
---

# Audio Cue

A small WebAudio synthesizer that plays a three-note chime when a focus or break
session finishes (`index.html:528-558`), with no audio files or network requests.

## Why this shape

`ensureAudio()` lazily creates/resumes `AudioContext` and is called from a user-gesture
path (`startPause`) and at finish, so browser autoplay policy is respected and missing
AudioContext is silently tolerated (`index.html:531-539`, `index.html:625`).
`playFinishSound()` schedules three sine oscillators with short gain envelopes
(`index.html:540-558`).

## Shape

- `audioCtx` module-scoped lazily created (`index.html:528-530`).
- `ensureAudio()` tries `AudioContext || webkitAudioContext`, resumes suspended context
  (`index.html:531-539`).
- `playFinishSound()` uses notes `[880, 880, 1174.66]`, 0.22s spacing, gain ramp to
  0.25, stops each oscillator (`index.html:540-558`).

## Connected to

- **used by:** [timer-engine](timer-engine.md) — `startPause()` calls `ensureAudio()`
  (`index.html:625`), `finish()` calls `playFinishSound()` (`index.html:661`).
- **looks-like-but-is-not:** no audio element, no file asset, no UI control.

## If you change this

- **Hits:** [timer-engine](timer-engine.md) finish path if you rename/remove
  functions; browser autoplay behavior; validation `AUDIO-01`; `DEPENDENCIES.md`
  external WebAudio surface.
- **Does not hit:** [persistence](persistence.md), [todo-list](todo-list.md),
  [toast](toast.md), layout/CSS in [ui-shell](ui-shell.md).

## Surfaces

| Surface | Role |
|---|---|
| `window.AudioContext` / `webkitAudioContext` | browser capability |
| `startPause`, `finish` callers | sole call sites |

## See

- Source: `index.html:528-558`, `index.html:625`, `index.html:661`
