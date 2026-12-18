import {
  ProjectDomain,
  ProjectMilestone,
  ProjectPlan,
  ProjectRequirement,
  ProjectTask,
  ResolvedDomain,
  TeamMember,
  WorkloadStat,
} from '../types/project';

interface RoleTemplate {
  title: string;
  focus: string;
  preferredCategories: string[];
}

interface TaskTemplate {
  title: string;
  description: string;
  category: string;
  effortHours: number;
  priority: 'high' | 'medium' | 'low';
  phase: 1 | 2 | 3 | 4;
}

interface MilestoneTemplate {
  phase: 1 | 2 | 3 | 4;
  title: string;
  deliverables: string[];
}

const DOMAIN_KEYWORDS: Record<ResolvedDomain, string[]> = {
  software: [
    'app',
    'web',
    'website',
    'api',
    'platform',
    'software',
    'system',
    'dashboard',
    'portal',
    'mobile',
    'database',
    'tracker',
    'splitter',
    'code',
    'ai',
    'cloud',
    'ecommerce',
    'store',
    'chat',
    'game',
  ],
  research: [
    'research',
    'paper',
    'study',
    'thesis',
    'survey',
    'analysis',
    'literature',
    'report',
    'audit',
    'dataset',
    'experiment',
    'case study',
    'policy',
    'market',
  ],
  design: [
    'design',
    'brand',
    'campaign',
    'marketing',
    'ui',
    'ux',
    'redesign',
    'portfolio',
    'video',
    'media',
    'launch',
    'packaging',
    'prototype',
    'figma',
  ],
  engineering: [
    'hardware',
    'robot',
    'robotics',
    'drone',
    'sensor',
    'solar',
    'circuit',
    'iot',
    'mechanical',
    'bridge',
    'rover',
    'cad',
    'energy',
    'battery',
    'microgrid',
    'pcb',
  ],
  event: [
    'event',
    'hackathon',
    'conference',
    'summit',
    'workshop',
    'festival',
    'tournament',
    'fundraiser',
    'fair',
    'meetup',
    'showcase',
  ],
  general: [],
};

export const DOMAIN_LABELS: Record<ResolvedDomain, string> = {
  software: 'Software & Digital Product',
  research: 'Research & Academic Study',
  design: 'Design & Creative Campaign',
  engineering: 'Hardware & Engineering',
  event: 'Event & Operations',
  general: 'Cross-Functional Project',
};

export function detectDomain(title: string, requested: ProjectDomain): ResolvedDomain {
  if (requested !== 'auto') {
    return requested;
  }
  const normalized = title.toLowerCase();
  let bestDomain: ResolvedDomain = 'general';
  let bestHits = 0;

  (Object.keys(DOMAIN_KEYWORDS) as ResolvedDomain[]).forEach((domain) => {
    if (domain === 'general') return;
    const hits = DOMAIN_KEYWORDS[domain].reduce((acc, kw) => {
      return normalized.includes(kw) ? acc + 1 : acc;
    }, 0);
    if (hits > bestHits) {
      bestHits = hits;
      bestDomain = domain;
    }
  });

  return bestDomain;
}

const ROLE_POOLS: Record<ResolvedDomain, RoleTemplate[]> = {
  software: [
    {
      title: 'Project Lead & Architecture',
      focus: 'System architecture, scope alignment, milestone tracking, and integration',
      preferredCategories: ['Planning', 'Architecture', 'Integration'],
    },
    {
      title: 'Frontend & UI Engineer',
      focus: 'User flows, responsive components, accessibility, and state management',
      preferredCategories: ['UI & UX', 'Frontend'],
    },
    {
      title: 'Backend & Data Engineer',
      focus: 'Core logic, API contracts, data persistence, and edge-case handling',
      preferredCategories: ['Backend', 'Data & Logic'],
    },
    {
      title: 'QA & Testing Specialist',
      focus: 'Test cases, bug verification, performance checks, and release readiness',
      preferredCategories: ['Testing & QA', 'Security'],
    },
    {
      title: 'Documentation & Delivery Lead',
      focus: 'Requirements specs, user guide, demo script, and final presentation',
      preferredCategories: ['Documentation', 'Delivery'],
    },
    {
      title: 'Product & UX Researcher',
      focus: 'User requirements, wireframes, usability validation, and feedback synthesis',
      preferredCategories: ['Planning', 'UI & UX'],
    },
  ],
  research: [
    {
      title: 'Principal Investigator',
      focus: 'Research question framing, methodology rigor, and final synthesis',
      preferredCategories: ['Planning', 'Synthesis'],
    },
    {
      title: 'Literature & Source Lead',
      focus: 'Academic source review, citation management, and comparative matrix',
      preferredCategories: ['Literature', 'Planning'],
    },
    {
      title: 'Data & Quantitative Analyst',
      focus: 'Data collection, statistical checks, charts, and anomaly review',
      preferredCategories: ['Data Analysis', 'Collection'],
    },
    {
      title: 'Technical Writer & Editor',
      focus: 'Drafting sections, structural coherence, formatting, and proofreading',
      preferredCategories: ['Writing', 'Documentation'],
    },
    {
      title: 'Presentation & Review Lead',
      focus: 'Slide deck, visual figures, peer review, and Q&A defense prep',
      preferredCategories: ['Delivery', 'Review'],
    },
  ],
  design: [
    {
      title: 'Creative Director',
      focus: 'Concept alignment, visual hierarchy, and stakeholder sign-off',
      preferredCategories: ['Planning', 'Direction'],
    },
    {
      title: 'UX & Flow Strategist',
      focus: 'User personas, wireframes, information architecture, and usability tests',
      preferredCategories: ['Research', 'Wireframing'],
    },
    {
      title: 'Visual & UI Designer',
      focus: 'Typography, color system, high-fidelity screens, and design tokens',
      preferredCategories: ['Visual Design', 'Assets'],
    },
    {
      title: 'Copy & Content Strategist',
      focus: 'Messaging pillars, microcopy, narrative arc, and pitch deck copy',
      preferredCategories: ['Content', 'Documentation'],
    },
    {
      title: 'Production & QA Lead',
      focus: 'Asset exports, responsive verification, and final showcase kit',
      preferredCategories: ['Testing & QA', 'Delivery'],
    },
  ],
  engineering: [
    {
      title: 'Systems Lead',
      focus: 'Requirements traceability, subsystem interfaces, and safety margins',
      preferredCategories: ['Planning', 'Architecture'],
    },
    {
      title: 'Mechanical & CAD Lead',
      focus: 'Structural design, tolerances, bill of materials, and fabrication',
      preferredCategories: ['Mechanical', 'Fabrication'],
    },
    {
      title: 'Electrical & Embedded Lead',
      focus: 'Schematics, power budget, firmware logic, and sensor calibration',
      preferredCategories: ['Electronics', 'Firmware'],
    },
    {
      title: 'Test & Validation Engineer',
      focus: 'Bench testing, stress runs, fault logging, and compliance checks',
      preferredCategories: ['Testing & QA', 'Validation'],
    },
    {
      title: 'Documentation & Procurement Lead',
      focus: 'Vendor sourcing, assembly manual, budget tracking, and final report',
      preferredCategories: ['Procurement', 'Documentation'],
    },
  ],
  event: [
    {
      title: 'Program & Ops Director',
      focus: 'Master schedule, risk mitigation, vendor contracts, and run-of-show',
      preferredCategories: ['Planning', 'Operations'],
    },
    {
      title: 'Logistics & Venue Coordinator',
      focus: 'Space layout, AV equipment, check-in flow, and onsite supplies',
      preferredCategories: ['Logistics', 'Setup'],
    },
    {
      title: 'Outreach & Marketing Lead',
      focus: 'Invitations, promotional calendar, registration tracking, and comms',
      preferredCategories: ['Outreach', 'Content'],
    },
    {
      title: 'Budget & Sponsor Coordinator',
      focus: 'Cost ledger, reimbursements, partner packages, and approvals',
      preferredCategories: ['Budget', 'Partnerships'],
    },
    {
      title: 'Guest Experience & Wrap Lead',
      focus: 'Speaker prep, volunteer briefing, feedback survey, and post-mortem',
      preferredCategories: ['Experience', 'Delivery'],
    },
  ],
  general: [
    {
      title: 'Project Coordinator',
      focus: 'Goal alignment, timeline governance, dependency tracking, and check-ins',
      preferredCategories: ['Planning', 'Coordination'],
    },
    {
      title: 'Research & Discovery Lead',
      focus: 'Background benchmarking, requirement gathering, and constraint analysis',
      preferredCategories: ['Research', 'Discovery'],
    },
    {
      title: 'Core Execution Lead',
      focus: 'Primary deliverable production, asset assembly, and iterative updates',
      preferredCategories: ['Execution', 'Build'],
    },
    {
      title: 'Quality & Review Lead',
      focus: 'Peer verification, rubric checks, error correction, and polish',
      preferredCategories: ['Testing & QA', 'Review'],
    },
    {
      title: 'Presentation & Documentation Lead',
      focus: 'Final report compilation, slide deck creation, and submission readiness',
      preferredCategories: ['Documentation', 'Delivery'],
    },
  ],
};

function getMilestonesForDomain(domain: ResolvedDomain, projectTitle: string): MilestoneTemplate[] {
  const shortTitle = projectTitle.trim() || 'Project';
  switch (domain) {
    case 'software':
      return [
        {
          phase: 1,
          title: 'Discovery, Scope & Requirements',
          deliverables: [
            `Approved requirements spec for ${shortTitle}`,
            'User flow diagram & data schema draft',
            'Task breakdown & role sign-off',
          ],
        },
        {
          phase: 2,
          title: 'Architecture & Interface Foundation',
          deliverables: [
            'Core layout & component wireframe build',
            'Data model & core business logic module',
            'Mid-point design & technical review',
          ],
        },
        {
          phase: 3,
          title: 'Feature Implementation & Integration',
          deliverables: [
            'End-to-end functional workflows',
            'Error handling, persistence & edge-case support',
            'Feature freeze build ready for QA',
          ],
        },
        {
          phase: 4,
          title: 'Testing, Documentation & Final Demo',
          deliverables: [
            'Cross-browser & regression test report',
            'README, setup guide & final presentation deck',
            `Live walkthrough of ${shortTitle}`,
          ],
        },
      ];
    case 'research':
      return [
        {
          phase: 1,
          title: 'Topic Framing & Literature Scope',
          deliverables: [
            `Research question & hypothesis for ${shortTitle}`,
            'Annotated bibliography of core sources',
          ],
        },
        {
          phase: 2,
          title: 'Methodology & Data Collection',
          deliverables: [
            'Validated collection instrument or dataset protocol',
            'Raw dataset cleaned and structured',
          ],
        },
        {
          phase: 3,
          title: 'Analysis & First Full Draft',
          deliverables: [
            'Charts, findings summary & statistical checks',
            'Complete peer-reviewed draft manuscript',
          ],
        },
        {
          phase: 4,
          title: 'Revision, Citations & Defense Deck',
          deliverables: [
            'Final formatted report with verified citations',
            'Executive summary & presentation slides',
          ],
        },
      ];
    case 'engineering':
      return [
        {
          phase: 1,
          title: 'System Requirements & Feasibility',
          deliverables: [
            `Technical spec & constraints for ${shortTitle}`,
            'Preliminary block diagram & Bill of Materials',
          ],
        },
        {
          phase: 2,
          title: 'CAD, Schematics & Procurement',
          deliverables: [
            'Finalized mechanical & electrical schematics',
            'Components ordered and received',
          ],
        },
        {
          phase: 3,
          title: 'Subsystem Fabrication & Assembly',
          deliverables: [
            'Bench-tested mechanical & electronic modules',
            'Integrated prototype assembly',
          ],
        },
        {
          phase: 4,
          title: 'Validation Testing & Final Report',
          deliverables: [
            'Performance test log against requirements',
            'Assembly manual & final demonstration',
          ],
        },
      ];
    case 'design':
      return [
        {
          phase: 1,
          title: 'Creative Brief & Audience Discovery',
          deliverables: [
            `Creative brief & moodboard for ${shortTitle}`,
            'User insights & messaging pillars',
          ],
        },
        {
          phase: 2,
          title: 'Wireframes & Visual System',
          deliverables: [
            'Low-fidelity flow & layout concepts',
            'Typography, color palette & component kit',
          ],
        },
        {
          phase: 3,
          title: 'High-Fidelity Production',
          deliverables: [
            'Complete high-fidelity screens & visual assets',
            'Copywriting & interactive prototype',
          ],
        },
        {
          phase: 4,
          title: 'Critique, Polish & Final Showcase',
          deliverables: [
            'Accessibility & contrast audit passed',
            'Exported asset package & presentation case study',
          ],
        },
      ];
    case 'event':
      return [
        {
          phase: 1,
          title: 'Concept, Budget & Venue Lock',
          deliverables: [
            `Event charter & budget sheet for ${shortTitle}`,
            'Venue & date confirmed',
          ],
        },
        {
          phase: 2,
          title: 'Program, Outreach & Registrations',
          deliverables: [
            'Speaker/activity lineup & promotional launch',
            'Live registration & volunteer sign-up flow',
          ],
        },
        {
          phase: 3,
          title: 'Logistics, Run-of-Show & Rehearsal',
          deliverables: [
            'Minute-by-minute run sheet & AV checklist',
            'Vendor confirmations & onsite kit packed',
          ],
        },
        {
          phase: 4,
          title: 'Execution & Post-Event Wrap',
          deliverables: [
            'Smooth live event delivery',
            'Attendance summary, feedback report & budget close',
          ],
        },
      ];
    default:
      return [
        {
          phase: 1,
          title: 'Charter, Goals & Scope Definition',
          deliverables: [
            `Project charter & requirements for ${shortTitle}`,
            'Team roles & communication cadence agreed',
          ],
        },
        {
          phase: 2,
          title: 'Research, Planning & Structure',
          deliverables: [
            'Supporting evidence & outline approved',
            'Resource checklist & milestone owners assigned',
          ],
        },
        {
          phase: 3,
          title: 'Core Execution & Midpoint Review',
          deliverables: [
            'Primary deliverables drafted and assembled',
            'Peer review feedback incorporated',
          ],
        },
        {
          phase: 4,
          title: 'Final QA, Polish & Submission',
          deliverables: [
            'Final deliverable verified against rubric',
            'Presentation deck & final handoff complete',
          ],
        },
      ];
  }
}

function getTasksForDomain(domain: ResolvedDomain, projectTitle: string): TaskTemplate[] {
  const shortTitle = projectTitle.trim() || 'Project';
  switch (domain) {
    case 'software':
      return [
        {
          title: 'Define Functional & Non-Functional Requirements',
          description: `Document core user inputs, outputs, fairness rules, and constraints for ${shortTitle}.`,
          category: 'Planning',
          effortHours: 4,
          priority: 'high',
          phase: 1,
        },
        {
          title: 'Design System Architecture & Data Schema',
          description: 'Map component hierarchy, state model, and data structures across modules.',
          category: 'Architecture',
          effortHours: 5,
          priority: 'high',
          phase: 1,
        },
        {
          title: 'Create Wireframes & Interaction Flows',
          description: 'Sketch primary views, form controls, empty states, and navigation paths.',
          category: 'UI & UX',
          effortHours: 4,
          priority: 'medium',
          phase: 1,
        },
        {
          title: 'Set Up Repository, Tooling & Standards',
          description: 'Configure TypeScript, styling setup, linting rules, and shared types.',
          category: 'Architecture',
          effortHours: 3,
          priority: 'medium',
          phase: 1,
        },
        {
          title: 'Build Core Domain Logic & Balancing Algorithm',
          description: 'Implement deterministic task/workload calculation and validation logic.',
          category: 'Data & Logic',
          effortHours: 7,
          priority: 'high',
          phase: 2,
        },
        {
          title: 'Develop Primary Input & Setup Interface',
          description: 'Build accessible form controls with inline validation and instant feedback.',
          category: 'Frontend',
          effortHours: 6,
          priority: 'high',
          phase: 2,
        },
        {
          title: 'Implement Persistence & State Management',
          description: 'Save project drafts locally or via API so user updates survive reloads.',
          category: 'Backend',
          effortHours: 5,
          priority: 'medium',
          phase: 2,
        },
        {
          title: 'Build Interactive Results & Assignment Views',
          description: 'Render role assignments, workload distribution bars, and inline editing.',
          category: 'Frontend',
          effortHours: 7,
          priority: 'high',
          phase: 3,
        },
        {
          title: 'Add Filtering, Search & Rebalancing Controls',
          description: 'Support member/phase filters, manual reassignment, and one-click rebalance.',
          category: 'UI & UX',
          effortHours: 5,
          priority: 'medium',
          phase: 3,
        },
        {
          title: 'Build Export & Reporting Utilities',
          description: 'Enable Markdown, CSV, and print-ready summaries for team sharing.',
          category: 'Integration',
          effortHours: 4,
          priority: 'medium',
          phase: 3,
        },
        {
          title: 'Write Unit & Edge-Case Verification Tests',
          description: 'Verify boundary team sizes (2–12), zero-task states, and responsive layout.',
          category: 'Testing & QA',
          effortHours: 5,
          priority: 'high',
          phase: 4,
        },
        {
          title: 'Prepare Documentation & Live Demo Deck',
          description: `Draft README, requirement checklist, and 5-minute walkthrough for ${shortTitle}.`,
          category: 'Documentation',
          effortHours: 4,
          priority: 'medium',
          phase: 4,
        },
      ];
    case 'research':
      return [
        {
          title: 'Define Research Questions & Scope',
          description: `Establish clear objectives, hypotheses, and boundaries for ${shortTitle}.`,
          category: 'Planning',
          effortHours: 4,
          priority: 'high',
          phase: 1,
        },
        {
          title: 'Conduct Primary Literature Search',
          description: 'Gather 12–18 peer-reviewed papers and industry benchmarks.',
          category: 'Literature',
          effortHours: 6,
          priority: 'high',
          phase: 1,
        },
        {
          title: 'Design Data Collection Protocol',
          description: 'Create survey/rubric or dataset extraction criteria with peer review.',
          category: 'Planning',
          effortHours: 4,
          priority: 'medium',
          phase: 1,
        },
        {
          title: 'Synthesize Annotated Bibliography',
          description: 'Summarize key findings, methods, and gaps across collected sources.',
          category: 'Literature',
          effortHours: 6,
          priority: 'medium',
          phase: 2,
        },
        {
          title: 'Execute Data Collection & Logging',
          description: 'Run observations, interviews, or dataset pulls with version tracking.',
          category: 'Collection',
          effortHours: 7,
          priority: 'high',
          phase: 2,
        },
        {
          title: 'Clean & Normalize Collected Dataset',
          description: 'Remove duplicates, handle missing entries, and document assumptions.',
          category: 'Data Analysis',
          effortHours: 5,
          priority: 'high',
          phase: 2,
        },
        {
          title: 'Run Quantitative & Qualitative Analysis',
          description: 'Compute summary metrics, comparative tables, and trend charts.',
          category: 'Data Analysis',
          effortHours: 7,
          priority: 'high',
          phase: 3,
        },
        {
          title: 'Draft Methodology & Findings Sections',
          description: 'Write clear, evidence-backed prose linking tables to conclusions.',
          category: 'Writing',
          effortHours: 6,
          priority: 'high',
          phase: 3,
        },
        {
          title: 'Draft Discussion, Limitations & Recommendations',
          description: 'Interpret implications and note practical constraints honestly.',
          category: 'Synthesis',
          effortHours: 5,
          priority: 'medium',
          phase: 3,
        },
        {
          title: 'Peer Review, Citation Audit & Copyedit',
          description: 'Verify every claim against sources and standardize citation style.',
          category: 'Review',
          effortHours: 4,
          priority: 'high',
          phase: 4,
        },
        {
          title: 'Design Presentation Slides & Visual Figures',
          description: `Create concise defense deck summarizing ${shortTitle} findings.`,
          category: 'Delivery',
          effortHours: 4,
          priority: 'medium',
          phase: 4,
        },
      ];
    case 'engineering':
      return [
        {
          title: 'Author System Requirements & Constraints',
          description: `Define performance targets, safety factors, and budget cap for ${shortTitle}.`,
          category: 'Planning',
          effortHours: 4,
          priority: 'high',
          phase: 1,
        },
        {
          title: 'Draft System Block Diagram & Interfaces',
          description: 'Specify mechanical, electrical, and software/control boundaries.',
          category: 'Architecture',
          effortHours: 5,
          priority: 'high',
          phase: 1,
        },
        {
          title: 'Build Initial CAD Models & Assemblies',
          description: 'Model primary enclosure/frame and verify mounting clearances.',
          category: 'Mechanical',
          effortHours: 7,
          priority: 'high',
          phase: 2,
        },
        {
          title: 'Design Electrical Schematics & Power Budget',
          description: 'Size power rails, regulators, sensors, and protection circuitry.',
          category: 'Electronics',
          effortHours: 6,
          priority: 'high',
          phase: 2,
        },
        {
          title: 'Finalize Bill of Materials & Procurement',
          description: 'Compare suppliers, lead times, and submit component orders.',
          category: 'Procurement',
          effortHours: 4,
          priority: 'medium',
          phase: 2,
        },
        {
          title: 'Fabricate Structural & Mechanical Parts',
          description: 'Machine, 3D-print, or assemble frame and test mechanical fit.',
          category: 'Fabrication',
          effortHours: 7,
          priority: 'high',
          phase: 3,
        },
        {
          title: 'Write Control Firmware & Calibration Routines',
          description: 'Implement sensor polling, actuation logic, and fault safeguards.',
          category: 'Firmware',
          effortHours: 7,
          priority: 'high',
          phase: 3,
        },
        {
          title: 'Integrate Subsystems & Wire Harness',
          description: 'Combine electronics and mechanics cleanly with strain relief.',
          category: 'Electronics',
          effortHours: 5,
          priority: 'medium',
          phase: 3,
        },
        {
          title: 'Execute Bench & Load Validation Tests',
          description: 'Measure output against spec requirements and log failure modes.',
          category: 'Testing & QA',
          effortHours: 6,
          priority: 'high',
          phase: 4,
        },
        {
          title: 'Compile Test Report & Operator Manual',
          description: `Document assembly steps, test metrics, and final demo for ${shortTitle}.`,
          category: 'Documentation',
          effortHours: 4,
          priority: 'medium',
          phase: 4,
        },
      ];
    case 'design':
      return [
        {
          title: 'Define Creative Brief & Target Audience',
          description: `Align on goals, brand voice, and deliverable scope for ${shortTitle}.`,
          category: 'Planning',
          effortHours: 4,
          priority: 'high',
          phase: 1,
        },
        {
          title: 'Run Competitive Audit & Moodboarding',
          description: 'Collect 8–10 reference benchmarks and define visual territory.',
          category: 'Research',
          effortHours: 4,
          priority: 'medium',
          phase: 1,
        },
        {
          title: 'Map Information Architecture & Wireframes',
          description: 'Outline layout grids, content hierarchy, and core user journeys.',
          category: 'Wireframing',
          effortHours: 6,
          priority: 'high',
          phase: 2,
        },
        {
          title: 'Establish Typography & Color System',
          description: 'Select pairings, scale ratios, contrast checks, and reusable tokens.',
          category: 'Visual Design',
          effortHours: 5,
          priority: 'high',
          phase: 2,
        },
        {
          title: 'Write Core Headlines, Copy & Microcopy',
          description: 'Draft concise messaging across hero, feature, and callout sections.',
          category: 'Content',
          effortHours: 5,
          priority: 'medium',
          phase: 2,
        },
        {
          title: 'Produce High-Fidelity Mockups & Assets',
          description: 'Build responsive desktop and mobile screens with bespoke visuals.',
          category: 'Visual Design',
          effortHours: 8,
          priority: 'high',
          phase: 3,
        },
        {
          title: 'Assemble Interactive Clickable Prototype',
          description: 'Link key states and transitions for realistic stakeholder testing.',
          category: 'Assets',
          effortHours: 5,
          priority: 'medium',
          phase: 3,
        },
        {
          title: 'Run Usability Check & Accessibility Audit',
          description: 'Validate contrast ratios, legibility, and navigation clarity.',
          category: 'Testing & QA',
          effortHours: 4,
          priority: 'high',
          phase: 4,
        },
        {
          title: 'Package Final Handoff Kit & Case Study',
          description: `Export production assets and compile rationale deck for ${shortTitle}.`,
          category: 'Delivery',
          effortHours: 4,
          priority: 'medium',
          phase: 4,
        },
      ];
    case 'event':
      return [
        {
          title: 'Draft Event Charter & Success Targets',
          description: `Define attendance goals, format, and constraints for ${shortTitle}.`,
          category: 'Planning',
          effortHours: 4,
          priority: 'high',
          phase: 1,
        },
        {
          title: 'Build Line-Item Budget & Funding Plan',
          description: 'Estimate venue, catering, AV, print, and contingency reserves.',
          category: 'Budget',
          effortHours: 4,
          priority: 'high',
          phase: 1,
        },
        {
          title: 'Secure Venue, Permits & AV Vendor',
          description: 'Confirm capacity, accessibility, floor plan, and technical setup.',
          category: 'Logistics',
          effortHours: 6,
          priority: 'high',
          phase: 2,
        },
        {
          title: 'Launch Registration & Outreach Campaign',
          description: 'Set up RSVP tracking, email invites, and promotional schedule.',
          category: 'Outreach',
          effortHours: 6,
          priority: 'high',
          phase: 2,
        },
        {
          title: 'Confirm Speakers, Judges & Partners',
          description: 'Lock agenda slots, send briefing packets, and collect bios.',
          category: 'Partnerships',
          effortHours: 5,
          priority: 'medium',
          phase: 2,
        },
        {
          title: 'Create Minute-by-Minute Run of Show',
          description: 'Assign staff check-in, stage cues, and contingency owners.',
          category: 'Operations',
          effortHours: 5,
          priority: 'high',
          phase: 3,
        },
        {
          title: 'Coordinate Signage, Badges & Onsite Kit',
          description: 'Prepare directional signage, check-in tablets, and supply boxes.',
          category: 'Setup',
          effortHours: 4,
          priority: 'medium',
          phase: 3,
        },
        {
          title: 'Run Full Technical & Staff Rehearsal',
          description: 'Test microphones, slides, check-in flow, and emergency contacts.',
          category: 'Operations',
          effortHours: 4,
          priority: 'high',
          phase: 4,
        },
        {
          title: 'Collect Attendee Feedback & Close Budget',
          description: `Send post-event survey and finalize wrap report for ${shortTitle}.`,
          category: 'Delivery',
          effortHours: 4,
          priority: 'medium',
          phase: 4,
        },
      ];
    default:
      return [
        {
          title: 'Define Project Scope & Success Criteria',
          description: `Clarify objectives, constraints, and key deliverables for ${shortTitle}.`,
          category: 'Planning',
          effortHours: 4,
          priority: 'high',
          phase: 1,
        },
        {
          title: 'Establish Team Charter & Check-In Cadence',
          description: 'Agree on weekly sync times, shared workspace, and escalation rules.',
          category: 'Coordination',
          effortHours: 3,
          priority: 'medium',
          phase: 1,
        },
        {
          title: 'Conduct Background Discovery & Benchmarking',
          description: 'Gather reference examples, requirements, and stakeholder expectations.',
          category: 'Discovery',
          effortHours: 5,
          priority: 'high',
          phase: 1,
        },
        {
          title: 'Outline Core Structure & Workplan',
          description: 'Break major deliverables into concrete sections and review checkpoints.',
          category: 'Planning',
          effortHours: 4,
          priority: 'high',
          phase: 2,
        },
        {
          title: 'Produce Primary Deliverable — Part A',
          description: 'Complete foundational build, research, or draft work package.',
          category: 'Execution',
          effortHours: 7,
          priority: 'high',
          phase: 2,
        },
        {
          title: 'Produce Primary Deliverable — Part B',
          description: 'Complete secondary build, analysis, or supporting components.',
          category: 'Build',
          effortHours: 7,
          priority: 'high',
          phase: 3,
        },
        {
          title: 'Integrate Sections & Resolve Gaps',
          description: 'Combine individual workstreams into one cohesive deliverable.',
          category: 'Coordination',
          effortHours: 5,
          priority: 'medium',
          phase: 3,
        },
        {
          title: 'Execute Quality Review & Rubric Audit',
          description: 'Check accuracy, formatting, edge cases, and requirement coverage.',
          category: 'Review',
          effortHours: 4,
          priority: 'high',
          phase: 4,
        },
        {
          title: 'Prepare Final Presentation & Submission',
          description: `Finalize slide deck, summary notes, and handoff package for ${shortTitle}.`,
          category: 'Delivery',
          effortHours: 4,
          priority: 'medium',
          phase: 4,
        },
      ];
  }
}

export function buildMembersForCount(
  memberCount: number,
  domain: ResolvedDomain,
  existingMembers?: TeamMember[]
): TeamMember[] {
  const pool = ROLE_POOLS[domain];
  const clampedCount = Math.max(2, Math.min(12, Math.round(memberCount)));

  const members: TeamMember[] = [];
  for (let i = 0; i < clampedCount; i++) {
    const existing = existingMembers?.[i];
    const roleTemplate = pool[i % pool.length];
    const suffix = i >= pool.length ? ` (Track ${Math.floor(i / pool.length) + 1})` : '';
    members.push({
      id: existing?.id || `member-${i + 1}`,
      name: existing?.name?.trim() ? existing.name : `Member ${i + 1}`,
      roleTitle: `${roleTemplate.title}${suffix}`,
      roleFocus: roleTemplate.focus,
      capacityWeight: existing?.capacityWeight ?? 1.0,
    });
  }
  return members;
}

export function rebalanceTasks(
  tasks: ProjectTask[],
  members: TeamMember[],
  domain: ResolvedDomain
): ProjectTask[] {
  if (members.length === 0) return tasks;
  const pool = ROLE_POOLS[domain];

  const loadByMember: Record<string, number> = {};
  members.forEach((m) => {
    loadByMember[m.id] = 0;
  });

  // Sort tasks longest-processing-time first for optimal greedy load balance
  const sorted = [...tasks].sort((a, b) => b.effortHours - a.effortHours);
  const assignmentMap: Record<string, string> = {};

  sorted.forEach((task) => {
    let bestMember = members[0];
    let bestScore = Number.POSITIVE_INFINITY;

    members.forEach((member, idx) => {
      const weight = Math.max(0.25, member.capacityWeight || 1);
      const weightedLoad = loadByMember[member.id] / weight;

      const roleMeta = pool[idx % pool.length];
      const hasAffinity = roleMeta.preferredCategories.includes(task.category);
      // Small affinity tie-breaker (0.35h equivalent) keeps balance tight while respecting roles
      const effectiveScore = weightedLoad - (hasAffinity ? 0.35 : 0);

      if (effectiveScore < bestScore) {
        bestScore = effectiveScore;
        bestMember = member;
      }
    });

    assignmentMap[task.id] = bestMember.id;
    loadByMember[bestMember.id] += task.effortHours;
  });

  return tasks.map((task) => ({
    ...task,
    assigneeId: assignmentMap[task.id] || members[0].id,
  }));
}

export function generateRequirements(
  projectTitle: string,
  domain: ResolvedDomain,
  memberCount: number,
  durationWeeks: number
): ProjectRequirement[] {
  const cleanTitle = projectTitle.trim() || 'Group Project';
  const domainLabel = DOMAIN_LABELS[domain];

  return [
    {
      id: 'req-1',
      code: 'FR-01',
      group: 'Functional',
      title: 'Project Input & Scope Capture',
      specification: `Accept project title ("${cleanTitle}"), team size (${memberCount} members), timeline (${durationWeeks} weeks), and category (${domainLabel}) to initialize the workspace.`,
      priority: 'Must Have',
    },
    {
      id: 'req-2',
      code: 'FR-02',
      group: 'Functional',
      title: 'Fair Workload Balancing Engine',
      specification: `Distribute all generated and custom tasks across ${memberCount} members using weighted effort-hour balancing so no single member exceeds fair capacity variance.`,
      priority: 'Must Have',
    },
    {
      id: 'req-3',
      code: 'FR-03',
      group: 'Functional',
      title: 'Role Definition & Ownership Matrix',
      specification: `Assign distinct, non-overlapping primary roles and focus areas tailored to ${domainLabel} across all ${memberCount} team members.`,
      priority: 'Must Have',
    },
    {
      id: 'req-4',
      code: 'FR-04',
      group: 'Functional',
      title: 'Phased Milestone Schedule',
      specification: `Organize deliverables into 4 sequential milestones spanning Weeks 1–${durationWeeks}, each with a designated milestone lead and verification checklist.`,
      priority: 'Must Have',
    },
    {
      id: 'req-5',
      code: 'FR-05',
      group: 'Functional',
      title: 'Manual Reassignment & Custom Tasks',
      specification: 'Allow team members to rename participants, adjust availability weights, add/edit tasks, update task statuses, and re-run automatic rebalancing.',
      priority: 'Should Have',
    },
    {
      id: 'req-6',
      code: 'NFR-01',
      group: 'Non-Functional',
      title: 'Transparency & Fairness Visibility',
      specification: 'Display exact effort hours, task counts, and target-vs-actual hour deltas per member using aligned tabular numerals.',
      priority: 'Must Have',
    },
    {
      id: 'req-7',
      code: 'NFR-02',
      group: 'Non-Functional',
      title: 'Persistence & Portable Export',
      specification: 'Persist project plans reliably across browser sessions and export complete task, role, milestone, and requirement plans as Markdown or CSV.',
      priority: 'Should Have',
    },
    {
      id: 'req-8',
      code: 'TG-01',
      group: 'Team & Governance',
      title: 'Equal Accountability & Capacity Rules',
      specification: `Each of the ${memberCount} members owns at least one core deliverable per phase, with adjustable capacity weights if a teammate has reduced availability.`,
      priority: 'Must Have',
    },
    {
      id: 'req-9',
      code: 'DL-01',
      group: 'Deliverables',
      title: 'End-of-Project Acceptance Package',
      specification: `Complete all 4 milestone gates for "${cleanTitle}" within ${durationWeeks} weeks, including peer-reviewed quality checks and final presentation documentation.`,
      priority: 'Must Have',
    },
  ];
}

function computeWeekRanges(durationWeeks: number): [string, string, string, string] {
  const total = Math.max(2, Math.min(24, durationWeeks));
  if (total <= 4) {
    return ['Week 1', 'Week 2', `Week ${Math.min(3, total)}`, `Week ${total}`];
  }
  const q1 = Math.max(1, Math.round(total * 0.2));
  const q2 = Math.max(q1 + 1, Math.round(total * 0.5));
  const q3 = Math.max(q2 + 1, Math.round(total * 0.8));
  return [
    q1 === 1 ? 'Week 1' : `Weeks 1–${q1}`,
    q2 === q1 + 1 ? `Week ${q2}` : `Weeks ${q1 + 1}–${q2}`,
    q3 === q2 + 1 ? `Week ${q3}` : `Weeks ${q2 + 1}–${q3}`,
    total === q3 + 1 ? `Week ${total}` : `Weeks ${q3 + 1}–${total}`,
  ];
}

export function generateProjectPlan(options: {
  id?: string;
  title: string;
  memberCount: number;
  durationWeeks: number;
  domain: ProjectDomain;
  existingMembers?: TeamMember[];
}): ProjectPlan {
  const cleanTitle = options.title.trim() || 'Untitled Group Project';
  const resolvedDomain = detectDomain(cleanTitle, options.domain);
  const memberCount = Math.max(2, Math.min(12, Math.round(options.memberCount)));
  const durationWeeks = Math.max(2, Math.min(24, Math.round(options.durationWeeks)));

  const members = buildMembersForCount(memberCount, resolvedDomain, options.existingMembers);
  const weekRanges = computeWeekRanges(durationWeeks);
  const milestoneTemplates = getMilestonesForDomain(resolvedDomain, cleanTitle);

  const milestones: ProjectMilestone[] = milestoneTemplates.map((mt, idx) => ({
    id: `ms-${mt.phase}`,
    phaseNumber: mt.phase,
    title: mt.title,
    weekRange: weekRanges[idx],
    leadMemberId: members[idx % members.length].id,
    deliverables: mt.deliverables,
  }));

  const taskTemplates = getTasksForDomain(resolvedDomain, cleanTitle);

  // If team is large (7+ members), scale up granular sub-tasks so everyone has meaningful work
  const expandedTasks: TaskTemplate[] = [...taskTemplates];
  if (memberCount >= 7) {
    expandedTasks.push(
      {
        title: 'Cross-Team Integration & Dependency Sync',
        description: `Coordinate handoffs between parallel workstreams across ${memberCount} contributors.`,
        category: 'Planning',
        effortHours: 4,
        priority: 'medium',
        phase: 2,
      },
      {
        title: 'Peer Walkthrough & Edge-Case Verification',
        description: 'Conduct structured peer review across all completed deliverables.',
        category: 'Testing & QA',
        effortHours: 5,
        priority: 'high',
        phase: 4,
      }
    );
  }

  const rawTasks: ProjectTask[] = expandedTasks.map((tpl, index) => ({
    id: `task-${index + 1}`,
    title: tpl.title,
    description: tpl.description,
    category: tpl.category,
    effortHours: tpl.effortHours,
    priority: tpl.priority,
    status: 'todo',
    milestoneId: `ms-${tpl.phase}`,
    assigneeId: members[0].id,
  }));

  const balancedTasks = rebalanceTasks(rawTasks, members, resolvedDomain);
  const requirements = generateRequirements(cleanTitle, resolvedDomain, memberCount, durationWeeks);
  const now = new Date().toISOString();

  return {
    id: options.id || `plan-${Date.now()}`,
    title: cleanTitle,
    domain: options.domain,
    resolvedDomain,
    memberCount,
    durationWeeks,
    createdAt: now,
    updatedAt: now,
    members,
    milestones,
    tasks: balancedTasks,
    requirements,
  };
}

export function calculateWorkloadStats(plan: ProjectPlan): {
  stats: WorkloadStat[];
  totalHours: number;
  avgHours: number;
  spreadHours: number;
} {
  const totalHours = plan.tasks.reduce((sum, t) => sum + t.effortHours, 0);
  const totalWeight = plan.members.reduce((sum, m) => sum + Math.max(0.25, m.capacityWeight || 1), 0);

  const stats: WorkloadStat[] = plan.members.map((member) => {
    const assigned = plan.tasks.filter((t) => t.assigneeId === member.id);
    const memberHours = assigned.reduce((sum, t) => sum + t.effortHours, 0);
    const completedCount = assigned.filter((t) => t.status === 'done').length;
    const weight = Math.max(0.25, member.capacityWeight || 1);
    const targetHours = totalWeight > 0 ? (totalHours * weight) / totalWeight : 0;

    return {
      memberId: member.id,
      memberName: member.name,
      roleTitle: member.roleTitle,
      taskCount: assigned.length,
      completedCount,
      totalHours: memberHours,
      targetHours: Math.round(targetHours * 10) / 10,
      deltaHours: Math.round((memberHours - targetHours) * 10) / 10,
    };
  });

  const normalizedHours = stats.map((s, idx) => {
    const w = Math.max(0.25, plan.members[idx]?.capacityWeight || 1);
    return s.totalHours / w;
  });

  const maxH = normalizedHours.length ? Math.max(...normalizedHours) : 0;
  const minH = normalizedHours.length ? Math.min(...normalizedHours) : 0;
  const avgHours = plan.members.length > 0 ? Math.round((totalHours / plan.members.length) * 10) / 10 : 0;

  return {
    stats,
    totalHours,
    avgHours,
    spreadHours: Math.round((maxH - minH) * 10) / 10,
  };
}

export function exportPlanAsMarkdown(plan: ProjectPlan): string {
  const { stats, totalHours, avgHours, spreadHours } = calculateWorkloadStats(plan);
  const memberMap = new Map(plan.members.map((m) => [m.id, m]));
  const milestoneMap = new Map(plan.milestones.map((ms) => [ms.id, ms]));

  const lines: string[] = [
    `# ${plan.title}`,
    ``,
    `- **Category:** ${DOMAIN_LABELS[plan.resolvedDomain]}`,
    `- **Team Size:** ${plan.memberCount} members`,
    `- **Duration:** ${plan.durationWeeks} weeks`,
    `- **Total Effort:** ${totalHours} hours (avg ${avgHours}h/member, max spread ${spreadHours}h)`,
    ``,
    `## 1. Team Roles & Workload Balance`,
    ``,
    `| Member | Assigned Role | Tasks | Hours | Target |`,
    `| --- | --- | ---: | ---: | ---: |`,
    ...stats.map(
      (s) => `| ${s.memberName} | ${s.roleTitle} | ${s.taskCount} | ${s.totalHours}h | ${s.targetHours}h |`
    ),
    ``,
    `## 2. Milestones`,
    ``,
    ...plan.milestones.flatMap((ms) => [
      `### Phase ${ms.phaseNumber}: ${ms.title} (${ms.weekRange})`,
      `- **Milestone Lead:** ${memberMap.get(ms.leadMemberId)?.name || 'Unassigned'}`,
      ...ms.deliverables.map((d) => `- [ ] ${d}`),
      ``,
    ]),
    `## 3. Fairly Divided Tasks`,
    ``,
    `| Task | Phase | Assignee | Effort | Priority | Status |`,
    `| --- | --- | --- | ---: | --- | --- |`,
    ...plan.tasks.map((t) => {
      const ms = milestoneMap.get(t.milestoneId);
      const assignee = memberMap.get(t.assigneeId)?.name || 'Unassigned';
      return `| ${t.title} | Phase ${ms?.phaseNumber ?? '-'} | ${assignee} | ${t.effortHours}h | ${t.priority} | ${t.status} |`;
    }),
    ``,
    `## 4. Project Requirements`,
    ``,
    ...plan.requirements.map(
      (r) => `- **${r.code} (${r.group} · ${r.priority}) — ${r.title}:** ${r.specification}`
    ),
  ];

  return lines.join('\n');
}

export function exportPlanAsCSV(plan: ProjectPlan): string {
  const memberMap = new Map(plan.members.map((m) => [m.id, m]));
  const milestoneMap = new Map(plan.milestones.map((ms) => [ms.id, ms]));

  const escape = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
  const header = ['Task ID', 'Title', 'Category', 'Phase', 'Week Range', 'Assignee', 'Role', 'Effort Hours', 'Priority', 'Status'];

  const rows = plan.tasks.map((t) => {
    const ms = milestoneMap.get(t.milestoneId);
    const member = memberMap.get(t.assigneeId);
    return [
      t.id,
      t.title,
      t.category,
      `Phase ${ms?.phaseNumber ?? ''}`,
      ms?.weekRange ?? '',
      member?.name ?? 'Unassigned',
      member?.roleTitle ?? '',
      t.effortHours,
      t.priority,
      t.status,
    ]
      .map(escape)
      .join(',');
  });

  return [header.map(escape).join(','), ...rows].join('\n');
}
