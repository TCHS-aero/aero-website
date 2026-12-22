// for u guys who are looking at this file, i've added a TDR optional thing for the TDR link at the bottom of the page
// it can be put anywhere and renderes the same, but the link of the first provided TDR parameter will be the one that renders

import design1 from '../assets/uploads/our-journey/drone mechanism.png';
import design2 from '../assets/uploads/our-journey/3d modle drone.png';
import design3 from '../assets/uploads/our-journey/designing.jpg';
import design4 from '../assets/uploads/our-journey/bracket-cad.png';

import wiring from '../assets/uploads/our-journey/build 1/wiring.JPG';
import threeD_print from '../assets/uploads/our-journey/build 1/3d print cad.JPG';
import battery_holder from '../assets/uploads/our-journey/build 1/battery holder.JPG';
import motor_holder from '../assets/uploads/our-journey/build 1/motor holder.JPG';
import soldering from '../assets/uploads/our-journey/build 1/soldering.JPG';
import wiring_2 from '../assets/uploads/our-journey/build 1/wiring_2.JPG';

import battery_pack from '../assets/uploads/our-journey/build 2/battery-pack.JPG';
import drone_assemble from '../assets/uploads/our-journey/build 2/drone-assembleStage.JPG';
import motor_assemble from '../assets/uploads/our-journey/build 2/motor-assemble.JPG';
import motor_assembled from '../assets/uploads/our-journey/build 2/motor_assembled.JPG';

import test_map from '../assets/uploads/our-journey/test-laps.png';
import test_ppl from '../assets/uploads/our-journey/test_ppl.JPG';
import test from '../assets/uploads/our-journey/test.JPG';

// ── journey data ──────────────────────────────────────────────────────────────
export interface journeyPhase {
  title:   string;
  image:   any[];
  video?: string | null;
  alt:     string;
  body:    string[];
  TDR?: string;
}

export const JOURNEY: journeyPhase[] = [
  {
    title: 'Design',
    image: [design1,design2,design3,design4],
    alt:   'Team members gathered around CAD models on a laptop during the design phase',
    body: [
      'Before a single part is cut, the team defines the mission requirements from the SUAS rulebook: payload mass, minimum flight time, waypoint accuracy, and the imagery the drone must capture.',
      'From those targets, we run trade studies comparing airframe layouts, motor and propeller combinations, and battery chemistries. The winning configuration is then modeled in full 3D CAD, with every bracket and wire run included, so weight and center-of-gravity problems surface on screen instead of on the flight line.',
    ],
  },
  {
    title: 'Build 1',
    image: [threeD_print,battery_holder,motor_holder, wiring,soldering,wiring_2],
    alt:   'Student soldering the electronics harness for the first prototype on a workbench',
    body: [
      'Build 1 is where the theory meets reality.',
      'To start building the drone, the team 3D-printed CAD models of clamps, motor mounts, leg mounts, and leg TPU covers. Then they wired the electrical systems independently, made the payload sacks, drilled holes, and cut the carbon fiber plates for the drone.',
    ],
  },
  {
    title: 'Build 2',
    image: [battery_pack,drone_assemble,motor_assemble,motor_assembled],
    alt:   '',
    body: [
      'Once the team had printed all the essential components, it was time to assemble them.',
      'The team first screwed on the mounts to connect the arms to the motors. They also clamped the two carbon fiber plates together and screwed on the latches to the clamps. They screwed the leg mounts to the plates as well and attached the leg covers. For the electronics, the team screwed them to the plates, made battery mounts, and screwed them to the plates. They used zip ties to secure them. Then they wired all the electronics together. For the motors, the team made custom prop mounts to attach the props to the motors.',
    ],
  },
  {
    title: 'Flight Testing',
    image: [test_map,test_ppl,test],
    video: '/uploads/flight_test_video.mp4',
    alt:   '',
    body: [
      'After the drone was fully built, it was time to test!',
      'Flight testing began with a successful 1-mile flight, proving the airframe and power systems were fundamentally sound. Subsequent sessions surfaced the challenges that only real-world conditions can reveal — an unexpected wind gust draining the battery mid-flight, and a series of motor and propeller checks that exposed how critical prop inspection is before every single flight.',
      'The team documented and corrected each setback. By the final sessions, the pre-flight checklists had been tightened, and the crew had built the kind of operational discipline that separates a hobby build from a competition aircraft. The knowledge gained in the field directly shaped every decision made going into the final build before the competition began.',
    ],
  },
  {
    title: 'Final Remarks',
    image: '',
    video: '',
    alt:   '',
    TDR: "https://drive.google.com/file/d/1ahb9fLzHACZlcKnuxrZnAGDCPdWZIBH-/view?usp=sharing",
    body: [
      'As the season approached its end, the team ran into several faults after registration.',
      'The drone crashed, and despite their fixes, the team grew unsure about whether they were ready to compete. Grounded in uncertainty, they decided to withdraw from the competition altogether and focus on their plans for the next build cycle.',
      'The team learned from every failure and setback. They will continue to put in the effort to overcome their previous mistakes and design never-before-seen solutions to their problems. While this may mark the end of this season’s attempt, the next one will fly ever farther.',
    ],
  },
];

