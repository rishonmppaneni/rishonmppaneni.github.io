export const metadata = {
  title: 'Resume | Rishon Valleru Muppaneni',
  description:
    'Education, honors, research, engineering experience, leadership, and technical skills — Rishon Valleru Muppaneni’s resume.',
};

interface ResumeEntry {
  title?: string;
  meta?: string;
  bullets?: string[];
}

interface ResumeSection {
  title: string;
  entries: ResumeEntry[];
}

const sections: ResumeSection[] = [
  {
    title: 'EDUCATION AND ACADEMIC PREPARATION',
    entries: [
      {
        title: 'Irvington High School, Fremont, CA',
        meta: 'Expected graduation 2028 · Grade 11 | Unweighted 3.88',
        bullets: [
          'Relevant coursework: AP Calculus BC, AP Physics 1, AP Physics 2, AP Computer Science A, Spanish 4',
          'Math Mentor for precalculus and AP Calculus in a teacher-led mentoring network',
        ],
      },
    ],
  },
  {
    title: 'HONORS AND AWARDS',
    entries: [
      {
        bullets: [
          'Alameda County Science & Engineering Fair: 2nd place in Bioinformatics and Computational Biology (MRI classification, 2026); 2nd place in Embedded Systems (EyeWheels, 2025)',
          'American Mathematics Competitions: AMC 10A, 135/150; AMC 10B, 135/150 (2025)',
          'Congressional Award, 2026',
        ],
      },
    ],
  },
  {
    title: 'RESEARCH AND TECHNICAL PROJECTS',
    entries: [
      {
        title: 'EEG-Based Intent Detection for Non-Verbal Children — Researcher',
        meta: '2026–Present · Mentor: Atul Dubey',
        bullets: [
          'Building a dashboard and ML model to infer basic intentions from consumer EEG headsets; switched from the Mindwave Mobile 2 to the Mino Link after unreliable data capture',
          'Next steps: consented data collection, model training (target 75%+ accuracy), and an enclosure; competing at ACSEF 2027',
        ],
      },
      {
        title: 'Alzheimer’s Early Detection from MRI — Independent Researcher',
        meta: '2025–2026 · Mentor: Shashank Mishra',
        bullets: [
          'Trained a MobileNetV2 transfer-learning model to classify MRI slices into four dementia stages using a public Kaggle dataset; addressed class imbalance with focal loss, class weighting, and threshold calibration',
          'Reported class-specific AUCs of 0.971 for the non-demented category and 0.939 for very mild dementia; analyzed classification errors using a confusion matrix',
          'Co/sole authored paper “Leakage-Aware Evaluation of an Imbalance-Robust MobileNetV2 Framework for Dementia Stage Classification from OASIS MRI Slices;” accepted, IEEE ISASF2026 Conference, November 2026.',
        ],
      },
      {
        title: 'AI-Powered Medical Wearable and VITALIS Framework — Researcher and Coauthor',
        meta: '2024–2026 · Robolabs | Team of 8',
        bullets: [
          'Contributed to an AI wearable that monitors vital signs in older adults and chronically ill patients and escalates emergencies to caregivers, clinicians, and emergency services',
          'Helped define technical specifications and develop a prototype model for U.S. Provisional Patent Application No. 63/887,594',
          'Coauthored paper “VITALIS: A Patient-Owned Agentic Framework for Emergency Detection and Governed Clinical Disclosure,” Youth Innovation Journal, Summer 2026',
        ],
      },
      {
        title: 'EyeWheels: Smart Stick with Vision for Independent Mobility — Researcher',
        meta: '2024–2025 · Mentor: Atul Dubey',
        bullets: [
          'Built a camera-equipped robotic prototype with a mounted white cane that detects obstacles, combining object detection, spoken scene descriptions, and navigation commands for visually impaired users',
          'Fine-tuned a pretrained YOLOv11s model on a public Kaggle dataset and deployed it on a Raspberry Pi; 2nd Place, ACSEF 2025',
        ],
      },
    ],
  },
  {
    title: 'ENGINEERING EXPERIENCE',
    entries: [
      {
        title: 'Assistive Devices for Nonspeaking Children — Designer and Builder',
        meta: '2026–Present · Mentor: Jithin T. J. (Trainee/Student)',
        bullets: [
          'Developing a handheld communication device with an ESP32-S3, nine record-and-play messages, and a rechargeable battery; designed and ordered the printed circuit board',
          'Currently working on making an app where the physical card game can be played to increase accessibility to neurodivergent children globally',
        ],
      },
      {
        title: 'Fluora Bioscience Laboratories — Electronics Engineer Trainee',
        meta: '2026',
        bullets: [
          'Designing the electronics for a portable fluorometer, leading the electronics breadboarding team and participating in weekly design reviews',
          'Built button-triggered measurement using alternating blue and green LEDs, LED irradiance sensing, and two switchable optical filters',
          'Measured light intensity using photodetector and amplifier chain sampled at 100 Hz; worked on Arduino code with ESP32 microcontroller; used a rechargeable battery sized for 100+ measurements per charge',
        ],
      },
      {
        title: 'Evodyne Robotics — Engineer and Designer',
        meta: '2025–2026',
        bullets: [
          'Programmed an Evodog robot using Arduino and Python to perform sitting, crouching, standing, and walking movements',
          'Joined a complex team-based humanoid project (Evodroid); led the head and neck assembly team; used Fusion 360 to design components and engineer neck motion',
        ],
      },
    ],
  },
  {
    title: 'LEADERSHIP AND COMMUNITY',
    entries: [
      {
        title: 'Rooting Minds — Co-Founder, Vice President',
        meta: '2025–Present · Partners: FCSN, WeEMBRACE, Irvington High Neurodiversity Club · instagram.com/rootingminds',
        bullets: [
          'Co-founded Rooting Minds with my brother. Lead biweekly workshops for neurodivergent children with Friends of Children with Special Needs and online art and game classes with WeEMBRACE',
          'Designed an animal-and-math matching game and distributed 100 decks. Recruited and paired more than 10 volunteers with children for one-to-one workshops',
        ],
      },
      {
        title: 'FRC Robotics — Mechanical and Electrical Engineer',
        meta: '2024–2026 · Avalon Community ~ Worked with BIF Students',
        bullets: [
          'Wired electrical systems and fabricated mechanical components for two competition robots with a 7–8 person team',
        ],
      },
      {
        title: 'Cricket — Player, Captain',
        meta: '2019–2024 · American School of Cricketing Excellence (ASCE); U11, U13',
        bullets: [
          'Captained the U11 team in 2021, leading the squad to near-semifinal qualification',
          'Best player in ASCE across the 2021–2022 circuit',
        ],
      },
    ],
  },
  {
    title: 'WORK, INTERNSHIPS AND RESPONSIBILITIES',
    entries: [
      {
        title: 'Math Mentor — Private',
        meta: '2026–Present · AP Calculus and Precalculus tutoring for current students',
        bullets: [
          'Help go over tests/quizzes with students',
          'Grade homeworks when teacher needs',
          'Go to flex sessions to answer any questions students have',
        ],
      },
    ],
  },
  {
    title: 'TECHNICAL SKILLS',
    entries: [
      {
        bullets: [
          'Programming: Python, Java, Arduino programming',
          'Design and fabrication: Fusion 360, KiCad, PCB design, breadboarding, soldering, 3D printing',
          'Languages: English and Telugu (native); Spanish (intermediate)',
        ],
      },
    ],
  },
];

const ACCENTS = ['#0284c7', '#0d9488', '#2563eb', '#059669'];

export default function Resume() {
  return (
    <div className="bg-[#f8fafc] text-slate-900 min-h-screen">
      <section className="relative overflow-hidden pt-16 pb-14 md:pt-20 md:pb-16 border-b border-slate-200/80 bg-white">
        <div className="container-custom flex flex-wrap justify-between items-end gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-600 mb-2">
              Rishon Valleru Muppaneni
            </p>
            <h1 className="heading-lg mb-3 text-slate-900">Resume</h1>
            <p className="text-slate-500 text-sm">
              Fremont, California, United States · rishonmuppaneni@gmail.com · 669-249-8048
            </p>
          </div>
          <a
            href="mailto:rishonmuppaneni@gmail.com?subject=Resume%20Request"
            className="btn-primary inline-flex items-center gap-2 shrink-0 shadow-md"
          >
            Request Official PDF <span>↓</span>
          </a>
        </div>
      </section>

      <div className="container-custom py-16 md:py-24">
        <div className="max-w-4xl mx-auto space-y-8">
          {sections.map((section, sectionIndex) => (
            <section key={section.title} className="card relative overflow-hidden group">
              <div
                className="absolute top-0 left-0 bottom-0 w-1.5"
                style={{ backgroundColor: ACCENTS[sectionIndex % ACCENTS.length] }}
              />
              <h2
                className="heading-sm text-base mb-6 uppercase tracking-widest font-bold"
                style={{ color: ACCENTS[sectionIndex % ACCENTS.length] }}
              >
                {section.title}
              </h2>
              {section.entries.map((entry, i) => (
                <div key={i} className="mb-6 last:mb-0">
                  {entry.title && (
                    <h3 className="font-bold text-slate-900 text-base mb-1">{entry.title}</h3>
                  )}
                  {entry.meta && <p className="text-xs text-slate-500 mb-2.5 font-medium">{entry.meta}</p>}
                  {entry.bullets && (
                    <ul className="text-sm space-y-2 text-slate-600 mt-2">
                      {entry.bullets.map((bullet, j) => (
                        <li key={j} className="flex gap-2.5 leading-relaxed">
                          <span
                            className="shrink-0 mt-0.5 font-bold"
                            style={{ color: ACCENTS[sectionIndex % ACCENTS.length] }}
                          >
                            •
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
