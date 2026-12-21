---
title: 'A ros2_control driver for hobby servos'
description: 'Running the same controllers on mock hardware, Gazebo and a real SO-101 arm, and measuring the loop.'
date: 2026-11-20
tags: ['ros2', 'ros2_control', 'c++']
sample: true
---

> **Sample post.** A second placeholder so the list has more than one entry. Replace it with your own post.

The goal was simple: one set of controllers, three backends (mock, Gazebo and the real arm), switched with a single launch argument.

```bash
ros2 launch so101_bringup bringup.launch.py hw:=real
```

The driver reads all six servos in one SYNC READ and holds a 100 Hz loop.
