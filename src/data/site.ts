// Site content. The components read everything from here.

export const profile = {
  name: 'Pranav',
  role: 'Robotics Software Engineer',
  location: 'Chennai, India',
  descriptors: ['robotics', 'software', 'engineer'], // [] hides the line
  tagline: 'Building the robots science fiction promised us.',
  // bio paragraphs may contain HTML (links, line breaks)
  bio: [
    "I'm currently interning at <a href='https://www.vanarrobots.com/' target='_blank' rel='noopener'>Vanar Robots</a>, working on robot learning for humanoid manipulation.<br>I love seeing robots move with the code I write.",
    "I also read classics, strength train and game. Big on sci-fi, Interstellar tops my list but Iron Man was where it all started.",
  ],
  // grouped skills: one row per group in the hero
  skills: [
    { group: 'robotics', items: ['ROS 2', 'ros2_control', 'MoveIt 2', 'Nav2', 'Gazebo', 'MuJoCo'] },
    { group: 'learning', items: ['PyTorch', 'Imitation Learning (ACT)', 'RL (PPO)', 'ONNX Runtime'] },
    { group: 'perception', items: ['OpenCV', 'YOLOv8 + TensorRT', 'EKF', 'Motion Planning (A*)'] },
    { group: 'tools', items: ['C++', 'Python', 'NVIDIA Jetson', 'Docker', 'Linux', 'GitHub Actions'] },
  ],
  photo: '/photo-crop.jpg', // '' shows initials instead
  resumeUrl: '/Pranav_Resume.pdf', // '' hides the resume button
};

export const socials = {
  email: 'pranavrobotics.eng@gmail.com',
  github: 'https://github.com/ppranav04',
  linkedin: 'https://www.linkedin.com/in/ppranav04',
  x: 'https://x.com/ppranav02',
};

// Media files live in public/projects/<project>/; the first item is shown first.
export type Media = {
  type: 'image' | 'video';
  src: string;
  alt: string;
  poster?: string; // still frame shown before the video loads
  position?: string; // CSS object-position, e.g. '50% 20%'
  fit?: 'cover' | 'contain'; // 'contain' shows the whole image without cropping
  label?: string; // corner tag, e.g. 'simulation'
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  repo?: string;
  demo?: string;
  featured?: boolean;
  status?: string[]; // e.g. 'in progress', shown above the title
  note?: string; // italic line under the description
  media?: Media[];
};

export const projects: Project[] = [
  {
    title: 'SO-101 Manipulation Stack',
    description:
      'A ROS 2 stack for LeRobot\'s SO-101 arm, built towards camera-guided pick-and-place.\nI developed a C++ ros2_control driver for the arm\'s servo bus and set up MoveIt 2 on top, so the same controllers and motion planning run on mock hardware, in Gazebo and on the real arm.\nNext: a closed-form IK plugin, hand-eye calibration and RGB pick-and-place.',
    tech: ['C++', 'ROS 2 Jazzy', 'ros2_control', 'MoveIt 2', 'Gazebo Harmonic', 'Docker', 'GitHub Actions'],
    repo: 'https://github.com/ppranav04/so101_manipulation_stack',
    status: ['in progress'],
    featured: true,
    media: [
      {
        type: 'video',
        src: '/projects/so101-stack/demo.mp4',
        poster: '/projects/so101-stack/demo-poster.jpg',
        alt: 'The real SO-101 arm, Gazebo and RViz running the same trajectory, sped up 2x',
      },
      {
        type: 'image',
        src: '/projects/so101-stack/rviz.jpg',
        fit: 'contain',
        alt: 'SO-101 robot model in RViz',
        label: 'simulation',
      },
    ],
  },
  {
    title: 'SO-101 Teleoperation',
    description:
      'Joystick and leader-follower teleoperation for LeRobot\'s SO-101 arms.\nI developed both modes directly on the Feetech servo SDK instead of using LeRobot\'s teleop: servo register reads and writes, leader-to-follower position mapping, joint limits and the control loop. Both run on the real arms.\nI also profiled both loops and found the serial bus, not Python, sets their speed.',
    tech: ['Python', 'Feetech servo SDK', 'pygame', 'Serial bus servos'],
    repo: 'https://github.com/ppranav04/so101-teleop',
    media: [
      {
        type: 'video',
        src: '/projects/bt-101/leader-follower.mp4',
        poster: '/projects/bt-101/leader-follower-poster.jpg',
        alt: 'Leader-follower teleoperation of the SO-101 arm pair',
      },
      {
        type: 'video',
        src: '/projects/bt-101/joystick.mp4',
        poster: '/projects/bt-101/joystick-poster.jpg',
        alt: 'Joystick teleoperation of the SO-101 arm',
      },
    ],
  },
  {
    title: 'G1 Sim-to-Sim: Humanoid RL Policy Deployment',
    description:
      'A Unitree G1 walking policy taken out of its training framework and run in plain MuJoCo + ONNX Runtime from just a policy file and a spec.\nI trained it with PPO on MuJoCo Playground\'s existing G1 joystick task (default rewards), then developed the deployment side: a verified ONNX export, the spec and a standalone runner.\nIn stress tests it kept walking through 1 m/s pushes and a 20 ms action delay, but fell at 40 ms.',

    tech: ['Python', 'MuJoCo', 'ONNX Runtime', 'PPO', 'JAX / Brax', 'MuJoCo Playground'],
    repo: 'https://github.com/ppranav04/g1-sim2sim',
    media: [
      {
        type: 'video',
        src: '/projects/g1-sim2sim/menagerie-runner.mp4',
        poster: '/projects/g1-sim2sim/menagerie-runner-poster.jpg',
        alt: 'The MuJoCo Menagerie G1 walking in standalone MuJoCo, driven only by policy.onnx and the spec',
        label: 'simulation',
      },
      {
        type: 'video',
        src: '/projects/g1-sim2sim/training-rollout.mp4',
        poster: '/projects/g1-sim2sim/training-rollout-poster.jpg',
        alt: 'The same policy walking in the MuJoCo Playground training environment',
        label: 'simulation',
      },
    ],
  },
  {
    title: 'Factory AMR: Task Dispatch & Autonomous Navigation',
    description:
      'A robot that autonomously collects full bins from CNC machines in a simulated factory and delivers them to storage, avoiding a moving cart.\nI developed the pickup dispatcher and station simulation, and configured Nav2 for autonomous navigation on a TurtleBot3.',
    tech: ['ROS 2 Jazzy', 'Nav2', 'Gazebo Harmonic', 'slam_toolbox', 'Python', 'Docker'],
    repo: 'https://github.com/ppranav04/turtlebot3_factory_nav',
    demo: 'https://youtu.be/DCC3VNYN0Us',
    media: [
      {
        type: 'video',
        src: '/projects/factory-nav/demo.mp4',
        poster: '/projects/factory-nav/demo-poster.jpg',
        alt: 'Gazebo and RViz side by side: the TurtleBot3 collects bins from the CNC machines and delivers them to the storage deck, sped up 3x',
        label: 'simulation',
      },
      {
        type: 'image',
        src: '/projects/factory-nav/layout.jpg',
        fit: 'contain',
        alt: 'Top view of the Gazebo factory floor: dock, four CNC machines with coloured bins, central rack, storage deck and a moving pallet cart',
        label: 'simulation',
      },
    ],
  },
  {
    title: 'Robotics Algorithms from Scratch',
    description:
      'A study of state estimation, SLAM, planning and control, implementing each algorithm in Python and C++.\nState estimation: EKF (done), UKF (in progress).',
    tech: ['Python', 'C++17', 'Eigen', 'CMake'],
    repo: 'https://github.com/ppranav04/robotics-algorithms',
    media: [
      {
        type: 'video',
        src: '/projects/robotics-algorithms/ekf-run.mp4',
        poster: '/projects/robotics-algorithms/ekf-run-poster.jpg',
        alt: 'EKF estimate (red) tracking ground truth (blue) around an 80 s loop while dead reckoning (grey) drifts away',
      },
      {
        type: 'image',
        src: '/projects/robotics-algorithms/ekf-evaluation.jpg',
        alt: 'EKF vs dead-reckoning position error over 80 s: EKF RMSE 0.43 m vs 2.23 m',
      },
      {
        type: 'image',
        src: '/projects/robotics-algorithms/ekf-cpp.jpg',
        alt: 'C++17/Eigen EKF port run on the same landmark scenario',
      },
    ],
  },
  {
    title: 'SCARA Path Planner',
    description:
      'My bachelor thesis at the Indira Gandhi Centre for Atomic Research.\nI developed a full path planner that builds a visibility graph around known obstacles and searches it with A* for the shortest collision-free path for a SCARA arm, and validated it on a real 1:1 test rig, with tracking error within the ±2 mm tolerance.\nBenchmarked against Dijkstra, it found the same optimal paths, with 48% less compute time at 10 obstacles.',
    tech: ['Codesys (ST / CFC / LD)', 'Visibility Graph', 'A*', 'Path Planning'],
    note: 'Ran on real hardware. The animation only illustrates the method; rig footage can\'t be shared publicly but is available on request.',
    media: [
      {
        type: 'video',
        src: '/projects/scara/planner.mp4',
        poster: '/projects/scara/planner-poster.jpg',
        alt: 'Illustration of the planner: a visibility graph is built around obstacles in a SCARA workspace, A* finds the shortest collision-free path, and the arm follows it',
        label: 'illustration',
      },
      {
        type: 'image',
        src: '/projects/scara/astar-vs-dijkstra.jpg',
        alt: 'Compute time vs obstacle count: A* takes 457 ms vs 878.9 ms for Dijkstra at 10 obstacles, with identical path lengths',
      },
    ],
  },
  {
    title: 'Agrirover: Tomato-Harvesting Mobile Manipulator',
    description:
      'A ROS 2 mobile manipulator that detects ripe tomatoes with a camera and moves its arm to pick them.\nI led perception and manipulation in a team of three: YOLOv8 detection on a Jetson Orin Nano, 3D localisation from RealSense depth, and the inverse kinematics and servo control that move the arm to the fruit.\nThe detector reaches an F1 score of 0.91–0.92 and runs in under 10 ms per frame with TensorRT.',
    tech: ['ROS 2', 'YOLOv8', 'Jetson Orin Nano', 'RealSense D435', 'Arduino'],
    repo: 'https://github.com/ppranav04/agrirover',
    media: [
      {
        type: 'video',
        src: '/projects/agrirover/demo.mp4',
        poster: '/projects/agrirover/demo-poster.jpg',
        alt: 'Agrirover detecting a tomato and moving the arm to pick it',
      },
      {
        type: 'image',
        src: '/projects/agrirover/arm.jpg',
        alt: 'The 5-DOF Agrirover arm with RealSense camera and TPU gripper',
        position: '50% 30%',
      },
      {
        type: 'image',
        src: '/projects/agrirover/detection.jpg',
        alt: 'Live YOLOv8 tomato detection window at 28 FPS',
      },
    ],
  },
  {
    title: 'Biomimetic Hand',
    description:
      'A 3D-printed humanoid hand that copies your finger movements from the muscle signals in your forearm. I developed the signal processing that turns muscle activity into gestures.',
    tech: ['C++', 'Arduino', 'EMG', 'InMoov'],
    repo: 'https://github.com/ppranav04/biomimetic_hand',
    media: [
      {
        type: 'image',
        src: '/projects/biomimetic-hand/hand.jpg',
        alt: 'InMoov hand wired to an Arduino, mirroring an open human hand via EMG electrodes',
      },
    ],
  },
  {
    title: 'RealSense Room SLAM',
    description:
      'A 3D map of a room built with an Intel RealSense depth camera and RTAB-Map on ROS 2.',
    tech: ['ROS 2', 'RTAB-Map', 'RealSense D435', 'RViz2'],
    repo: 'https://github.com/ppranav04/realsense-d435-room-slam',
    media: [
      {
        type: 'image',
        src: '/projects/room-slam/pointcloud.jpg',
        alt: 'RTAB-Map 3D point cloud of a room with the camera trajectory in RViz2',
        position: '55% 50%',
      },
      {
        type: 'image',
        src: '/projects/room-slam/trajectory.jpg',
        alt: 'Another view of the room point-cloud map',
        position: '55% 50%',
      },
    ],
  },
];

export type Entry = {
  title: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: Entry[] = [
  {
    title: 'Robot Learning Infrastructure Intern',
    org: 'Vanar Robots, Mumbai (remote)',
    period: 'Dec 2026 — Present',
    points: ['Working on robot learning for humanoid manipulation.'],
  },
  {
    title: 'Bachelor Thesis Intern',
    org: 'Indira Gandhi Centre for Atomic Research (IGCAR), Kalpakkam',
    period: 'Jan 2026 — Apr 2026',
    points: [
      'Implemented a visibility graph + A* path planner for a SCARA manipulator, running natively on the PLC motion controller and validated in real time on a 1:1 hardware test rig.',
      "Benchmarked A* against Dijkstra across 1–10 obstacles: identical optimal path lengths, with A*'s compute-time advantage growing to 48% at 10 obstacles.",
    ],
  },
  {
    title: 'IoT Engineer Intern',
    org: 'Zoho Corporation, Chennai',
    period: 'Sep 2024 — Feb 2025',
    points: [
      'Built an ESP32 air-quality monitor in embedded C++ reading 3 gas sensors, converting raw ADC readings to ppm through power-law calibration curves derived from the datasheets.',
      'Delivered a working prototype at ₹10k per unit against ₹20k–40k for commercial monitors, with OTA updates and alerts through Zoho Cliq and Mail.',
    ],
  },
  {
    title: 'Intern Trainee',
    org: 'Indira Gandhi Centre for Atomic Research (IGCAR), Kalpakkam',
    period: 'Jun 2024 — Jul 2024',
    points: [
      'Developed a Python simulation of damped-least-squares inverse kinematics for a SCARA, with speed-based time interpolation to cap joint velocities and remove step changes that would trip the motors.',
      'Built an obstacle-avoidance planner with an interactive Pygame simulator, later extended into the multi-obstacle thesis planner.',
    ],
  },
];

export const education: Entry[] = [
  {
    title: 'B.Tech. in Mechatronics and Automation',
    org: 'VIT Chennai',
    period: '2022 — 2026',
    points: [
      'Coursework: Machine Vision, Artificial Intelligence, Control Systems, Industrial Robotics, Probability and Statistics, Linear Algebra, Differential Equations, C++, Python.',
    ],
  },
];
