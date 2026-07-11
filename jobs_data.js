// Mock database for the Government and Corporate Job Portal
const PORTAL_DATA = {
  government: {
    latestJobs: [
      {
        id: "gov-job-1",
        title: "UPSC Civil Services (IAS/IFS) Online Form 2026",
        agency: "UPSC",
        postName: "IAS / IFS Officer",
        postDate: "2026-07-10",
        shortInfo: "Union Public Service Commission (UPSC) has published notification for the recruitment of Civil Services (IAS) & Indian Forest Service (IFS) Vacancies.",
        totalVacancy: "1,056",
        importantDates: {
          applyStart: "2026-07-15",
          applyLast: "2026-08-10",
          feeLastDate: "2026-08-10",
          examDate: "2026-10-04",
          admitCard: "September 2026"
        },
        appFee: {
          genObcEws: "₹100",
          scStPh: "₹0 (Exempted)",
          female: "₹0 (Exempted)",
          paymentMode: "Online via Net Banking, Debit/Credit Card or E-Challan"
        },
        ageLimit: {
          min: "21 Years",
          max: "32 Years",
          note: "Age relaxation extra as per UPSC Civil Services rules."
        },
        eligibility: "Bachelor's Degree in any stream from any recognized university in India.",
        links: {
          apply: "https://upsconline.nic.in",
          notification: "https://upsc.gov.in/notifications",
          official: "https://upsc.gov.in"
        }
      },
      {
        id: "gov-job-2",
        title: "SSC CGL (Graduate Level) Recruitment 2026",
        agency: "SSC",
        postName: "Assistant Section Officer, Inspector, Auditor, Tax Assistant",
        postDate: "2026-07-08",
        shortInfo: "Staff Selection Commission (SSC) has released the notification for Combined Graduate Level CGL Exam 2026. Candidates matching eligibility criteria can apply online.",
        totalVacancy: "17,727",
        importantDates: {
          applyStart: "2026-06-24",
          applyLast: "2026-07-24",
          feeLastDate: "2026-07-25",
          examDate: "September-October 2026",
          admitCard: "September 2026"
        },
        appFee: {
          genObcEws: "₹100",
          scStPh: "₹0",
          female: "₹0",
          paymentMode: "BHIM UPI, Net Banking, Visa, Mastercard, Maestro, RuPay Credit or Debit cards"
        },
        ageLimit: {
          min: "18 Years",
          max: "32 Years (Post wise)",
          note: "Age calculation as on 01-August-2026."
        },
        eligibility: "Bachelor's Degree in any stream. Specific posts (like Junior Statistical Officer) require specialized subjects.",
        links: {
          apply: "https://ssc.gov.in",
          notification: "https://ssc.gov.in/candidate-portal",
          official: "https://ssc.gov.in"
        }
      },
      {
        id: "gov-job-3",
        title: "RRB NTPC (Graduate & Under Graduate) Recruitment 2026",
        agency: "Railways",
        postName: "Commercial Apprentice, Station Master, Goods Guard, Junior Clerk",
        postDate: "2026-07-05",
        shortInfo: "Railway Recruitment Board (RRB) invites online applications for Non-Technical Popular Categories (NTPC) graduate and undergraduate posts across various Zonal Railways.",
        totalVacancy: "11,558",
        importantDates: {
          applyStart: "2026-07-20",
          applyLast: "2026-08-20",
          feeLastDate: "2026-08-22",
          examDate: "December 2026 / January 2027",
          admitCard: "4 Days before Exam"
        },
        appFee: {
          genObcEws: "₹500 (₹400 refundable after Stage-I CBT)",
          scStPh: "₹250 (Full ₹250 refundable after Stage-I CBT)",
          female: "₹250 (Full ₹250 refundable after Stage-I CBT)",
          paymentMode: "Online Debit Card, Credit Card, Net Banking"
        },
        ageLimit: {
          min: "18 Years",
          max: "33 Years (For Graduate Posts), 30 Years (For Undergrad Posts)",
          note: "Age relaxation rules apply for SC/ST/OBC."
        },
        eligibility: "For Undergraduate posts: 12th Pass (+2 Stage) or equivalent. For Graduate posts: University Degree or equivalent.",
        links: {
          apply: "https://www.rrbcdg.gov.in",
          notification: "https://www.rrbcdg.gov.in/notifications.php",
          official: "https://www.rrbcdg.gov.in"
        }
      },
      {
        id: "gov-job-4",
        title: "IBPS PO / MT XVI Online Form 2026",
        agency: "IBPS",
        postName: "Probationary Officer / Management Trainee",
        postDate: "2026-07-09",
        shortInfo: "Institute of Banking Personnel Selection (IBPS) has announced the Common Recruitment Process (CRP PO/MT-XVI) for recruitment of Probationary Officer vacancies in public sector banks.",
        totalVacancy: "4,455",
        importantDates: {
          applyStart: "2026-08-01",
          applyLast: "2026-08-21",
          feeLastDate: "2026-08-21",
          examDate: "October 2026 (Preliminary)",
          admitCard: "October 2026"
        },
        appFee: {
          genObcEws: "₹850",
          scStPh: "₹175",
          female: "₹850",
          paymentMode: "MasterCard, Visa, RuPay, Net Banking, Mobile Wallets"
        },
        ageLimit: {
          min: "20 Years",
          max: "30 Years",
          note: "Candidate must have been born not earlier than 02.08.1996 and not later than 01.08.2006."
        },
        eligibility: "A Degree (Graduation) in any discipline from a University recognized by the Govt. of India.",
        links: {
          apply: "https://www.ibps.in",
          notification: "https://www.ibps.in/crp-po-mt-xvi",
          official: "https://www.ibps.in"
        }
      },
      {
        id: "gov-job-5",
        title: "SBI Specialist Officer (SO) Online Form 2026",
        agency: "SBI",
        postName: "Specialist Cadre Officers (Systems, Security, Finance)",
        postDate: "2026-07-11",
        shortInfo: "State Bank of India (SBI) invites applications for recruitment of Specialist Cadre Officers on regular/contract basis.",
        totalVacancy: "1,497",
        importantDates: {
          applyStart: "2026-07-11",
          applyLast: "2026-07-31",
          feeLastDate: "2026-07-31",
          examDate: "September 2026",
          admitCard: "August 2026"
        },
        appFee: {
          genObcEws: "₹750",
          scStPh: "₹0",
          female: "₹750",
          paymentMode: "Online Payment Gateway"
        },
        ageLimit: {
          min: "23 Years",
          max: "45 Years (Post wise variation)",
          note: "Refer to notification details for post-specific limits."
        },
        eligibility: "B.E/B.Tech in Computer Science/IT or MCA/M.Sc (CS/IT) and relevant work experience (varies by post).",
        links: {
          apply: "https://bank.sbi/careers",
          notification: "https://bank.sbi/web/careers",
          official: "https://bank.sbi"
        }
      }
    ],
    admitCards: [
      {
        id: "gov-admit-1",
        title: "UPSC Civil Services Prelims 2026 Admit Card",
        agency: "UPSC",
        postName: "Civil Services (Prelims)",
        postDate: "2026-07-11",
        shortInfo: "Union Public Service Commission (UPSC) has uploaded the admit card for Civil Services (Preliminary) Exam 2026. Download link is live below.",
        totalVacancy: "1,056",
        importantDates: {
          admitCardAvailable: "2026-07-11",
          examDate: "2026-08-02"
        },
        eligibility: "Successfully registered candidates.",
        links: {
          download: "https://upsconline.nic.in/eadmitcard",
          official: "https://upsc.gov.in"
        }
      },
      {
        id: "gov-admit-2",
        title: "SSC CHSL (10+2) Tier-I Admit Card 2026",
        agency: "SSC",
        postName: "LDC, JSA, DEO",
        postDate: "2026-07-09",
        shortInfo: "Staff Selection Commission (SSC) has started releasing regional Admit Cards and Application Status for Combined Higher Secondary Level Tier-I Exam 2026.",
        totalVacancy: "3,712",
        importantDates: {
          admitCardAvailable: "2026-07-09",
          examDate: "2026-07-18 to 2026-07-28"
        },
        eligibility: "12th Standard Passed or equivalent.",
        links: {
          download: "https://ssc.gov.in/regional-websites",
          official: "https://ssc.gov.in"
        }
      },
      {
        id: "gov-admit-3",
        title: "NEET UG Admit Card 2026",
        agency: "NTA",
        postName: "NEET UG (Medical Entrance)",
        postDate: "2026-07-05",
        shortInfo: "National Testing Agency (NTA) has released the admit cards for National Eligibility cum Entrance Test (UG) 2026. Enter Application Number and Date of Birth to download.",
        totalVacancy: "N/A (Entrance Exam)",
        importantDates: {
          admitCardAvailable: "2026-07-05",
          examDate: "2026-07-16"
        },
        eligibility: "Candidates seeking MBBS/BDS/AYUSH Admissions.",
        links: {
          download: "https://exams.nta.ac.in/NEET/",
          official: "https://nta.ac.in"
        }
      }
    ],
    results: [
      {
        id: "gov-res-1",
        title: "UPSC Civil Services Final Result 2025",
        agency: "UPSC",
        postName: "IAS, IFS, IPS, and Group A/B Services",
        postDate: "2026-07-11",
        shortInfo: "Union Public Service Commission (UPSC) has declared the final results of the Civil Services Examination 2025 based on the written exam and personality tests.",
        totalVacancy: "1,014",
        importantDates: {
          resultDate: "2026-07-11",
          interviewDates: "Jan-June 2026"
        },
        eligibility: "Qualified Candidates for Interview Phase.",
        links: {
          download: "https://upsc.gov.in/examinations/results",
          official: "https://upsc.gov.in"
        }
      },
      {
        id: "gov-res-2",
        title: "SSC GD Constable Final Result 2025",
        agency: "SSC",
        postName: "Constable (GD) in CAPFs, SSF, Rifles",
        postDate: "2026-07-06",
        shortInfo: "Staff Selection Commission (SSC) has announced the final merit list and state-wise cutoffs for GD Constable Recruitment 2025.",
        totalVacancy: "26,146",
        importantDates: {
          resultDate: "2026-07-06"
        },
        eligibility: "10th Class Qualified.",
        links: {
          download: "https://ssc.gov.in/result-hub",
          official: "https://ssc.gov.in"
        }
      },
      {
        id: "gov-res-3",
        title: "CSIR NET December 2025 Result & Cutoff",
        agency: "NTA / CSIR",
        postName: "JRF and Assistant Professor eligibility",
        postDate: "2026-07-01",
        shortInfo: "Joint CSIR-UGC NET December 2025 results have been officially declared by NTA. Scorecards are available for download.",
        totalVacancy: "Qualifying Test",
        importantDates: {
          resultDate: "2026-07-01",
          examDate: "December 2025"
        },
        eligibility: "M.Sc / Equivalent Degree.",
        links: {
          download: "https://csirnet.nta.ac.in",
          official: "https://nta.ac.in"
        }
      }
    ],
    answerKeys: [
      { id: "gov-ak-1", title: "SSC MTS Exam 2026 Tentative Answer Key", agency: "SSC", link: "https://ssc.gov.in" },
      { id: "gov-ak-2", title: "UPSC NDA I 2026 Answer Key (All Sets)", agency: "UPSC", link: "https://upsc.gov.in" },
      { id: "gov-ak-3", title: "JEE Main Session 2 Final Answer Key", agency: "NTA", link: "https://jeemain.nta.ac.in" }
    ],
    syllabus: [
      { id: "gov-sy-1", title: "UPSC IAS Prelims & Mains Syllabus PDF", agency: "UPSC", link: "https://upsc.gov.in" },
      { id: "gov-sy-2", title: "SSC CGL Revised Scheme & Syllabus", agency: "SSC", link: "https://ssc.gov.in" },
      { id: "gov-sy-3", title: "UPPSC Combined State Services Syllabus", agency: "UPPSC", link: "https://uppsc.up.nic.in" }
    ],
    admission: [
      { id: "gov-ad-1", title: "IIT JAM 2027 Admission Online Form", agency: "IITs", link: "https://jam.iitd.ac.in" },
      { id: "gov-ad-2", title: "JNU PG Admissions Online Form 2026", agency: "JNU", link: "https://jnuee.jnu.ac.in" },
      { id: "gov-ad-3", title: "DU B.Ed Entrance Online Form 2026", agency: "DU", link: "https://du.ac.in" }
    ]
  },
  corporate: [
    {
      id: "corp-job-1",
      title: "Senior Full Stack Engineer (React & Node.js)",
      company: "InnovateTech Solutions",
      logoText: "IT",
      logoBg: "#4f46e5",
      location: "Remote (India)",
      jobType: "Full-Time",
      salary: "₹18,00,000 - ₹24,00,000 / year",
      experience: "5+ Years",
      tags: ["React", "Node.js", "AWS", "Typescript"],
      shortInfo: "We are seeking a highly experienced Senior Full Stack Engineer to lead the design and development of our cloud-native enterprise platforms.",
      description: `
#### About the Role
As a Senior Full Stack Engineer at InnovateTech Solutions, you will work on scaling our customer-facing web applications. You will be responsible for creating clean, high-performance modular React components, designing scalable API routes in Node/Express, and maintaining AWS deployments.

#### Key Responsibilities
- Architect, build, and maintain efficient, reusable, and reliable front-end and back-end code.
- Optimize application speed, scalability, and security configurations.
- Mentor junior engineers and collaborate with Product Managers to translate requirements into engineering tasks.
- Participate in code reviews and define testing protocols using Jest and Cypress.

#### Requirements & Qualifications
- Bachelor's degree in Computer Science, Engineering, or a related field.
- 5+ years of software development experience with professional expertise in React and Node.js.
- Strong knowledge of databases, including PostgreSQL and MongoDB.
- Proven experience deploying and maintaining containerized services on AWS (ECS, Lambda, RDS).
- Exceptional communication skills and capability to collaborate in an agile remote environment.
      `,
      applyLink: "https://careers.innovatetech.com/apply/1023",
      officialSite: "https://innovatetech.com"
    },
    {
      id: "corp-job-2",
      title: "Graduate Software Engineer (Trainee)",
      company: "Aether Systems",
      logoText: "AS",
      logoBg: "#0ea5e9",
      location: "Bengaluru, India",
      jobType: "Full-Time",
      salary: "₹6,0,000 - ₹8,50,000 / year",
      experience: "0 - 1 Years",
      tags: ["Python", "Java", "SQL", "Git"],
      shortInfo: "Looking for fresh graduates with a strong foundation in computer science and problem-solving. This is a trainee program with rapid career growth.",
      description: `
#### About the Role
Aether Systems is onboarding ambitious, entry-level Software Engineers for our 2026 Engineering Graduate Cohort. You will undergo a structured 3-month bootcamp and transition into core engineering squads.

#### Key Responsibilities
- Participate in training sessions covering software design patterns, databases, and DevOps.
- Write clean code in Python/Java under the supervision of senior developers.
- Assist in identifying and fixing system bugs and creating technical documentation.
- Participate in team standups, planning meetings, and retrospective sessions.

#### Requirements & Qualifications
- B.E. / B.Tech / M.Tech / MCA in Computer Science, Information Technology, or related disciplines (2025/2026 pass-outs).
- Strong grasp of Object-Oriented Programming (OOP) concepts, Data Structures, and Algorithms (DSA).
- Basic familiarity with SQL querying and Git version control.
- Enthusiastic learner with a passion for building software.
      `,
      applyLink: "https://aether.jobs/grad-program",
      officialSite: "https://aethersystems.co"
    },
    {
      id: "corp-job-3",
      title: "UI/UX Designer (Product Designer)",
      company: "PixelPerfect Agency",
      logoText: "PP",
      logoBg: "#ec4899",
      location: "Hybrid (Mumbai)",
      jobType: "Full-Time",
      salary: "₹10,00,000 - ₹14,00,000 / year",
      experience: "2+ Years",
      tags: ["Figma", "UI/UX", "Wireframing", "Prototyping"],
      shortInfo: "Join our creative team to design premium layouts, high-fidelity components, and intuitive user experiences for client products.",
      description: `
#### About the Role
PixelPerfect Agency is looking for a creative UI/UX Designer to build engaging web and mobile products. You will turn low-fidelity ideas into stunning interactive interfaces that balance usability and visual aesthetics.

#### Key Responsibilities
- Create user journeys, wireframes, prototypes, and UI specifications.
- Build and maintain our shared Figma design system and component libraries.
- Collaborate with front-end developers to ensure layouts match specifications.
- Conduct user research, A/B testing, and gather user feedback.

#### Requirements & Qualifications
- Portfolio displaying strong visual design taste, typography skills, and attention to detail.
- 2+ years of professional experience as a UI/UX designer.
- Advanced mastery of Figma, including auto-layout, components, variables, and prototyping.
- Experience styling CSS, HTML or understanding development constraints is a big plus.
      `,
      applyLink: "https://pixelperfect.design/careers/designer",
      officialSite: "https://pixelperfect.design"
    },
    {
      id: "corp-job-4",
      title: "Data Analyst & Reporting Intern",
      company: "InsightMetrics Ltd",
      logoText: "IM",
      logoBg: "#10b981",
      location: "Remote (India)",
      jobType: "Internship",
      salary: "₹25,000 - ₹35,000 / month",
      experience: "Fresher",
      tags: ["Excel", "SQL", "Tableau", "Python"],
      shortInfo: "Exciting opportunity for data enthusiasts to analyze business datasets, generate custom dashboards, and present insights.",
      description: `
#### About the Role
We are seeking a detail-oriented Data Analyst Intern. You will work alongside senior business analysts to clean datasets, automate reports, and build visual dashboards.

#### Key Responsibilities
- Pull, clean, and consolidate database data from multiple sources.
- Help maintain and build interactive Tableau/PowerBI reporting dashboards.
- Analyze trends in client engagement and support reporting demands.
- Perform ad-hoc analysis to support operational decision-making.

#### Requirements & Qualifications
- Currently pursuing or recently graduated with a degree in Mathematics, Statistics, Computer Science, Economics, or related fields.
- Strong proficiency in SQL (joins, aggregations, CTEs) and Microsoft Excel.
- Basic understanding of Python (Pandas) and visualization tools (Tableau/PowerBI).
- Self-starter with high analytical curiosity.
      `,
      applyLink: "https://insights.co/interns/apply",
      officialSite: "https://insightmetrics.com"
    },
    {
      id: "corp-job-5",
      title: "DevOps & Cloud Engineer",
      company: "CloudScale Systems",
      logoText: "CS",
      logoBg: "#8b5cf6",
      location: "Pune, India",
      jobType: "Full-Time",
      salary: "₹12,0,000 - ₹17,00,000 / year",
      experience: "3+ Years",
      tags: ["Docker", "Kubernetes", "CI/CD", "Terraform"],
      shortInfo: "Design and implement stable continuous integration/delivery processes and manage scalable cloud server architecture.",
      description: `
#### About the Role
CloudScale is looking for a DevOps Engineer to strengthen our automated deployment pipelines. You will focus on scaling Kubernetes clusters, deploying Infrastructure as Code (IaC), and improving system uptime.

#### Key Responsibilities
- Architect, build, and optimize secure and reliable CI/CD pipelines (GitHub Actions, Jenkins).
- Manage and monitor container deployments in production environments using Kubernetes (EKS).
- Write and deploy Infrastructure as Code templates using Terraform.
- Collaborate with development teams to support rapid release cycles.

#### Requirements & Qualifications
- 3+ years of experience in DevOps or Cloud Administration.
- Deep expertise in Docker, Kubernetes, and Helm charts.
- Hands-on experience with cloud platforms, preferably AWS or Google Cloud.
- Strong scripting knowledge (Bash, Python).
- Familiarity with monitoring setups (Prometheus, Grafana, ELK Stack).
      `,
      applyLink: "https://cloudscale.io/devops-career",
      officialSite: "https://cloudscale.io"
    }
  ]
};
export default PORTAL_DATA;
