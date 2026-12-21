---
title: 'Taking an RL walking policy out of its training framework'
description: 'How I ran a Unitree G1 policy in plain MuJoCo + ONNX Runtime from just a policy file and a spec, and what broke it.'
date: 2026-12-15
tags: ['rl', 'sim2sim', 'mujoco', 'onnx']
sample: true
---

> **Sample post.** This shows how a blog post looks on the site. The facts come from the g1-sim2sim README; replace the text with your own write-up.

A policy that only runs inside its training code is hard to trust. Before it goes anywhere near a robot, I wanted it to run from **two files**: `policy.onnx` and `policy_spec.yaml`.

![G1 walking in standalone MuJoCo](/projects/g1-sim2sim/menagerie-runner-poster.jpg)

## 1. Export, then prove the export

The ONNX model was checked against the original policy on 1000 observations:

```python
diff = np.abs(onnx_out - brax_out).max()
assert diff < 1e-4, diff   # measured: 1.3e-6
```

## 2. Put everything else in a spec

Observation layout, action scale, joint order, PD gains and physics settings all live in the spec, so the runner has no hidden constants.

## 3. Break it on purpose

| Condition | Fell? |
|---|---|
| +20 ms action delay | no |
| +40 ms action delay | yes, at 12.5 s |
| 2.0 m/s push | yes, after the third push |

The policy was trained without delay, so 40 ms is enough to make it fall. Training with randomised delay is the next step.
