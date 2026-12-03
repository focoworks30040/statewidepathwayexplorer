// Forsyth County data for the FOCO Works Pathway Explorer layout.
//
// Industries, school programs, high-school pathways, employers, and the local
// careers (with Forsyth pay ranges) come from the FOCO Works Pathway Explorer
// (focoworkspathwayexplorer.com), a Forsyth County Chamber of Commerce resource.
// Careers marked local: false are statewide roles added so students can see the
// whole team around a familiar job; their pay is an approximate Georgia median.
//
// highDemand lists occupations (by SOC code) from Georgia's High-Demand Career
// List; a career with a matching "soc" is marked "Georgia High-Demand Career".
//
// tcsgPrograms lists programs at every Technical College System of Georgia
// college, by industry, for the "additional education options" view.
//
// usgPrograms lists university programs (University System of Georgia, then
// private Georgia colleges), by industry, for the university options view.
//
// Each career's fcsPathways lists the Forsyth County Schools CTAE pathways that
// lead to it (the original FOCO Works mapping where it exists).
//
// Edit this file directly to change what the site shows.
window.FOCO = {
 "careers": {
  "welder": {
   "title": "Welder",
   "inds": [
    "mfg"
   ],
   "local": true,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "Very high",
   "gem": false,
   "summary": "Joins metal for ships, pipelines, buildings, and cars. Skilled welders can travel the world — or start their own business.",
   "pay": "$42,000–$65,000",
   "payShort": "$42K–$65K",
   "wage": 53500,
   "learn": "Lanier Tech Welding & Joining Technology or equivalent certificate",
   "dayText": "You read blueprints, set up welding equipment, and join metal parts for local manufacturers. Mornings often involve inspecting completed welds and adjusting settings for precision work. High demand and strong overtime opportunities.",
   "programs": [
    {
     "school": "lanier",
     "name": "Welding & Joining Technology"
    }
   ],
   "employers": [
    "Precision Welding Group",
    "American BOA Inc",
    "Dependable Tube Bending LLC",
    "Flex Fab Inc.",
    "Motovario Corporation"
   ],
   "also": [
    "cnc",
    "maintenancetech"
   ],
   "fcsPathways": [
    "Engineering & Technology",
    "Construction & Carpentry"
   ]
  },
  "cnc": {
   "title": "CNC Machinist",
   "inds": [
    "mfg"
   ],
   "local": true,
   "edu": "assoc",
   "years": "1–2 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Programs computer-controlled machines that cut metal into precise parts for jets, cars, and medical devices.",
   "pay": "$40,000–$62,000",
   "payShort": "$40K–$62K",
   "wage": 51000,
   "learn": "Lanier Tech Precision Machining & Manufacturing",
   "dayText": "You program and operate CNC equipment to cut metal parts to exact tolerances. Work includes reading technical drawings, setting up tooling, and checking finished parts with measuring instruments.",
   "programs": [
    {
     "school": "fcs",
     "name": "Automotive Technology"
    },
    {
     "school": "lanier",
     "name": "Precision Machining & Manufacturing"
    }
   ],
   "employers": [
    "DMAC Industries, Inc",
    "Precision Welding Group",
    "Dependable Tube Bending LLC",
    "S & S Technical, LLC"
   ],
   "also": [
    "welder",
    "qualitytech",
    "mecheng"
   ],
   "fcsPathways": [
    "Automotive Technology"
   ],
   "soc": "51-4041"
  },
  "mechatronics": {
   "title": "Mechatronics Technician",
   "inds": [
    "mfg",
    "tech"
   ],
   "local": true,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "Very high",
   "gem": true,
   "summary": "Part mechanic, part electrician, part programmer — builds and maintains automated production lines.",
   "pay": "$45,000–$72,000",
   "payShort": "$45K–$72K",
   "wage": 58500,
   "learn": "Lanier Tech Mechatronics Technology (A.A.S.)",
   "dayText": "You maintain and troubleshoot automated production lines — part electrical, part mechanical, part software. A typical shift might involve diagnosing a sensor fault, then programming a small fix on a PLC.",
   "programs": [
    {
     "school": "fcs",
     "name": "Mechatronics"
    },
    {
     "school": "lanier",
     "name": "Mechatronics Technology (A.A.S.)"
    },
    {
     "school": "lanier",
     "name": "Automation Technology (A.A.S.)"
    },
    {
     "school": "lanier",
     "name": "Electrical Systems Technology"
    },
    {
     "school": "lanier",
     "name": "Building Automation Systems"
    }
   ],
   "employers": [
    "Siemens Corporation",
    "Kamstrup Water Metering LLC",
    "FUTURA North America Inc.",
    "L3 Harris"
   ],
   "also": [
    "maintenancetech",
    "robotics",
    "mecheng",
    "evtech"
   ],
   "fcsPathways": [
    "Mechatronics"
   ]
  },
  "automationtech": {
   "title": "Automation Technician",
   "inds": [
    "mfg",
    "tech"
   ],
   "local": true,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "Very high",
   "gem": true,
   "summary": "Installs, programs, and services the robots and automated assembly lines in Forsyth County plants.",
   "pay": "$48,000–$76,000",
   "payShort": "$48K–$76K",
   "wage": 62000,
   "learn": "Lanier Tech Automation Technology (A.A.S.) or Mechatronics",
   "dayText": "You install, program, and service robotic systems and automated assembly equipment. Forsyth County's manufacturing base — especially electronics and machining — keeps demand high year-round.",
   "programs": [
    {
     "school": "fcs",
     "name": "Engineering & Technology"
    },
    {
     "school": "fcs",
     "name": "Mechatronics"
    },
    {
     "school": "lanier",
     "name": "Mechatronics Technology (A.A.S.)"
    },
    {
     "school": "lanier",
     "name": "Automation Technology (A.A.S.)"
    },
    {
     "school": "lanier",
     "name": "Electrical Systems Technology"
    },
    {
     "school": "lanier",
     "name": "Building Automation Systems"
    },
    {
     "school": "ung",
     "name": "Engineering Technology (A.S.)"
    }
   ],
   "employers": [
    "Siemens Corporation",
    "Rockwell Automation",
    "Container Automation Systems",
    "AGILOX North America"
   ],
   "also": [
    "mechatronics",
    "robotics",
    "electricaltech"
   ],
   "fcsPathways": [
    "Engineering & Technology",
    "Mechatronics"
   ]
  },
  "mfgeng": {
   "title": "Manufacturing Engineer",
   "inds": [
    "mfg"
   ],
   "local": true,
   "edu": "bach",
   "years": "2–4 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Designs how products get made — then makes the process faster, safer, and higher quality.",
   "pay": "$62,000–$92,000",
   "payShort": "$62K–$92K",
   "wage": 77000,
   "learn": "UNG Engineering Technology (A.S.) or B.S. Engineering",
   "dayText": "You design production processes, improve efficiency, and solve quality problems on the floor. Expect a mix of desk work analyzing data and time walking the line with operators.",
   "programs": [
    {
     "school": "fcs",
     "name": "Engineering & Technology"
    },
    {
     "school": "ung",
     "name": "Engineering (A.S.)"
    },
    {
     "school": "ung",
     "name": "Engineering Technology (A.S.)"
    },
    {
     "school": "ung",
     "name": "Technology Management (B.A.S.)"
    },
    {
     "school": "ung",
     "name": "Digital Design & Fabrication Certificate"
    }
   ],
   "employers": [
    "Siemens Corporation",
    "L3 Harris",
    "Kamstrup Water Metering LLC",
    "FUTURA North America Inc."
   ],
   "also": [
    "indeng",
    "mecheng",
    "qualitytech",
    "drafter"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "qualitytech": {
   "title": "Quality Control Technician",
   "inds": [
    "mfg"
   ],
   "local": true,
   "edu": "assoc",
   "years": "1–2 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Makes sure every product meets the standard — measuring, testing, and stopping defects before they ship.",
   "pay": "$38,000–$55,000",
   "payShort": "$38K–$55K",
   "wage": 46500,
   "learn": "Lanier Tech Precision Machining or any manufacturing certificate",
   "dayText": "You measure and test finished parts using calipers, gauges, and inspection software to verify they meet spec. Attention to detail is the core skill — a missed defect can affect safety.",
   "programs": [
    {
     "school": "fcs",
     "name": "Automotive Technology"
    },
    {
     "school": "fcs",
     "name": "Heavy Equipment Operations"
    },
    {
     "school": "fcs",
     "name": "Construction & Carpentry"
    },
    {
     "school": "lanier",
     "name": "Precision Machining & Manufacturing"
    }
   ],
   "employers": [
    "Precision Welding Group",
    "DMAC Industries, Inc",
    "S & S Technical, LLC",
    "Flex Fab Inc."
   ],
   "also": [
    "indeng",
    "cnc",
    "foodscientist"
   ],
   "fcsPathways": [
    "Automotive Technology",
    "Heavy Equipment Operations",
    "Construction & Carpentry"
   ],
   "soc": "51-9061"
  },
  "drafter": {
   "title": "Drafter / CAD Designer",
   "inds": [
    "mfg"
   ],
   "local": true,
   "edu": "assoc",
   "years": "1–2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Turns engineers' ideas into precise 2D and 3D models that go straight to the shop floor.",
   "pay": "$44,000–$66,000",
   "payShort": "$44K–$66K",
   "wage": 55000,
   "learn": "Lanier Tech Drafting Technology or FCS Engineering & Technology pathway",
   "dayText": "You translate engineer sketches and verbal specs into precise 2D and 3D digital models using AutoCAD or SolidWorks. Files you produce go directly to the shop floor.",
   "programs": [
    {
     "school": "fcs",
     "name": "Engineering & Technology"
    },
    {
     "school": "lanier",
     "name": "Drafting Technology"
    },
    {
     "school": "ung",
     "name": "Engineering (A.S.)"
    },
    {
     "school": "ung",
     "name": "Digital Design & Fabrication Certificate"
    }
   ],
   "employers": [
    "MRI Next Generation Manufacturing",
    "L3 Harris",
    "Dieffenbacher USA, Inc."
   ],
   "also": [
    "mfgeng",
    "mecheng",
    "cnc"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "electricaltech": {
   "title": "Electrical Systems Tech",
   "inds": [
    "mfg"
   ],
   "local": true,
   "edu": "assoc",
   "years": "1–2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Wires and troubleshoots the control panels and electrical systems that keep production running.",
   "pay": "$44,000–$68,000",
   "payShort": "$44K–$68K",
   "wage": 56000,
   "learn": "Lanier Tech Electrical Systems Technology or FCS Engineering & Technology pathway",
   "dayText": "You install, wire, and troubleshoot the electrical systems and control panels that keep production equipment running. Work ranges from new equipment installs to emergency repairs on the plant floor.",
   "programs": [],
   "employers": [
    "Siemens Corporation",
    "Kamstrup Water Metering LLC",
    "Swagelok",
    "Sterling Deaerator Company"
   ],
   "also": [
    "mechatronics",
    "automationtech",
    "eleceng"
   ],
   "fcsPathways": [
    "Engineering & Technology",
    "Mechatronics"
   ],
   "soc": "17-3023"
  },
  "rn": {
   "title": "Registered Nurse",
   "inds": [
    "health"
   ],
   "local": true,
   "edu": "assoc",
   "years": "2–4 yrs",
   "demand": "Very high",
   "gem": false,
   "summary": "The heartbeat of every hospital. Cares for patients, gives medications, and coordinates the care team. Georgia needs thousands more.",
   "pay": "$60,000–$88,000",
   "payShort": "$60K–$88K",
   "wage": 74000,
   "learn": "Lanier Tech A.S. in Nursing (ASN) or UNG BSN",
   "dayText": "Your day moves fast — assessing patients, administering medications, and coordinating care across a busy floor. Forsyth's hospitals and urgent care clinics are among the county's largest employers.",
   "programs": [
    {
     "school": "fcs",
     "name": "Allied Health & Medicine"
    },
    {
     "school": "fcs",
     "name": "Public Health"
    },
    {
     "school": "lanier",
     "name": "Associate of Science in Nursing"
    },
    {
     "school": "lanier",
     "name": "Practical Nursing"
    },
    {
     "school": "ung",
     "name": "Nursing (BSN)"
    }
   ],
   "employers": [
    "Northside Hospital-Forsyth",
    "Northeast Georgia Health System",
    "Wellstar North Fulton Medical Center",
    "Encompass Health Rehabilitation Hospital"
   ],
   "also": [
    "lpn",
    "np",
    "crna",
    "cna"
   ],
   "soc": "29-1141",
   "fcsPathways": [
    "Allied Health & Medicine",
    "Public Health"
   ]
  },
  "dentalhyg": {
   "title": "Dental Hygienist",
   "inds": [
    "health"
   ],
   "local": true,
   "edu": "assoc",
   "years": "2–3 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Cleans teeth, takes X-rays, and teaches healthy habits — great pay and flexible schedules.",
   "pay": "$58,000–$80,000",
   "payShort": "$58K–$80K",
   "wage": 69000,
   "learn": "Lanier Tech Dental Hygiene (A.A.S.)",
   "dayText": "You clean teeth, take X-rays, and screen patients for gum disease and oral cancer — often seeing six or more patients per day in one of Forsyth County's many dental practices.",
   "programs": [
    {
     "school": "lanier",
     "name": "Dental Hygiene & Dental Assisting"
    }
   ],
   "employers": [
    "Bragg Dental",
    "Serenity Orthodontics",
    "Cumming Pediatric Dentistry & Orthodontics",
    "HOPE Primary Care & Dentistry"
   ],
   "also": [
    "dentist",
    "radtech",
    "dentalasst"
   ],
   "soc": "29-1292",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "medassist": {
   "title": "Medical Assistant",
   "inds": [
    "health"
   ],
   "local": true,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "Very high",
   "gem": false,
   "summary": "Keeps doctors' offices running — takes vitals, gives shots, and handles patient records.",
   "pay": "$32,000–$46,000",
   "payShort": "$32K–$46K",
   "wage": 39000,
   "learn": "Lanier Tech Medical Assisting (diploma or A.A.S.)",
   "dayText": "You room patients, take vitals, assist physicians during exams, and handle administrative tasks like scheduling and insurance forms. A great entry point into healthcare.",
   "programs": [
    {
     "school": "fcs",
     "name": "Allied Health & Medicine"
    },
    {
     "school": "fcs",
     "name": "Sports Medicine"
    },
    {
     "school": "fcs",
     "name": "Mental Health Professional"
    },
    {
     "school": "fcs",
     "name": "Public Health"
    },
    {
     "school": "lanier",
     "name": "Medical Assisting"
    },
    {
     "school": "lanier",
     "name": "Physical Therapist Assistant (A.A.S.)"
    },
    {
     "school": "lanier",
     "name": "Health Information Management"
    },
    {
     "school": "ung",
     "name": "Health Informatics & Administration"
    },
    {
     "school": "ung",
     "name": "Human Services Delivery & Administration"
    }
   ],
   "employers": [
    "HOPE Primary Care & Dentistry",
    "Northeast Georgia Health System",
    "Northside Hospital-Forsyth",
    "Children's Healthcare of Atlanta Forsyth"
   ],
   "also": [
    "lpn",
    "pa",
    "phlebotomist"
   ],
   "soc": "31-9092",
   "fcsPathways": [
    "Allied Health & Medicine",
    "Sports Medicine",
    "Mental Health Professional",
    "Public Health"
   ]
  },
  "paramedic": {
   "title": "EMT / Paramedic",
   "inds": [
    "health"
   ],
   "local": true,
   "edu": "assoc",
   "years": "1–2 yrs",
   "demand": "High",
   "gem": false,
   "summary": "The first medical provider on scene of emergencies — treating patients in the ambulance on the way to the ER.",
   "pay": "$34,000–$56,000",
   "payShort": "$34K–$56K",
   "wage": 45000,
   "learn": "Lanier Tech EMS Education (EMT or Paramedic certificate)",
   "dayText": "You respond to 911 calls, stabilize patients, and transport them to care. Shifts are high-energy and unpredictable — Forsyth County's rapid growth keeps call volume rising.",
   "programs": [
    {
     "school": "fcs",
     "name": "Sports Medicine"
    },
    {
     "school": "fcs",
     "name": "Emergency Medical Technician"
    },
    {
     "school": "lanier",
     "name": "EMS Education"
    },
    {
     "school": "ung",
     "name": "Kinesiology (A.S. & B.S.)"
    }
   ],
   "employers": [
    "Central EMS",
    "Northeast Georgia Health System"
   ],
   "also": [
    "rn",
    "pa"
   ],
   "fcsPathways": [
    "Sports Medicine",
    "Emergency Medical Technician",
    "Emergency Medical Responder"
   ]
  },
  "radtech": {
   "title": "Radiologic Technologist",
   "inds": [
    "health",
    "bio"
   ],
   "local": true,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Takes the X-rays, CT, and MRI scans doctors use to find broken bones, tumors, and more.",
   "pay": "$52,000–$74,000",
   "payShort": "$52K–$74K",
   "wage": 63000,
   "learn": "Lanier Tech Radiologic Technology / CT (A.A.S.)",
   "dayText": "You position patients and operate X-ray, CT, and MRI equipment to produce the diagnostic images doctors use to guide treatment. Precision and patient communication are both key.",
   "programs": [
    {
     "school": "lanier",
     "name": "Radiologic Technology / CT"
    },
    {
     "school": "ung",
     "name": "Clinical Health Sciences (A.S.)"
    }
   ],
   "employers": [
    "Northside Hospital-Forsyth",
    "Northeast Georgia Health System",
    "Advanced Imaging Centers"
   ],
   "also": [
    "sonographer",
    "physician",
    "surgtech"
   ],
   "soc": "29-2034",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "pta": {
   "title": "Physical Therapist Assistant",
   "inds": [
    "health"
   ],
   "local": true,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Works hands-on with patients to carry out their therapy plan — with just a two-year degree.",
   "pay": "$50,000–$66,000",
   "payShort": "$50K–$66K",
   "wage": 58000,
   "learn": "Lanier Tech Physical Therapist Assistant (A.A.S.)",
   "dayText": "You guide patients through exercises and treatments prescribed by a physical therapist, track progress, and help people recover mobility after injury or surgery. Most days are spent hands-on in a clinic or rehab setting.",
   "programs": [],
   "employers": [
    "Encompass Health Rehabilitation Hospital",
    "Northside Hospital-Forsyth",
    "Northeast Georgia Health System"
   ],
   "also": [
    "pt",
    "athletictrainer",
    "ota"
   ],
   "soc": "31-2021",
   "fcsPathways": [
    "Sports Medicine",
    "Allied Health & Medicine"
   ]
  },
  "healthinfo": {
   "title": "Health Information Specialist",
   "inds": [
    "health"
   ],
   "local": true,
   "edu": "assoc",
   "years": "1–2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Keeps patient records accurate, coded, and secure — the behind-the-scenes job every clinic depends on.",
   "pay": "$38,000–$58,000",
   "payShort": "$38K–$58K",
   "wage": 48000,
   "learn": "Lanier Tech Health Information Management",
   "dayText": "You manage patient records, code diagnoses and procedures for billing, and make sure health data stays accurate and secure under HIPAA rules. A behind-the-scenes role essential to every clinic and hospital.",
   "programs": [],
   "employers": [
    "Northside Hospital-Forsyth",
    "Northeast Georgia Health System",
    "Wellstar North Fulton Medical Center"
   ],
   "also": [
    "medassist",
    "dataanalyst"
   ],
   "soc": "29-2072",
   "fcsPathways": [
    "Allied Health & Medicine",
    "Computer Science & IT"
   ]
  },
  "phlebotomist": {
   "title": "Phlebotomist",
   "inds": [
    "health",
    "bio"
   ],
   "local": true,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "gem": false,
   "summary": "Draws blood for tests, donations, and transfusions — a fast way to start working in healthcare.",
   "pay": "$30,000–$42,000",
   "payShort": "$30K–$42K",
   "wage": 36000,
   "learn": "FCS Phlebotomy pathway or Lanier Tech certificate",
   "dayText": "You draw blood specimens for lab testing — a fast-paced role with lots of patient interaction across hospitals, clinics, and standalone lab sites.",
   "programs": [
    {
     "school": "fcs",
     "name": "Clinical Lab"
    },
    {
     "school": "fcs",
     "name": "Phlebotomy"
    },
    {
     "school": "lanier",
     "name": "Phlebotomy"
    }
   ],
   "employers": [
    "LabCorp",
    "Quest Diagnostics",
    "Northside Hospital-Forsyth",
    "Children's Healthcare of Atlanta Forsyth"
   ],
   "also": [
    "medlabtech",
    "cna",
    "medassist"
   ],
   "soc": "31-9097",
   "fcsPathways": [
    "Clinical Lab",
    "Phlebotomy"
   ]
  },
  "labtech": {
   "title": "Lab Technician",
   "inds": [
    "bio",
    "health"
   ],
   "local": true,
   "edu": "assoc",
   "years": "2–4 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Runs the tests on blood and tissue samples that tell doctors what's going on.",
   "pay": "$38,000–$58,000",
   "payShort": "$38K–$58K",
   "wage": 48000,
   "learn": "Lanier Tech or UNG Clinical Health Sciences / Biology",
   "dayText": "You run tests on blood, tissue, and other specimens using analyzers and microscopes, then report results to physicians. Forsyth's growing lab and life-sciences sector has strong demand.",
   "programs": [
    {
     "school": "fcs",
     "name": "Clinical Lab"
    },
    {
     "school": "ung",
     "name": "Clinical Health Sciences (A.S.)"
    },
    {
     "school": "fcs",
     "name": "Biotechnology"
    },
    {
     "school": "fcs",
     "name": "Public Health"
    },
    {
     "school": "lanier",
     "name": "Medical lab support coursework"
    }
   ],
   "employers": [
    "LabCorp",
    "Quest Diagnostics",
    "Diagnostic Solutions Laboratory",
    "Omega Molecular Laboratories"
   ],
   "also": [
    "medlabtech",
    "phlebotomist",
    "researchasst"
   ],
   "soc": "29-2018",
   "fcsPathways": [
    "Clinical Lab",
    "Biotechnology",
    "Public Health"
   ]
  },
  "biologist": {
   "title": "Biologist",
   "inds": [
    "bio"
   ],
   "local": true,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "Growing",
   "gem": false,
   "summary": "Designs experiments and studies living things — the research behind new medicines and medical devices.",
   "pay": "$50,000–$78,000",
   "payShort": "$50K–$78K",
   "wage": 64000,
   "learn": "UNG Biology (B.S.) or Chemistry (B.S.)",
   "dayText": "You design and conduct experiments, analyze data, and write reports in a laboratory or field setting. Entry-level roles often support senior researchers at biotech and pharmaceutical firms.",
   "programs": [
    {
     "school": "ung",
     "name": "Biology (B.S.)"
    },
    {
     "school": "ung",
     "name": "Chemistry (B.S.)"
    },
    {
     "school": "ung",
     "name": "Chemistry with Biochemistry Concentration"
    }
   ],
   "employers": [
    "SYENSQO",
    "Alimera Sciences",
    "Children's Healthcare of Atlanta (Research)"
   ],
   "also": [
    "chemist",
    "researchasst",
    "labtech"
   ],
   "fcsPathways": [
    "Biotechnology"
   ]
  },
  "chemist": {
   "title": "Chemist / Biochemist",
   "inds": [
    "bio"
   ],
   "local": true,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "Growing",
   "gem": false,
   "summary": "Analyzes and develops chemical compounds for products, medicines, and quality programs.",
   "pay": "$52,000–$82,000",
   "payShort": "$52K–$82K",
   "wage": 67000,
   "learn": "UNG Chemistry (B.S.) or Chemistry with Biochemistry Concentration",
   "dayText": "You run chemical analyses, formulate or test compounds, and document results to support product development or quality programs. Work happens mostly in a lab, often alongside biologists and engineers.",
   "programs": [],
   "employers": [
    "SYENSQO",
    "Alimera Sciences"
   ],
   "also": [
    "biologist",
    "qcanalyst",
    "chemeng"
   ],
   "fcsPathways": [
    "Biotechnology",
    "Clinical Lab"
   ]
  },
  "qcanalyst": {
   "title": "Quality Control Analyst",
   "inds": [
    "bio",
    "mfg"
   ],
   "local": true,
   "edu": "assoc",
   "years": "2–4 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Tests materials and finished products to make sure everything meets safety and quality standards.",
   "pay": "$42,000–$62,000",
   "payShort": "$42K–$62K",
   "wage": 52000,
   "learn": "UNG Clinical Health Sciences (A.S.) or Lanier Tech lab coursework",
   "dayText": "You test raw materials and finished products against specifications, document results, and flag anything out of range. Strong attention to detail keeps manufacturers and labs compliant with safety standards.",
   "programs": [],
   "employers": [
    "SYENSQO",
    "River Valley Ingredients",
    "Healthy Vending Options, Inc"
   ],
   "also": [
    "qualitytech",
    "chemist",
    "labtech"
   ],
   "fcsPathways": [
    "Biotechnology",
    "Clinical Lab"
   ]
  },
  "researchasst": {
   "title": "Research Assistant",
   "inds": [
    "bio"
   ],
   "local": true,
   "edu": "bach",
   "years": "2–4 yrs",
   "demand": "Growing",
   "gem": true,
   "summary": "Supports scientists by preparing samples, running assays, and recording data — a launch pad for a lab career.",
   "pay": "$35,000–$52,000",
   "payShort": "$35K–$52K",
   "wage": 43500,
   "learn": "UNG Biology, Chemistry, or Clinical Health Sciences",
   "dayText": "You support scientists by preparing samples, maintaining equipment, recording data, and running standard assays. A strong launching pad for graduate school or a lab scientist role.",
   "programs": [
    {
     "school": "fcs",
     "name": "Biotechnology"
    },
    {
     "school": "ung",
     "name": "Biology (B.S.)"
    },
    {
     "school": "ung",
     "name": "Chemistry (B.S.)"
    },
    {
     "school": "ung",
     "name": "Chemistry with Biochemistry Concentration"
    }
   ],
   "employers": [
    "SYENSQO",
    "Children's Healthcare of Atlanta (Research)",
    "Alimera Sciences"
   ],
   "also": [
    "biologist",
    "labtech"
   ],
   "fcsPathways": [
    "Biotechnology"
   ]
  },
  "vettech": {
   "title": "Veterinary Technician",
   "inds": [
    "bio",
    "health"
   ],
   "local": true,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "High",
   "gem": false,
   "summary": "The nurse of the animal world — assists in surgery, takes X-rays, and runs lab tests for vets.",
   "pay": "$32,000–$48,000",
   "payShort": "$32K–$48K",
   "wage": 40000,
   "learn": "Lanier Tech or FCS Veterinary Science pathway",
   "dayText": "You assist veterinarians with exams, anesthesia, lab work, and patient care in small-animal clinics across Forsyth. Busy practices often have openings year-round.",
   "programs": [
    {
     "school": "fcs",
     "name": "Veterinary Science"
    }
   ],
   "employers": [
    "Homestead Animal Hospital",
    "Vickery Animal Hospital"
   ],
   "also": [
    "vet"
   ],
   "fcsPathways": [
    "Veterinary Science"
   ]
  },
  "pharmtech": {
   "title": "Pharmacy Technician",
   "inds": [
    "bio",
    "health"
   ],
   "local": true,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "gem": false,
   "summary": "Fills prescriptions, manages inventory, and helps pharmacists serve patients. A great first step toward pharmacy school.",
   "pay": "$32,000–$46,000",
   "payShort": "$32K–$46K",
   "wage": 39000,
   "learn": "FCS Clinical Lab or pharmacy tech certificate",
   "dayText": "You fill prescriptions, manage inventory, and work with insurance companies under a pharmacist's supervision. Community pharmacies and hospital settings both hire from Forsyth programs.",
   "programs": [],
   "employers": [
    "Magnolia Pharmacy"
   ],
   "also": [
    "pharmacist",
    "medassist"
   ],
   "soc": "29-2052",
   "fcsPathways": [
    "Clinical Lab",
    "Allied Health & Medicine"
   ]
  },
  "marketing": {
   "title": "Marketing Specialist",
   "inds": [
    "pro"
   ],
   "local": true,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Creates campaigns, runs social media, and uses data to grow a brand — for agencies and in-house teams.",
   "pay": "$44,000–$72,000",
   "payShort": "$44K–$72K",
   "wage": 58000,
   "learn": "UNG Marketing (B.B.A.) or FCS Digital Media & Communications",
   "dayText": "You create campaigns, manage social media, analyze performance data, and coordinate with designers and copywriters. Forsyth's cluster of agencies and in-house marketing teams are active hirers.",
   "programs": [
    {
     "school": "fcs",
     "name": "Marketing"
    },
    {
     "school": "fcs",
     "name": "Digital Media & Communications"
    },
    {
     "school": "lanier",
     "name": "Digital Marketing Certificate"
    },
    {
     "school": "ung",
     "name": "Marketing (B.B.A.)"
    },
    {
     "school": "ung",
     "name": "Communication (B.A.)"
    }
   ],
   "employers": [
    "AWE! Creative & Marketing",
    "Because Mom Marketing & Social Agency",
    "Newton Simon Advertising",
    "Conquest Strategic Marketing",
    "Yonder Agency",
    "Renaissance Marketing"
   ],
   "also": [
    "accountexec",
    "graphicdesigner",
    "uxdesigner"
   ],
   "fcsPathways": [
    "Marketing",
    "Digital Media & Communications"
   ],
   "soc": "13-1161"
  },
  "businessanalyst": {
   "title": "Business Analyst",
   "inds": [
    "pro",
    "tech"
   ],
   "local": true,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Finds where a business can work better and shows leaders how to fix it, using data.",
   "pay": "$52,000–$82,000",
   "payShort": "$52K–$82K",
   "wage": 67000,
   "learn": "UNG Business Administration (B.B.A.) or Accounting",
   "dayText": "You gather data on processes or performance, identify inefficiencies, and present recommendations to leadership. A role that bridges IT and operations at companies headquartered in Forsyth.",
   "programs": [
    {
     "school": "fcs",
     "name": "Business & Entrepreneurship"
    },
    {
     "school": "ung",
     "name": "Business Administration (B.B.A.)"
    }
   ],
   "employers": [
    "AutomationDirect",
    "DataScan",
    "1st Franklin Financial Corporation",
    "Sawnee EMC"
   ],
   "also": [
    "dataanalyst",
    "projectmgr",
    "opsmgr"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "soc": "13-1111"
  },
  "financialadvisor": {
   "title": "Financial Advisor",
   "inds": [
    "pro"
   ],
   "local": true,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Helps families and businesses plan for retirement, investments, and big money decisions.",
   "pay": "$48,000–$90,000+",
   "payShort": "$48K–$90K+",
   "wage": 69000,
   "learn": "UNG Business Administration or Accounting (B.B.A.)",
   "dayText": "You help individuals and businesses plan for retirement, investments, and insurance needs. Many Forsyth County residents work with local advisors — a strong market for new professionals.",
   "programs": [
    {
     "school": "fcs",
     "name": "Finance & Accounting"
    },
    {
     "school": "lanier",
     "name": "Accounting Technology"
    },
    {
     "school": "ung",
     "name": "Accounting (B.B.A.)"
    }
   ],
   "employers": [
    "1st Franklin Financial Corporation",
    "Phoenix Benefits Management"
   ],
   "also": [
    "accountant",
    "finanalyst",
    "actuary"
   ],
   "fcsPathways": [
    "Finance & Accounting"
   ]
  },
  "sales": {
   "title": "Sales Professional",
   "inds": [
    "pro",
    "tech"
   ],
   "local": true,
   "edu": "cert",
   "years": "0–4 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Finds new clients and builds relationships — with pay that grows with your results.",
   "pay": "$40,000–$85,000+ (with commission)",
   "payShort": "$40K–$85K+",
   "wage": 62500,
   "learn": "Any business or communications degree; FCS Business & Entrepreneurship pathway",
   "dayText": "You prospect for new clients, present solutions, and manage account relationships. Forsyth's HQ companies and agencies offer both inside and field sales roles.",
   "programs": [],
   "employers": [
    "Sandler Sales Institute",
    "Schooley Mitchell of Cumming",
    "OUTFRONT Media",
    "CarShield"
   ],
   "also": [
    "accountexec",
    "marketing"
   ],
   "fcsPathways": [
    "Marketing",
    "Business & Entrepreneurship"
   ]
  },
  "projectmgr": {
   "title": "Project Manager",
   "inds": [
    "pro",
    "tech"
   ],
   "local": true,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Keeps projects on time and on budget by organizing the people, tasks, and money.",
   "pay": "$60,000–$95,000",
   "payShort": "$60K–$95K",
   "wage": 77500,
   "learn": "UNG Business Administration or Organizational Leadership; Lanier Tech Project Management Certificate",
   "dayText": "You scope projects, assign tasks, manage budgets, and keep teams on schedule. PM roles appear across every industry — manufacturing, healthcare IT, and professional services all need them.",
   "programs": [
    {
     "school": "lanier",
     "name": "Project Management Certificate"
    }
   ],
   "employers": [
    "MainStreet400",
    "Riptide LLC",
    "Macrovey",
    "Syclone IT"
   ],
   "also": [
    "opsmgr",
    "businessanalyst"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "soc": "13-1082"
  },
  "hrspecialist": {
   "title": "HR Generalist",
   "inds": [
    "pro"
   ],
   "local": true,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Recruits, hires, and supports the people who make a company work.",
   "pay": "$46,000–$68,000",
   "payShort": "$46K–$68K",
   "wage": 57000,
   "learn": "UNG Business Administration or Organizational Leadership (B.A.S.)",
   "dayText": "You handle recruiting, onboarding, benefits administration, and employee relations for a company or division. Many of Forsyth's larger employers and HQ companies hire HR staff locally.",
   "programs": [
    {
     "school": "lanier",
     "name": "Business Management (A.A.S.)"
    },
    {
     "school": "ung",
     "name": "Organizational Leadership (B.A.S.)"
    }
   ],
   "employers": [
    "AutomationDirect",
    "Sawnee EMC",
    "Hoover Precision Products"
   ],
   "also": [
    "accountant",
    "payrollspec"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "soc": "13-1071"
  },
  "opsmgr": {
   "title": "Operations Manager",
   "inds": [
    "pro",
    "mfg"
   ],
   "local": true,
   "edu": "bach",
   "years": "4+ yrs",
   "demand": "High",
   "gem": false,
   "summary": "Runs the day-to-day of a business — staffing, supply chain, facilities, and quality.",
   "pay": "$60,000–$98,000",
   "payShort": "$60K–$98K",
   "wage": 79000,
   "learn": "UNG Business Administration (B.B.A.) or Technology Management (B.A.S.)",
   "dayText": "You oversee day-to-day business functions — staffing, supply chain, facilities, and quality. A senior role reachable within 5–8 years from entry-level positions at local companies.",
   "programs": [
    {
     "school": "fcs",
     "name": "Heavy Equipment Operations"
    },
    {
     "school": "fcs",
     "name": "Construction & Carpentry"
    },
    {
     "school": "ung",
     "name": "Technology Management (B.A.S.)"
    },
    {
     "school": "fcs",
     "name": "Business & Entrepreneurship"
    },
    {
     "school": "lanier",
     "name": "Business Management (A.A.S.)"
    },
    {
     "school": "ung",
     "name": "Business Administration (B.B.A.)"
    },
    {
     "school": "ung",
     "name": "Organizational Leadership (B.A.S.)"
    }
   ],
   "employers": [
    "AutomationDirect",
    "River Valley Ingredients",
    "Metcam",
    "Hansgrohe USA"
   ],
   "also": [
    "projectmgr",
    "mfgeng",
    "businessanalyst"
   ],
   "fcsPathways": [
    "Heavy Equipment Operations",
    "Construction & Carpentry",
    "Business & Entrepreneurship"
   ],
   "soc": "11-1021"
  },
  "accountexec": {
   "title": "Account Executive",
   "inds": [
    "pro"
   ],
   "local": true,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Manages a portfolio of client accounts and makes sure every campaign or contract delivers.",
   "pay": "$45,000–$80,000+ (with commission)",
   "payShort": "$45K–$80K+",
   "wage": 62500,
   "learn": "UNG Marketing (B.B.A.) or Communication (B.A.); FCS Marketing pathway",
   "dayText": "You manage a portfolio of client accounts — checking in regularly, spotting upsell opportunities, and making sure campaigns or contracts deliver results. Strong communication skills matter as much as the numbers.",
   "programs": [],
   "employers": [
    "AWE! Creative & Marketing",
    "Newton Simon Advertising",
    "Conquest Strategic Marketing",
    "Yonder Agency"
   ],
   "also": [
    "sales",
    "marketing"
   ],
   "fcsPathways": [
    "Marketing"
   ],
   "lanierPath": "Business Management (degree/diploma); diploma includes Principles of Marketing and Professional Selling",
   "ungPath": "Marketing (B.B.A.); internships and American Marketing Association student chapter"
  },
  "softwaredev": {
   "title": "Software Developer",
   "inds": [
    "tech",
    "pro"
   ],
   "local": true,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "Very high",
   "gem": false,
   "summary": "Builds the apps, websites, and systems that run everything — including the payment systems built in Atlanta.",
   "pay": "$70,000–$115,000",
   "payShort": "$70K–$115K",
   "wage": 92500,
   "learn": "UNG Computer Science (B.S.) or Lanier Tech Computer Information Systems",
   "dayText": "You write, test, and maintain code for web apps, internal tools, or client software. Remote-friendly and in high demand — Forsyth's tech companies and HQs hire developers at all levels.",
   "programs": [
    {
     "school": "fcs",
     "name": "Computer Science & IT"
    },
    {
     "school": "fcs",
     "name": "Engineering & Technology"
    },
    {
     "school": "lanier",
     "name": "Web Development Certificate"
    },
    {
     "school": "ung",
     "name": "Computer Science (B.S.)"
    }
   ],
   "employers": [
    "AutomationDirect",
    "DataScan",
    "Macrovey",
    "Tuesday AI Edge",
    "Joonik, LLC.",
    "Undocked, Inc."
   ],
   "also": [
    "gamedev",
    "cyberanalyst",
    "datascientist",
    "cloudeng"
   ],
   "fcsPathways": [
    "Computer Science & IT",
    "Engineering & Technology"
   ],
   "soc": "15-1252"
  },
  "networkadmin": {
   "title": "Network & Systems Administrator",
   "inds": [
    "tech"
   ],
   "local": true,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Keeps an organization's computers, servers, and Wi-Fi running fast and secure.",
   "pay": "$52,000–$80,000",
   "payShort": "$52K–$80K",
   "wage": 66000,
   "learn": "Lanier Tech Networking Technology or Computer Information Systems",
   "dayText": "You install and maintain the servers, switches, and firewalls that keep a business running. On-site roles at Forsyth companies offer stability; managed-services firms offer variety.",
   "programs": [
    {
     "school": "fcs",
     "name": "Engineering & Technology"
    },
    {
     "school": "lanier",
     "name": "Computer Information Systems"
    },
    {
     "school": "lanier",
     "name": "Networking Technology"
    },
    {
     "school": "ung",
     "name": "Information Technology (B.S.)"
    }
   ],
   "employers": [
    "Interstate Telecommunication, Inc.",
    "Transcend Networks",
    "Syclone IT",
    "Verin Technology Consulting",
    "MDSi Inc"
   ],
   "also": [
    "itsupport",
    "cloudeng",
    "cyberanalyst"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "cyberanalyst": {
   "title": "Cybersecurity Analyst",
   "inds": [
    "tech",
    "pro"
   ],
   "local": true,
   "edu": "bach",
   "years": "2–4 yrs",
   "demand": "Very high",
   "gem": false,
   "summary": "Defends networks from hackers. Augusta's Cyber Center and Fort Eisenhower make Georgia a national cyber hub.",
   "pay": "$65,000–$105,000",
   "payShort": "$65K–$105K",
   "wage": 85000,
   "learn": "Lanier Tech Cybersecurity (A.A.S.) or UNG Cybersecurity Certificate",
   "dayText": "You monitor networks for threats, investigate alerts, and harden systems against attack. One of the fastest-growing roles in IT — every company from healthcare to manufacturing needs cyber talent.",
   "programs": [
    {
     "school": "fcs",
     "name": "Cybersecurity"
    },
    {
     "school": "lanier",
     "name": "Cybersecurity (A.A.S.)"
    },
    {
     "school": "ung",
     "name": "Cybersecurity Certificate"
    }
   ],
   "employers": [
    "Cybersecurity Auditing Technologies, LLC",
    "Syclone IT",
    "Verin Technology Consulting",
    "Technali, LLC"
   ],
   "also": [
    "pentester",
    "networkadmin",
    "softwaredev"
   ],
   "fcsPathways": [
    "Cybersecurity"
   ],
   "soc": "15-1212"
  },
  "itsupport": {
   "title": "IT Support Specialist",
   "inds": [
    "tech"
   ],
   "local": true,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "Very high",
   "gem": false,
   "summary": "The tech problem-solver everyone calls first — a fast way into the IT field.",
   "pay": "$36,000–$54,000",
   "payShort": "$36K–$54K",
   "wage": 45000,
   "learn": "Lanier Tech IT Support Specialist Certificate or CompTIA A+",
   "dayText": "You're the first responder for tech problems — resetting passwords, replacing hardware, diagnosing software issues, and walking users through fixes. A strong entry point into IT careers.",
   "programs": [
    {
     "school": "lanier",
     "name": "Computer Information Systems"
    },
    {
     "school": "lanier",
     "name": "IT Support Specialist Certificate"
    },
    {
     "school": "ung",
     "name": "Information Technology (B.S.)"
    }
   ],
   "employers": [
    "Sturgeon Technology Services, LLC",
    "MDSi Inc",
    "Syclone IT",
    "Georgia United Credit Union"
   ],
   "also": [
    "networkadmin",
    "cyberanalyst"
   ],
   "fcsPathways": [
    "Computer Science & IT"
   ]
  },
  "dataanalyst": {
   "title": "Data Analyst",
   "inds": [
    "tech",
    "pro"
   ],
   "local": true,
   "edu": "bach",
   "years": "2–4 yrs",
   "demand": "Very high",
   "gem": false,
   "summary": "Turns raw business data into answers leaders can act on, using SQL, Excel, and dashboards.",
   "pay": "$55,000–$85,000",
   "payShort": "$55K–$85K",
   "wage": 70000,
   "learn": "UNG Data Analytics Certificate or Computer Science (B.S.)",
   "dayText": "You pull data from business systems, clean it, analyze trends, and present findings to help leaders make decisions. SQL and Excel are daily tools; Python and Tableau are strong add-ons.",
   "programs": [
    {
     "school": "fcs",
     "name": "Computer Science & IT"
    },
    {
     "school": "fcs",
     "name": "Artificial Intelligence"
    },
    {
     "school": "ung",
     "name": "Data Analytics Certificate"
    }
   ],
   "employers": [
    "AutomationDirect",
    "DataScan",
    "Macrovey",
    "Tuesday AI Edge"
   ],
   "also": [
    "datascientist",
    "businessanalyst",
    "aieng"
   ],
   "fcsPathways": [
    "Computer Science & IT",
    "Artificial Intelligence"
   ]
  },
  "cloudeng": {
   "title": "Cloud Engineer",
   "inds": [
    "tech"
   ],
   "local": true,
   "edu": "bach",
   "years": "2–4 yrs",
   "demand": "Very high",
   "gem": true,
   "summary": "Builds and runs systems in massive data centers — like those rising across metro Atlanta.",
   "pay": "$70,000–$110,000",
   "payShort": "$70K–$110K",
   "wage": 90000,
   "learn": "UNG Cybersecurity Certificate / Computer Science (B.S.) or Lanier Tech Networking Technology",
   "dayText": "You build and manage cloud infrastructure — servers, storage, and networking — that businesses run their applications on. Automation, monitoring, and security are part of the daily routine.",
   "programs": [
    {
     "school": "fcs",
     "name": "Cloud Computing"
    }
   ],
   "employers": [
    "AutomationDirect",
    "Macrovey",
    "Tuesday AI Edge",
    "Syclone IT"
   ],
   "also": [
    "networkadmin",
    "softwaredev",
    "datacentertech"
   ],
   "fcsPathways": [
    "Cloud Computing"
   ]
  },
  "sysadmin": {
   "title": "Systems Administrator",
   "inds": [
    "tech"
   ],
   "local": true,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Keeps a company's servers, accounts, and backups running so everyone else can work.",
   "pay": "$55,000–$85,000",
   "payShort": "$55K–$85K",
   "wage": 70000,
   "learn": "Lanier Tech Computer Information Systems or Networking Technology",
   "dayText": "You keep servers, user accounts, and internal systems running smoothly — applying updates, managing backups, and troubleshooting outages before they affect the whole company.",
   "programs": [],
   "employers": [
    "MDSi Inc",
    "Syclone IT",
    "Sturgeon Technology Services, LLC",
    "Georgia United Credit Union"
   ],
   "also": [
    "networkadmin",
    "itsupport",
    "cloudeng"
   ],
   "fcsPathways": [
    "Computer Science & IT",
    "Cloud Computing"
   ]
  },
  "uxdesigner": {
   "title": "UX/UI Designer",
   "inds": [
    "tech",
    "pro"
   ],
   "local": true,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "Growing",
   "gem": true,
   "summary": "Designs how apps and websites look and feel — then tests them with real users.",
   "pay": "$55,000–$88,000",
   "payShort": "$55K–$88K",
   "wage": 71500,
   "learn": "UNG Communication (B.A.) + portfolio; FCS Digital Media & Communications",
   "dayText": "You research how users navigate digital products, then design wireframes, prototypes, and final interfaces. Forsyth's tech startups and agencies look for designers who can work closely with developers.",
   "programs": [
    {
     "school": "fcs",
     "name": "Digital Media & Communications"
    },
    {
     "school": "ung",
     "name": "Communication (B.A.)"
    },
    {
     "school": "fcs",
     "name": "Graphic Design"
    },
    {
     "school": "lanier",
     "name": "Web Development Certificate"
    }
   ],
   "employers": [
    "Macrovey",
    "Joonik, LLC.",
    "Undocked, Inc.",
    "Yonder Agency"
   ],
   "also": [
    "graphicdesigner",
    "softwaredev",
    "marketing"
   ],
   "fcsPathways": [
    "Digital Media & Communications",
    "Graphic Design"
   ],
   "soc": "15-1255"
  },
  "dronepilot": {
   "title": "Drone Systems Operator",
   "inds": [
    "tech",
    "mfg"
   ],
   "local": true,
   "edu": "cert",
   "years": "Weeks–1 yr",
   "demand": "Growing",
   "gem": true,
   "summary": "Flies drones to inspect power lines, map farms, film movies, and survey construction sites.",
   "pay": "$42,000–$68,000",
   "payShort": "$42K–$68K",
   "wage": 55000,
   "learn": "FCS Drone & Unmanned Aircraft Systems pathway + FAA Part 107 certification; Lanier Tech or UNG aviation/engineering coursework",
   "dayText": "You fly and maintain drones for mapping, inspection, and aerial imaging work — programming flight paths, processing captured data, and keeping equipment FAA-compliant. Growing demand from construction, agriculture, and public safety clients.",
   "programs": [
    {
     "school": "fcs",
     "name": "Drone & Unmanned Aircraft Systems"
    }
   ],
   "employers": [
    "AutomationDirect",
    "L3 Harris",
    "Macrovey"
   ],
   "also": [],
   "fcsPathways": [
    "Drone & Unmanned Aircraft Systems"
   ]
  },
  "gamedev": {
   "title": "Game Designer",
   "inds": [
    "tech"
   ],
   "local": true,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "Growing",
   "gem": false,
   "summary": "Designs and codes video games — gameplay, graphics, and the worlds players explore.",
   "pay": "$48,000–$80,000",
   "payShort": "$48K–$80K",
   "wage": 64000,
   "learn": "FCS Game Design pathway + UNG Computer Science (B.S.) or portfolio-based hiring",
   "dayText": "You design game mechanics, levels, and systems, then prototype and playtest with a small team. Most roles blend creative design work with scripting in tools like Unity or Unreal Engine.",
   "programs": [
    {
     "school": "fcs",
     "name": "Game Design"
    }
   ],
   "employers": [
    "Macrovey",
    "Joonik, LLC.",
    "Undocked, Inc."
   ],
   "also": [
    "softwaredev",
    "aieng"
   ],
   "fcsPathways": [
    "Game Design"
   ]
  },
  "aieng": {
   "title": "AI / Machine Learning Specialist",
   "inds": [
    "tech"
   ],
   "local": true,
   "edu": "bach",
   "years": "4–6 yrs",
   "demand": "Very high",
   "gem": true,
   "summary": "Builds the AI systems behind recommendations, self-driving features, and medical imaging.",
   "pay": "$75,000–$125,000",
   "payShort": "$75K–$125K",
   "wage": 100000,
   "learn": "FCS Artificial Intelligence pathway + UNG Computer Science (B.S.) with data/AI coursework",
   "dayText": "You build and train models that power predictive tools, automation, and data-driven products. Work includes cleaning data, testing models, and collaborating with developers to put AI features into production.",
   "programs": [
    {
     "school": "fcs",
     "name": "Artificial Intelligence"
    }
   ],
   "employers": [
    "AutomationDirect",
    "Tuesday AI Edge",
    "DataScan"
   ],
   "also": [
    "datascientist",
    "softwaredev",
    "robotics"
   ],
   "fcsPathways": [
    "Artificial Intelligence"
   ],
   "lanierPath": "Artificial Intelligence and Automation certificate (AI in manufacturing systems)",
   "ungPath": "Computer Science"
  },
  "graphicdesigner": {
   "title": "Graphic Designer",
   "inds": [
    "tech",
    "pro"
   ],
   "local": true,
   "edu": "bach",
   "years": "2–4 yrs",
   "demand": "Steady",
   "gem": false,
   "summary": "Creates logos, social graphics, and layouts that bring a brand to life.",
   "pay": "$40,000–$62,000",
   "payShort": "$40K–$62K",
   "wage": 51000,
   "learn": "FCS Graphic Design pathway + UNG Communication (B.A.) or portfolio-based hiring",
   "dayText": "You design visual content — branding, social graphics, web layouts, and print materials — working closely with marketing teams to bring campaigns to life. A strong portfolio matters more than a specific degree.",
   "programs": [
    {
     "school": "fcs",
     "name": "Graphic Design"
    }
   ],
   "employers": [
    "AWE! Creative & Marketing",
    "Newton Simon Advertising",
    "Yonder Agency",
    "Black Bird Motion Media LLC"
   ],
   "also": [
    "uxdesigner",
    "marketing"
   ],
   "fcsPathways": [
    "Graphic Design"
   ],
   "soc": "27-1024"
  },
  "physician": {
   "title": "Family Physician",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "11+ yrs",
   "demand": "Very high",
   "gem": false,
   "summary": "The doctor patients see first. Diagnoses illness, manages long-term health, and refers to specialists. Rural Georgia especially needs them.",
   "wage": 230000,
   "day": [
    "See 20–25 patients in clinic",
    "Order and read lab tests",
    "Coordinate care with nurses, PAs, and specialists"
   ],
   "tcsg": null,
   "usg": "Pre-med bachelor's (biology, chemistry) → MD at the Medical College of Georgia (Augusta University)",
   "also": [
    "pa",
    "np",
    "anesthesiologist",
    "surgeon",
    "internist",
    "erphysician"
   ],
   "soc": "29-1215",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "anesthesiologist": {
   "title": "Anesthesiologist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "12+ yrs",
   "demand": "High",
   "gem": true,
   "summary": "The physician who keeps patients safe, asleep, and pain-free during surgery — watching every heartbeat and breath.",
   "wage": 239000,
   "day": [
    "Meet patients before surgery",
    "Deliver and adjust anesthesia in the OR",
    "Manage pain and emergencies after surgery"
   ],
   "tcsg": null,
   "usg": "Pre-med bachelor's → MD → 4-year anesthesiology residency",
   "also": [
    "crna",
    "anesthesiatech",
    "surgeon",
    "perfusionist"
   ],
   "fcsPathways": [
    "Allied Health & Medicine"
   ],
   "ungPath": "Pre-Medicine advising (any major; biology common); Pre-Anesthesiologist Assistant track"
  },
  "surgeon": {
   "title": "Surgeon",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "13+ yrs",
   "demand": "High",
   "gem": false,
   "summary": "Repairs injuries, removes disease, and performs life-saving operations as the leader of the surgical team.",
   "wage": 239000,
   "day": [
    "Operate in the OR",
    "Round on recovering patients",
    "Consult with families on treatment options"
   ],
   "tcsg": null,
   "usg": "Pre-med bachelor's → MD → 5–7 year surgical residency",
   "also": [
    "surgtech",
    "anesthesiologist",
    "pa",
    "sterileproc"
   ],
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "pa": {
   "title": "Physician Assistant",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "6–7 yrs",
   "demand": "Very high",
   "gem": true,
   "summary": "Diagnoses and treats patients, writes prescriptions, and even assists in surgery — with less schooling and debt than becoming an MD.",
   "wage": 125000,
   "day": [
    "Examine patients and order tests",
    "Prescribe treatment plans",
    "Work in ERs, surgery, or family practice"
   ],
   "tcsg": "Start with EMT, CNA, or Medical Assisting to earn required patient-care hours",
   "usg": "Bachelor's (biology, health science) → Master of Physician Assistant Studies (e.g., Augusta University)",
   "also": [
    "physician",
    "np",
    "surgtech",
    "paramedic"
   ],
   "soc": "29-1071",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "np": {
   "title": "Nurse Practitioner",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "6–7 yrs",
   "demand": "Very high",
   "gem": false,
   "summary": "An advanced-practice nurse who diagnoses, prescribes, and often runs their own patient panel — a major answer to Georgia's doctor shortage.",
   "wage": 118000,
   "day": [
    "Manage a schedule of patients",
    "Prescribe medications",
    "Specialize in family, pediatrics, psych, or acute care"
   ],
   "tcsg": "Associate Degree Nursing (ADN) as a starting point",
   "usg": "BSN → Master's or Doctor of Nursing Practice",
   "also": [
    "rn",
    "pa",
    "crna",
    "physician"
   ],
   "soc": "29-1171",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "crna": {
   "title": "Nurse Anesthetist (CRNA)",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "7–8 yrs",
   "demand": "High",
   "gem": true,
   "summary": "An advanced-practice nurse who gives anesthesia for surgeries — one of the highest-paid careers in nursing.",
   "wage": 190000,
   "day": [
    "Plan anesthesia for each patient",
    "Monitor vital signs throughout surgery",
    "Handle airways and emergencies"
   ],
   "tcsg": null,
   "usg": "BSN → ICU nursing experience → Doctor of Nurse Anesthesia Practice",
   "also": [
    "anesthesiologist",
    "rn",
    "anesthesiatech",
    "np"
   ],
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "perfusionist": {
   "title": "Perfusionist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "6 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Runs the heart-lung machine that keeps a patient alive during open-heart surgery. Few people have heard of it — and few people do it.",
   "wage": 140000,
   "day": [
    "Operate heart-lung bypass machines",
    "Manage blood flow and oxygen",
    "Work on cardiac surgery teams"
   ],
   "tcsg": null,
   "usg": "Bachelor's in biology/chemistry → Master's in perfusion science",
   "also": [
    "anesthesiologist",
    "resptherapist",
    "surgeon"
   ],
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "surgtech": {
   "title": "Surgical Technologist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "assoc",
   "years": "1–2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Right beside the surgeon in the operating room — prepares instruments, keeps everything sterile, and hands over tools during surgery.",
   "wage": 56000,
   "day": [
    "Set up the operating room",
    "Pass instruments during surgery",
    "Count every sponge and tool"
   ],
   "tcsg": "Surgical Technology diploma or AAS",
   "usg": null,
   "also": [
    "sterileproc",
    "surgeon",
    "anesthesiatech",
    "pa"
   ],
   "soc": "29-2055",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "anesthesiatech": {
   "title": "Anesthesia Technologist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "Growing",
   "gem": true,
   "summary": "Prepares and troubleshoots the high-tech anesthesia machines and monitors that keep surgery patients safe.",
   "wage": 50000,
   "day": [
    "Set up anesthesia equipment",
    "Assist during airway procedures",
    "Maintain monitors and supplies"
   ],
   "tcsg": "Allied health AAS (programs vary — ask your college)",
   "usg": null,
   "also": [
    "anesthesiologist",
    "crna",
    "surgtech",
    "resptherapist"
   ],
   "fcsPathways": [
    "Allied Health & Medicine"
   ],
   "lanierPath": "Surgical Technology"
  },
  "sterileproc": {
   "title": "Sterile Processing Technician",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "gem": true,
   "summary": "No sterile tools, no surgery. Cleans, inspects, and packages every surgical instrument in the hospital.",
   "wage": 43000,
   "day": [
    "Decontaminate surgical instruments",
    "Assemble instrument trays",
    "Run sterilizers and track quality"
   ],
   "tcsg": "Sterile Supply Processing certificate",
   "usg": null,
   "also": [
    "surgtech",
    "medlabtech"
   ],
   "soc": "31-9093",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "sonographer": {
   "title": "Diagnostic Medical Sonographer",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Uses ultrasound to see inside the body — babies, hearts, blood vessels — without any radiation.",
   "wage": 78000,
   "day": [
    "Perform ultrasound exams",
    "Capture images for physicians",
    "Specialize in cardiac or OB imaging"
   ],
   "tcsg": "Diagnostic Medical Sonography or Cardiovascular Technology AAS",
   "usg": null,
   "also": [
    "radtech",
    "physician"
   ],
   "soc": "29-2032",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "resptherapist": {
   "title": "Respiratory Therapist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "The breathing expert — manages ventilators in the ICU, treats asthma, and responds to emergencies.",
   "wage": 70000,
   "day": [
    "Manage ventilators",
    "Give breathing treatments",
    "Respond to codes and trauma"
   ],
   "tcsg": "Respiratory Care AAS",
   "usg": "B.S. in Respiratory Therapy",
   "also": [
    "rn",
    "paramedic",
    "anesthesiatech",
    "perfusionist"
   ],
   "soc": "29-1126",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "pharmacist": {
   "title": "Pharmacist",
   "inds": [
    "health",
    "bio"
   ],
   "local": false,
   "edu": "adv",
   "years": "6–8 yrs",
   "demand": "Steady",
   "gem": false,
   "summary": "Medication expert who makes sure prescriptions are safe and work as intended — in pharmacies, hospitals, and research.",
   "wage": 128000,
   "day": [
    "Check prescriptions for safety",
    "Counsel patients",
    "Work with doctors on dosing"
   ],
   "tcsg": "Pharmacy Technology to get started",
   "usg": "Pre-pharmacy → PharmD (e.g., UGA College of Pharmacy)",
   "also": [
    "pharmtech",
    "medlabtech",
    "physician"
   ],
   "soc": "29-1051",
   "fcsPathways": [
    "Allied Health & Medicine",
    "Clinical Lab"
   ]
  },
  "pt": {
   "title": "Physical Therapist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "7 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Helps athletes and patients recover from injuries and surgery so they can move, play, and live without pain.",
   "wage": 97000,
   "day": [
    "Evaluate injuries and movement",
    "Design exercise programs",
    "Track recovery progress"
   ],
   "tcsg": null,
   "usg": "Bachelor's (exercise science) → Doctor of Physical Therapy",
   "also": [
    "pta",
    "athletictrainer",
    "ot"
   ],
   "soc": "29-1123",
   "fcsPathways": [
    "Sports Medicine"
   ]
  },
  "athletictrainer": {
   "title": "Athletic Trainer",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "5–6 yrs",
   "demand": "Growing",
   "gem": false,
   "summary": "On the sidelines with teams — prevents, evaluates, and treats sports injuries for high school, college, and pro athletes.",
   "wage": 55000,
   "day": [
    "Tape and prepare athletes",
    "Respond to injuries on the field",
    "Run rehab programs"
   ],
   "tcsg": null,
   "usg": "Bachelor's → Master's in Athletic Training",
   "also": [
    "pt",
    "pta",
    "physician"
   ],
   "fcsPathways": [
    "Sports Medicine"
   ],
   "ungPath": "Kinesiology (B.S.), Exercise Science concentration → M.S. Athletic Training (2 yrs, 60 hrs, Dahlonega, cohort)"
  },
  "ot": {
   "title": "Occupational Therapist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "6 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Helps people of all ages do everyday things — from kids with disabilities to adults recovering from a stroke.",
   "wage": 90000,
   "day": [
    "Evaluate daily living skills",
    "Adapt homes and tools",
    "Work in schools, hospitals, and clinics"
   ],
   "tcsg": null,
   "usg": "Bachelor's → Master's or Doctorate in Occupational Therapy",
   "also": [
    "ota",
    "pt",
    "slp"
   ],
   "soc": "29-1122",
   "fcsPathways": [
    "Allied Health & Medicine",
    "Sports Medicine"
   ]
  },
  "ota": {
   "title": "Occupational Therapy Assistant",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Helps patients practice the skills they need for daily life under the direction of an occupational therapist.",
   "wage": 65000,
   "day": [
    "Lead therapy activities",
    "Teach use of adaptive equipment",
    "Record progress"
   ],
   "tcsg": "Occupational Therapy Assistant AAS",
   "usg": null,
   "also": [
    "ot",
    "pta"
   ],
   "soc": "31-2011",
   "fcsPathways": [
    "Allied Health & Medicine",
    "Sports Medicine"
   ]
  },
  "dentist": {
   "title": "Dentist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "8 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Diagnoses and treats problems with teeth and gums — and often owns their own practice.",
   "wage": 170000,
   "day": [
    "Fill cavities and fix teeth",
    "Read X-rays",
    "Run a practice and lead a team"
   ],
   "tcsg": null,
   "usg": "Pre-dental bachelor's → DMD at the Dental College of Georgia (Augusta University)",
   "also": [
    "dentalhyg",
    "physician",
    "dentalasst",
    "dentallab"
   ],
   "soc": "29-1021",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "slp": {
   "title": "Speech-Language Pathologist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "6 yrs",
   "demand": "Very high",
   "gem": false,
   "summary": "Helps people speak, understand, and swallow — working with toddlers, students, and stroke patients.",
   "wage": 85000,
   "day": [
    "Assess speech and language",
    "Run therapy sessions",
    "Work in schools or hospitals"
   ],
   "tcsg": null,
   "usg": "Bachelor's in communication sciences → Master's in Speech-Language Pathology",
   "also": [
    "ot"
   ],
   "soc": "29-1127",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "cna": {
   "title": "Certified Nursing Assistant",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "cert",
   "years": "6–12 wks",
   "demand": "Very high",
   "gem": false,
   "summary": "A fast way into healthcare. Helps patients bathe, eat, and move — and builds hours for nursing or PA school.",
   "wage": 34000,
   "day": [
    "Help patients with daily living",
    "Record vital signs",
    "Report changes to nurses"
   ],
   "tcsg": "Nurse Aide certificate",
   "usg": null,
   "also": [
    "lpn",
    "rn",
    "medassist",
    "pa"
   ],
   "soc": "31-1131",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "lpn": {
   "title": "Licensed Practical Nurse",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "assoc",
   "years": "1 yr",
   "demand": "High",
   "gem": false,
   "summary": "Provides hands-on nursing care in nursing homes, clinics, and hospitals — and can bridge to RN later.",
   "wage": 52000,
   "day": [
    "Check vital signs",
    "Give medications",
    "Help patients with daily care"
   ],
   "tcsg": "Practical Nursing diploma",
   "usg": null,
   "also": [
    "rn",
    "cna",
    "medassist"
   ],
   "soc": "29-2061",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "medlabtech": {
   "title": "Medical Laboratory Scientist",
   "inds": [
    "bio",
    "health"
   ],
   "local": false,
   "edu": "bach",
   "years": "2–4 yrs",
   "demand": "High",
   "gem": true,
   "summary": "The detective behind the diagnosis — runs the blood and tissue tests that tell doctors what's wrong.",
   "wage": 66000,
   "day": [
    "Analyze blood and body fluids",
    "Run lab instruments",
    "Report critical results to doctors"
   ],
   "tcsg": "Medical Laboratory Technology AAS",
   "usg": "B.S. in Medical Laboratory Science",
   "also": [
    "phlebotomist",
    "pharmacist"
   ],
   "soc": "29-2018",
   "fcsPathways": [
    "Clinical Lab",
    "Biotechnology"
   ]
  },
  "vet": {
   "title": "Veterinarian",
   "inds": [
    "bio"
   ],
   "local": false,
   "edu": "adv",
   "years": "8 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Animal doctor for pets, horses, poultry flocks, and cattle herds. Georgia needs large-animal vets especially.",
   "wage": 110000,
   "day": [
    "Examine and treat animals",
    "Perform surgery",
    "Protect the food supply"
   ],
   "tcsg": null,
   "usg": "Pre-vet bachelor's → DVM at UGA College of Veterinary Medicine",
   "also": [
    "vettech",
    "foodscientist"
   ],
   "fcsPathways": [
    "Veterinary Science"
   ]
  },
  "foodscientist": {
   "title": "Food Scientist",
   "inds": [
    "bio"
   ],
   "local": false,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "Growing",
   "gem": true,
   "summary": "Invents new foods and keeps them safe — at companies like Coca-Cola, Chick-fil-A, and Georgia's food processors.",
   "wage": 80000,
   "day": [
    "Develop recipes and products",
    "Test food safety",
    "Scale up production"
   ],
   "tcsg": "Food processing / culinary programs",
   "usg": "B.S. in Food Science (UGA)",
   "also": [
    "qualitytech",
    "chemeng"
   ],
   "fcsPathways": [
    "Biotechnology"
   ]
  },
  "robotics": {
   "title": "Robotics Technician",
   "inds": [
    "mfg"
   ],
   "local": false,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Programs and services the industrial robots that weld car bodies and pack products at Georgia plants.",
   "wage": 64000,
   "day": [
    "Program robot paths",
    "Calibrate vision systems",
    "Repair robot arms and grippers"
   ],
   "tcsg": "Industrial Systems / Robotics certificates",
   "usg": "Robotics/mechatronics engineering",
   "also": [
    "mechatronics",
    "maintenancetech",
    "softwaredev"
   ],
   "fcsPathways": [
    "Mechatronics",
    "Engineering & Technology"
   ]
  },
  "evtech": {
   "title": "EV & Battery Technician",
   "inds": [
    "mfg"
   ],
   "local": false,
   "edu": "assoc",
   "years": "1–2 yrs",
   "demand": "Very high",
   "gem": true,
   "summary": "Builds, tests, and services the batteries and electric vehicles that are reshaping Georgia's economy.",
   "wage": 56000,
   "day": [
    "Test battery cells and modules",
    "Follow high-voltage safety procedures",
    "Diagnose EV systems"
   ],
   "tcsg": "Electric Vehicle / Automotive Technology and Industrial Systems programs",
   "usg": "Electrical or chemical engineering",
   "also": [
    "maintenancetech",
    "chemeng",
    "eleceng"
   ],
   "fcsPathways": [
    "Automotive Technology",
    "Engineering & Technology"
   ]
  },
  "maintenancetech": {
   "title": "Industrial Maintenance Technician",
   "inds": [
    "mfg"
   ],
   "local": false,
   "edu": "assoc",
   "years": "1–2 yrs",
   "demand": "Very high",
   "gem": true,
   "summary": "Keeps the robots, conveyors, and machines running at plants like Hyundai, Kia, and Qcells. Every factory needs them.",
   "wage": 60000,
   "day": [
    "Troubleshoot electrical and mechanical problems",
    "Program and repair PLCs",
    "Prevent breakdowns before they happen"
   ],
   "tcsg": "Industrial Systems Technology diploma/AAS",
   "usg": null,
   "also": [
    "mechatronics",
    "robotics",
    "evtech"
   ],
   "fcsPathways": [
    "Mechatronics",
    "Engineering & Technology"
   ],
   "soc": "49-9041"
  },
  "mecheng": {
   "title": "Mechanical Engineer",
   "inds": [
    "mfg"
   ],
   "local": false,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Designs machines, engines, and products — from car parts to medical devices to HVAC systems.",
   "wage": 100000,
   "day": [
    "Design in 3D CAD",
    "Test prototypes",
    "Solve production problems"
   ],
   "tcsg": "Engineering Technology AAS as a starting point",
   "usg": "B.S. in Mechanical Engineering (Georgia Tech, Kennesaw State, Georgia Southern, UGA)",
   "also": [
    "eleceng",
    "indeng",
    "mechatronics"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "eleceng": {
   "title": "Electrical Engineer",
   "inds": [
    "mfg",
    "tech"
   ],
   "local": false,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Designs power systems, circuits, and electronics — from the grid to EV batteries to chips.",
   "wage": 110000,
   "day": [
    "Design circuits and power systems",
    "Simulate and test",
    "Lead projects with technicians"
   ],
   "tcsg": "Electrical Engineering Technology AAS",
   "usg": "B.S. in Electrical Engineering (Georgia Tech, Kennesaw State, Georgia Southern, UGA)",
   "also": [
    "mecheng",
    "evtech",
    "softwaredev"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "indeng": {
   "title": "Industrial Engineer",
   "inds": [
    "mfg"
   ],
   "local": false,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Makes things work better — designs efficient factories, warehouses, hospitals, and theme-park lines.",
   "wage": 98000,
   "day": [
    "Map and improve processes",
    "Analyze data",
    "Design layouts and workflows"
   ],
   "tcsg": null,
   "usg": "B.S. in Industrial Engineering (Georgia Tech, Kennesaw State, Georgia Southern)",
   "also": [
    "qualitytech",
    "mecheng",
    "supplychain"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "chemeng": {
   "title": "Chemical Engineer",
   "inds": [
    "mfg",
    "bio"
   ],
   "local": false,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "Growing",
   "gem": false,
   "summary": "Turns chemistry into products at scale — batteries, medicines, paper, and food.",
   "wage": 110000,
   "day": [
    "Design chemical processes",
    "Improve safety and yield",
    "Work in plants and labs"
   ],
   "tcsg": null,
   "usg": "B.S. in Chemical Engineering (Georgia Tech, UGA, Augusta University)",
   "also": [
    "evtech",
    "foodscientist",
    "mecheng"
   ],
   "fcsPathways": [
    "Engineering & Technology",
    "Biotechnology"
   ]
  },
  "pentester": {
   "title": "Ethical Hacker (Penetration Tester)",
   "inds": [
    "tech"
   ],
   "local": false,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Gets paid to break in — legally — finding security holes before criminals do.",
   "wage": 115000,
   "day": [
    "Test systems for weaknesses",
    "Write exploit reports",
    "Teach teams to fix flaws"
   ],
   "tcsg": "Cybersecurity AAS + certifications",
   "usg": "B.S. in Cybersecurity or Computer Science",
   "also": [
    "cyberanalyst",
    "softwaredev"
   ],
   "fcsPathways": [
    "Cybersecurity"
   ]
  },
  "datascientist": {
   "title": "Data Scientist",
   "inds": [
    "tech",
    "pro"
   ],
   "local": false,
   "edu": "bach",
   "years": "4–6 yrs",
   "demand": "Very high",
   "gem": false,
   "summary": "Finds patterns in data to predict what happens next — in sports, health, finance, and shipping.",
   "wage": 110000,
   "day": [
    "Clean and analyze data",
    "Build predictive models",
    "Explain findings to leaders"
   ],
   "tcsg": null,
   "usg": "B.S. in Data Science, Statistics, or Computer Science",
   "also": [
    "aieng",
    "softwaredev",
    "actuary",
    "finanalyst"
   ],
   "fcsPathways": [
    "Computer Science & IT",
    "Artificial Intelligence"
   ],
   "soc": "15-2051"
  },
  "datacentertech": {
   "title": "Data Center Technician",
   "inds": [
    "tech"
   ],
   "local": false,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "Very high",
   "gem": true,
   "summary": "Keeps the servers humming inside the giant data centers being built across Georgia.",
   "wage": 60000,
   "day": [
    "Install and replace servers",
    "Run cabling",
    "Monitor power and cooling"
   ],
   "tcsg": "IT Support / Networking / Electrical certificates",
   "usg": null,
   "also": [
    "cloudeng",
    "networkadmin"
   ],
   "fcsPathways": [
    "Cloud Computing",
    "Computer Science & IT"
   ]
  },
  "accountant": {
   "title": "Accountant / CPA",
   "inds": [
    "pro"
   ],
   "local": false,
   "edu": "bach",
   "years": "4–5 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Tracks money for companies, governments, and families — and every business needs one.",
   "wage": 80000,
   "day": [
    "Prepare financial statements",
    "Do taxes and audits",
    "Advise on money decisions"
   ],
   "tcsg": "Accounting AAS",
   "usg": "B.B.A. in Accounting",
   "also": [
    "finanalyst",
    "actuary",
    "payrollspec"
   ],
   "fcsPathways": [
    "Finance & Accounting"
   ],
   "soc": "13-2011",
   "lanierPath": "Accounting degree, diploma, and Office Accounting Specialist certificate",
   "ungPath": "Accounting (B.B.A.) → Master of Accountancy (M.Acc.); 4+1 early-acceptance option"
  },
  "finanalyst": {
   "title": "Financial Analyst",
   "inds": [
    "pro"
   ],
   "local": false,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Analyzes investments and company finances to guide big business decisions.",
   "wage": 95000,
   "day": [
    "Build financial models",
    "Research companies and markets",
    "Present recommendations"
   ],
   "tcsg": null,
   "usg": "B.B.A. in Finance",
   "also": [
    "accountant",
    "datascientist",
    "fintechdev"
   ],
   "fcsPathways": [
    "Finance & Accounting"
   ],
   "soc": "13-2051"
  },
  "actuary": {
   "title": "Actuary",
   "inds": [
    "pro"
   ],
   "local": false,
   "edu": "bach",
   "years": "4 yrs + exams",
   "demand": "High",
   "gem": true,
   "summary": "Uses math to measure risk for insurance companies like Aflac. Perfect for students who love math.",
   "wage": 115000,
   "day": [
    "Model risk and probability",
    "Price insurance products",
    "Pass professional exams"
   ],
   "tcsg": null,
   "usg": "B.S. in Actuarial Science, Mathematics, or Statistics (e.g., Georgia State)",
   "also": [
    "datascientist",
    "finanalyst",
    "accountant"
   ],
   "fcsPathways": [
    "Finance & Accounting"
   ],
   "ungPath": "Mathematics (B.S.) plus finance/economics coursework"
  },
  "fintechdev": {
   "title": "FinTech Developer",
   "inds": [
    "pro",
    "tech"
   ],
   "local": false,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "Very high",
   "gem": true,
   "summary": "Builds the payment systems behind card swipes and mobile wallets — much of it designed in Atlanta and Columbus.",
   "wage": 120000,
   "day": [
    "Code secure payment software",
    "Protect financial data",
    "Work with banks and merchants"
   ],
   "tcsg": "Computer Programming AAS",
   "usg": "B.S. in Computer Science; FinTech programs (Georgia State, Kennesaw State, UGA)",
   "also": [
    "softwaredev",
    "cyberanalyst",
    "finanalyst"
   ],
   "fcsPathways": [
    "Computer Science & IT",
    "Finance & Accounting"
   ]
  },
  "payrollspec": {
   "title": "Payroll & Bookkeeping Specialist",
   "inds": [
    "pro"
   ],
   "local": false,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "gem": false,
   "summary": "Makes sure everyone gets paid correctly and on time — in-demand in every industry.",
   "wage": 48000,
   "day": [
    "Process payroll",
    "Reconcile accounts",
    "Use accounting software"
   ],
   "tcsg": "Accounting / Payroll certificates",
   "usg": null,
   "also": [
    "accountant",
    "hrspecialist"
   ],
   "fcsPathways": [
    "Finance & Accounting"
   ],
   "soc": "43-3031"
  },
  "supplychain": {
   "title": "Supply Chain Analyst",
   "inds": [
    "pro"
   ],
   "local": false,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Uses data to make global supply chains faster, cheaper, and more reliable.",
   "wage": 78000,
   "day": [
    "Analyze shipping and inventory data",
    "Forecast demand",
    "Recommend improvements"
   ],
   "tcsg": "Supply Chain Management AAS",
   "usg": "B.B.A. in Supply Chain Management",
   "also": [
    "datascientist",
    "indeng"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "soc": "13-1081"
  },
  "hes": {
   "title": "Health Education Specialist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Teaches people and communities how to stay healthy, from nutrition classes to vaccine drives.",
   "wage": 60000,
   "day": [
    "Plan health programs and events",
    "Teach classes in clinics, schools, or workplaces",
    "Track whether programs are working"
   ],
   "tcsg": null,
   "usg": "B.S. in Public Health or Health Promotion",
   "also": [
    "chw",
    "healthmgr",
    "rn"
   ],
   "soc": "21-1091",
   "fcsPathways": [
    "Public Health"
   ]
  },
  "hcsw": {
   "title": "Healthcare Social Worker",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "6 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Helps patients and families handle the hard parts of an illness: insurance, home care, and next steps after the hospital.",
   "wage": 62000,
   "day": [
    "Meet patients and families in the hospital",
    "Plan safe discharges home",
    "Connect people to community resources"
   ],
   "tcsg": null,
   "usg": "Bachelor's → Master of Social Work (MSW)",
   "also": [
    "mhsw",
    "mhcounselor",
    "rn"
   ],
   "soc": "21-1022",
   "fcsPathways": [
    "Mental Health Professional"
   ]
  },
  "massage": {
   "title": "Massage Therapist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "gem": true,
   "summary": "Uses massage to relieve pain, speed injury recovery, and reduce stress, often alongside chiropractors and physical therapists.",
   "wage": 50000,
   "day": [
    "Assess each client's needs",
    "Give therapeutic massage",
    "Work in spas, clinics, or sports settings"
   ],
   "tcsg": "Massage Therapy diploma",
   "usg": null,
   "also": [
    "pta",
    "athletictrainer",
    "pt"
   ],
   "soc": "31-9011",
   "fcsPathways": [
    "Sports Medicine",
    "Allied Health & Medicine"
   ]
  },
  "healthmgr": {
   "title": "Medical & Health Services Manager",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "bach",
   "years": "4+ yrs",
   "demand": "High",
   "gem": true,
   "summary": "Runs the business side of healthcare: managing staff, budgets, and operations for a clinic, department, or hospital.",
   "wage": 110000,
   "day": [
    "Manage schedules, staff, and budgets",
    "Improve patient experience and quality",
    "Keep the practice compliant with health laws"
   ],
   "tcsg": "Health Information Management as a starting point",
   "usg": "B.S. in Health Informatics & Administration or Healthcare Management",
   "also": [
    "healthinfo",
    "medsec",
    "rn"
   ],
   "soc": "11-9111",
   "fcsPathways": [
    "Allied Health & Medicine",
    "Business & Entrepreneurship"
   ]
  },
  "medsec": {
   "title": "Medical Secretary",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "gem": false,
   "summary": "Keeps a medical office running: scheduling patients, handling records and insurance, and greeting everyone who walks in.",
   "wage": 40000,
   "day": [
    "Schedule appointments",
    "Update patient records",
    "Handle insurance and billing questions"
   ],
   "tcsg": "Medical Administrative Assistant certificate",
   "usg": null,
   "also": [
    "medassist",
    "healthinfo",
    "healthmgr"
   ],
   "soc": "43-6013",
   "fcsPathways": [
    "Allied Health & Medicine",
    "Business & Entrepreneurship"
   ]
  },
  "mhsw": {
   "title": "Mental Health Social Worker",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "6 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Supports people living with mental illness or addiction and helps them find treatment, housing, and stability.",
   "wage": 52000,
   "day": [
    "Counsel clients one-on-one",
    "Coordinate treatment plans",
    "Connect families to support services"
   ],
   "tcsg": null,
   "usg": "Bachelor's → Master of Social Work (MSW)",
   "also": [
    "mhcounselor",
    "hcsw",
    "psychtech"
   ],
   "soc": "21-1023",
   "fcsPathways": [
    "Mental Health Professional"
   ]
  },
  "ohsspec": {
   "title": "Occupational Health & Safety Specialist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "bach",
   "years": "4 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Keeps workers safe by inspecting workplaces, preventing injuries, and making sure companies follow safety laws.",
   "wage": 80000,
   "day": [
    "Inspect plants and job sites",
    "Investigate accidents",
    "Train employees on safety"
   ],
   "tcsg": null,
   "usg": "B.S. in Occupational Safety, Environmental Health, or Engineering",
   "also": [
    "ohstech",
    "hes",
    "qualitytech"
   ],
   "soc": "19-5011",
   "fcsPathways": [
    "Public Health",
    "Engineering & Technology"
   ]
  },
  "ohstech": {
   "title": "Occupational Health & Safety Technician",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "assoc",
   "years": "1–2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Tests air, noise, and equipment on the job to catch hazards before anyone gets hurt.",
   "wage": 55000,
   "day": [
    "Collect air and noise samples",
    "Check safety equipment",
    "Help write safety reports"
   ],
   "tcsg": "Occupational safety certificates (ask Lanier Tech)",
   "usg": null,
   "also": [
    "ohsspec",
    "qualitytech"
   ],
   "soc": "19-5012",
   "fcsPathways": [
    "Public Health",
    "Engineering & Technology"
   ]
  },
  "ophlab": {
   "title": "Ophthalmic Lab Technician",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "gem": true,
   "summary": "Makes the lenses for eyeglasses, cutting, grinding, and fitting them to each prescription.",
   "wage": 38000,
   "day": [
    "Read prescriptions",
    "Cut and polish lenses",
    "Fit lenses into frames"
   ],
   "tcsg": "Optical / opticianry coursework or on-the-job training",
   "usg": null,
   "also": [
    "optician",
    "ophtech"
   ],
   "soc": "51-9083",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "ophtech": {
   "title": "Ophthalmic Medical Technician",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "cert",
   "years": "1 yr",
   "demand": "High",
   "gem": true,
   "summary": "Works alongside eye doctors, testing vision, taking eye images, and preparing patients for exams and surgery.",
   "wage": 42000,
   "day": [
    "Run vision and eye-pressure tests",
    "Take images of the eye",
    "Assist during minor procedures"
   ],
   "tcsg": "Ophthalmic technician certificate",
   "usg": null,
   "also": [
    "optician",
    "ophlab",
    "medassist"
   ],
   "soc": "29-2057",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "optician": {
   "title": "Dispensing Optician",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "assoc",
   "years": "1–2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Helps people choose and fit the right glasses and contact lenses based on their eye doctor's prescription.",
   "wage": 43000,
   "day": [
    "Measure and fit eyewear",
    "Help customers choose frames",
    "Adjust and repair glasses"
   ],
   "tcsg": "Opticianry diploma or associate degree",
   "usg": null,
   "also": [
    "ophtech",
    "ophlab"
   ],
   "soc": "29-2081",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "psychtech": {
   "title": "Psychiatric Technician",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "gem": true,
   "summary": "Cares for patients with mental illness, helping with daily activities, monitoring behavior, and supporting treatment.",
   "wage": 36000,
   "day": [
    "Monitor patients and record behavior",
    "Lead group activities",
    "Help patients with daily care"
   ],
   "tcsg": "Certificate or diploma in mental health / human services",
   "usg": null,
   "also": [
    "mhcounselor",
    "cna",
    "rn"
   ],
   "soc": "29-2053",
   "fcsPathways": [
    "Mental Health Professional",
    "Allied Health & Medicine"
   ]
  },
  "mhcounselor": {
   "title": "Mental Health & Substance Abuse Counselor",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "4–6 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Helps people work through addiction, anxiety, depression, and other challenges, one conversation at a time.",
   "wage": 50000,
   "day": [
    "Lead individual and group counseling",
    "Build recovery plans",
    "Work with families and doctors"
   ],
   "tcsg": null,
   "usg": "Bachelor's in Psychology or Human Services → Master's in Counseling",
   "also": [
    "mhsw",
    "psychtech",
    "rehabcounselor"
   ],
   "soc": "21-1018",
   "fcsPathways": [
    "Mental Health Professional"
   ]
  },
  "chw": {
   "title": "Community Health Worker",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "gem": true,
   "summary": "A trusted local link between families and healthcare, helping neighbors find care, insurance, and support.",
   "wage": 45000,
   "day": [
    "Visit families and check on needs",
    "Help people sign up for services",
    "Share health information in the community"
   ],
   "tcsg": "Community health worker certificate",
   "usg": null,
   "also": [
    "hes",
    "hcsw",
    "medassist"
   ],
   "soc": "21-1094",
   "fcsPathways": [
    "Public Health"
   ]
  },
  "rehabcounselor": {
   "title": "Rehabilitation Counselor",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "6 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Helps people with disabilities or injuries live independently and get back to work.",
   "wage": 45000,
   "day": [
    "Assess each client's goals",
    "Plan training and job placement",
    "Coordinate with doctors and employers"
   ],
   "tcsg": null,
   "usg": "Bachelor's → Master's in Rehabilitation Counseling",
   "also": [
    "mhcounselor",
    "ot",
    "pt"
   ],
   "soc": "21-1015",
   "fcsPathways": [
    "Mental Health Professional"
   ]
  },
  "cardiotech": {
   "title": "Cardiovascular Technologist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Runs the tests that show how a heart is working, from EKGs and stress tests to heart ultrasounds, and assists in the cardiac cath lab.",
   "wage": 65000,
   "day": [
    "Run EKGs and stress tests",
    "Take ultrasound images of the heart",
    "Assist doctors during heart procedures"
   ],
   "tcsg": "Cardiovascular Technology AAS",
   "usg": null,
   "also": [
    "sonographer",
    "perfusionist",
    "rn"
   ],
   "soc": "29-2031",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "psychologist": {
   "title": "Clinical Psychologist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "8+ yrs",
   "demand": "High",
   "gem": false,
   "summary": "Diagnoses and treats mental health conditions through therapy, testing, and research.",
   "wage": 90000,
   "day": [
    "Meet with clients for therapy",
    "Give psychological tests",
    "Work in clinics, hospitals, or private practice"
   ],
   "tcsg": null,
   "usg": "Bachelor's in Psychology → Doctorate (Ph.D. or Psy.D.)",
   "also": [
    "mhcounselor",
    "mhsw",
    "rehabcounselor"
   ],
   "soc": "19-3033",
   "fcsPathways": [
    "Mental Health Professional"
   ]
  },
  "dentalasst": {
   "title": "Dental Assistant",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "cert",
   "years": "1 yr",
   "demand": "High",
   "gem": false,
   "summary": "Works chairside with the dentist, preparing patients, taking X-rays, and keeping instruments ready. One of the fastest ways into a dental office.",
   "wage": 45000,
   "day": [
    "Prepare patients and rooms",
    "Hand instruments during procedures",
    "Take X-rays and impressions"
   ],
   "tcsg": "Dental Assisting diploma (Lanier Tech offers Dental Hygiene & Dental Assisting)",
   "usg": null,
   "also": [
    "dentalhyg",
    "dentist",
    "dentallab"
   ],
   "soc": "31-9091",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "dentallab": {
   "title": "Dental Lab Technician",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "cert",
   "years": "1–2 yrs",
   "demand": "High",
   "gem": true,
   "summary": "Builds crowns, bridges, dentures, and retainers by hand and with 3D printers, all from a dentist's prescription.",
   "wage": 45000,
   "day": [
    "Read dental impressions and scans",
    "Shape crowns and dentures",
    "Use 3D design and milling tools"
   ],
   "tcsg": "Dental laboratory coursework or on-the-job training",
   "usg": null,
   "also": [
    "dentalasst",
    "dentist",
    "ophlab"
   ],
   "soc": "51-9081",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "dietitian": {
   "title": "Dietitian & Nutritionist",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "5–6 yrs",
   "demand": "High",
   "gem": false,
   "summary": "Uses the science of food to help patients manage diabetes, heart disease, sports performance, and more.",
   "wage": 65000,
   "day": [
    "Assess patients' nutrition needs",
    "Build meal plans",
    "Work in hospitals, clinics, schools, or sports"
   ],
   "tcsg": null,
   "usg": "B.S. in Nutrition / Dietetics → master's and supervised internship to become a Registered Dietitian",
   "also": [
    "hes",
    "rn",
    "athletictrainer"
   ],
   "soc": "29-1031",
   "fcsPathways": [
    "Public Health",
    "Allied Health & Medicine"
   ]
  },
  "erphysician": {
   "title": "Emergency Medicine Physician",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "11+ yrs",
   "demand": "High",
   "gem": false,
   "summary": "The doctor in the emergency room, treating everything from broken bones to heart attacks, fast.",
   "wage": 239000,
   "day": [
    "Treat patients as they arrive",
    "Make quick, life-saving decisions",
    "Lead the ER care team"
   ],
   "tcsg": null,
   "usg": "Pre-med bachelor's → MD or DO → 3–4 year emergency medicine residency",
   "also": [
    "paramedic",
    "physician",
    "pa"
   ],
   "soc": "29-1214",
   "fcsPathways": [
    "Allied Health & Medicine",
    "Emergency Medical Technician"
   ]
  },
  "internist": {
   "title": "Internal Medicine Physician",
   "inds": [
    "health"
   ],
   "local": false,
   "edu": "adv",
   "years": "11+ yrs",
   "demand": "High",
   "gem": false,
   "summary": "An adult-medicine doctor who diagnoses complex illnesses and manages long-term conditions like diabetes and heart disease.",
   "wage": 230000,
   "day": [
    "See adult patients in clinic or hospital",
    "Diagnose complex conditions",
    "Coordinate care with specialists"
   ],
   "tcsg": null,
   "usg": "Pre-med bachelor's → MD or DO → 3-year internal medicine residency",
   "also": [
    "physician",
    "np",
    "pa"
   ],
   "soc": "29-1216",
   "fcsPathways": [
    "Allied Health & Medicine"
   ]
  },
  "indelecrepair": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Industrial Electrical Repairer",
   "soc": "49-2094",
   "edu": "assoc",
   "years": "1–2 yrs",
   "demand": "High",
   "summary": "Troubleshoots and repairs the motors, controls, and electronic panels that keep factory equipment running.",
   "wage": 62000,
   "day": [
    "Trace faults in control panels",
    "Replace motors and drives",
    "Test circuits with meters"
   ],
   "tcsg": "Electrical Systems Technology / Industrial Electrical",
   "usg": "Electrical engineering technology",
   "also": [
    "electricaltech",
    "maintenancetech",
    "mechatronics"
   ],
   "fcsPathways": [
    "Mechatronics",
    "Engineering & Technology"
   ]
  },
  "engtech": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Manufacturing Engineering Technician",
   "soc": "17-3029",
   "edu": "assoc",
   "years": "2 yrs",
   "demand": "High",
   "summary": "Works beside engineers to test new production setups, improve processes, and solve problems on the plant floor.",
   "wage": 66000,
   "day": [
    "Run tests on new equipment",
    "Collect production data",
    "Help engineers improve a process"
   ],
   "tcsg": "Engineering technology / Mechatronics",
   "usg": "Engineering technology",
   "also": [
    "mfgeng",
    "indeng",
    "qualitytech"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "machmaint": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Machinery Maintenance Worker",
   "soc": "49-9043",
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "summary": "Keeps production machines lubricated, adjusted, and clean so lines don't stop — a common first step toward industrial mechanic.",
   "wage": 50000,
   "day": [
    "Lubricate and adjust machines",
    "Swap worn belts and parts",
    "Log preventive maintenance"
   ],
   "tcsg": "Industrial Maintenance certificates",
   "also": [
    "maintenancetech",
    "indelecrepair"
   ],
   "fcsPathways": [
    "Mechatronics",
    "Engineering & Technology"
   ]
  },
  "assembler": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Assembler & Fabricator",
   "soc": "51-2098",
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "Very high",
   "summary": "Builds products and parts by hand or with tools — from electronics to equipment — often with paid on-the-job training.",
   "wage": 37000,
   "day": [
    "Read work instructions",
    "Assemble parts with hand and power tools",
    "Check work for quality"
   ],
   "tcsg": "Manufacturing certificates (Georgia Quick Start training)",
   "also": [
    "qualitytech",
    "welder",
    "cnc"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ],
   "lanierPath": "Welding and Joining Technology; Precision Machining and Manufacturing; Mechatronics Technology"
  },
  "pressoperator": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Press Machine Operator",
   "soc": "51-4031",
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "summary": "Sets up and runs machines that cut, punch, and shape metal and plastic parts.",
   "wage": 38000,
   "day": [
    "Set up dies and tooling",
    "Run and monitor presses",
    "Measure parts for accuracy"
   ],
   "tcsg": "Machine Tool Technology certificates",
   "also": [
    "cnc",
    "multimachine",
    "qualitytech"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "extruder": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Extrusion Machine Operator",
   "soc": "51-4021",
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "summary": "Runs machines that push or draw metal and plastic into tubing, wire, and shaped parts.",
   "wage": 40000,
   "day": [
    "Set temperatures and speeds",
    "Feed material and watch output",
    "Inspect finished lengths"
   ],
   "tcsg": "Manufacturing certificates",
   "also": [
    "moldoperator",
    "pressoperator"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "moldoperator": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Molding & Casting Machine Operator",
   "soc": "51-4072",
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "summary": "Operates injection molding and casting machines that make plastic and metal parts.",
   "wage": 37000,
   "day": [
    "Load molds and material",
    "Adjust pressure and temperature",
    "Trim and check parts"
   ],
   "tcsg": "Manufacturing certificates",
   "also": [
    "extruder",
    "pressoperator"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "multimachine": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Multiple Machine Tool Operator",
   "soc": "51-4081",
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "summary": "Sets up and runs several kinds of machine tools — drills, lathes, grinders — to make precise parts.",
   "wage": 40000,
   "day": [
    "Set up several machines",
    "Run production batches",
    "Measure parts with gauges"
   ],
   "tcsg": "Machine Tool Technology",
   "also": [
    "cnc",
    "pressoperator"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "chemoperator": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Chemical Equipment Operator",
   "soc": "51-9011",
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "summary": "Controls the tanks, reactors, and dryers that make chemical products, following strict safety steps.",
   "wage": 48000,
   "day": [
    "Monitor gauges and controls",
    "Take samples for testing",
    "Follow safety procedures"
   ],
   "tcsg": "Chemical / process technology certificates",
   "also": [
    "mixoperator",
    "qualitytech",
    "chemeng"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "mixoperator": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Mixing & Blending Operator",
   "soc": "51-9023",
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "summary": "Runs mixers that blend ingredients for foods, chemicals, coatings, and more — exact recipes matter.",
   "wage": 40000,
   "day": [
    "Weigh and load ingredients",
    "Run mixers to spec",
    "Record batch results"
   ],
   "tcsg": "Manufacturing certificates",
   "also": [
    "chemoperator",
    "packaging"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "cutoperator": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Cutting & Slicing Machine Operator",
   "soc": "51-9032",
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "summary": "Sets up and runs machines that cut and slice materials like paper, foam, glass, and food products.",
   "wage": 37000,
   "day": [
    "Set blade size and speed",
    "Feed material into machines",
    "Check cuts for quality"
   ],
   "tcsg": "Manufacturing certificates",
   "also": [
    "papergoods",
    "packaging"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "packaging": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Packaging & Filling Machine Operator",
   "soc": "51-9111",
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "Very high",
   "summary": "Runs the lines that fill, seal, and label products before they ship — a quick way into manufacturing.",
   "wage": 35000,
   "day": [
    "Start and watch packaging lines",
    "Clear jams and refill supplies",
    "Check labels and seals"
   ],
   "tcsg": "Manufacturing certificates (Georgia Quick Start training)",
   "also": [
    "mixoperator",
    "assembler"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "papergoods": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Paper Goods Machine Operator",
   "soc": "51-9196",
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "summary": "Runs machines that turn paper and cardboard into boxes, bags, and packaging.",
   "wage": 44000,
   "day": [
    "Set up folding and gluing machines",
    "Watch for jams and defects",
    "Change rolls and settings"
   ],
   "tcsg": "Manufacturing certificates",
   "also": [
    "cutoperator",
    "packaging"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ]
  },
  "prodplanner": {
   "inds": [
    "mfg"
   ],
   "local": false,
   "gem": false,
   "title": "Production Planner",
   "soc": "43-5061",
   "edu": "cert",
   "years": "Under 1 yr",
   "demand": "High",
   "summary": "Schedules what the plant builds and when, tracks materials, and keeps orders shipping on time.",
   "wage": 52000,
   "day": [
    "Build the production schedule",
    "Track parts and materials",
    "Update customers and supervisors"
   ],
   "tcsg": "Supply Chain / Business certificates",
   "usg": "Supply chain management",
   "also": [
    "opsmgr",
    "qualitytech"
   ],
   "fcsPathways": [
    "Engineering & Technology",
    "Business & Entrepreneurship"
   ]
  },
  "ceo": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Chief Executive",
   "soc": "11-1011",
   "edu": "bach",
   "years": "4 yrs + experience",
   "summary": "Leads a whole company: sets strategy, hires the leadership team, and answers to the board — the top job at Forsyth's corporate HQs.",
   "wage": 302600,
   "day": [
    "Set company strategy",
    "Meet with leaders and the board",
    "Make big hiring and budget calls"
   ],
   "usg": "Business administration, then an MBA",
   "also": [
    "opsmgr",
    "finmanager",
    "adminservicesmgr"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "adminservicesmgr": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Administrative Services Manager",
   "soc": "11-3012",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Runs the behind-the-scenes services that keep an office working — records, mail, facilities, and support staff.",
   "wage": 130600,
   "day": [
    "Plan office services and budgets",
    "Lead support teams",
    "Improve office processes"
   ],
   "usg": "Business administration or management",
   "also": [
    "facilitiesmgr",
    "opsmgr"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)",
   "lanierPath": "Business Management; Business Technology",
   "ungPath": "Management (B.B.A.) at the Cumming campus and online; Technology Management (B.A.S.) for those with a technical associate degree"
  },
  "bizopsspec": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Business Operations Specialist",
   "soc": "13-1199",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Keeps company projects and processes running smoothly — a flexible role found in almost every headquarters.",
   "wage": 93300,
   "day": [
    "Track projects and deadlines",
    "Coordinate between teams",
    "Improve how work gets done"
   ],
   "usg": "Business administration or management",
   "also": [
    "businessanalyst",
    "projectmgr"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "opsresearch": {
   "inds": [
    "pro",
    "tech"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Operations Research Analyst",
   "soc": "15-2031",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Uses math and data models to help companies make better decisions about pricing, routes, staffing, and more.",
   "wage": 87700,
   "day": [
    "Build data models",
    "Test 'what if' scenarios",
    "Present recommendations to leaders"
   ],
   "usg": "Industrial engineering, math, or analytics",
   "also": [
    "dataanalyst",
    "datascientist",
    "businessanalyst"
   ],
   "fcsPathways": [
    "Finance & Accounting",
    "Computer Science & IT"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "budgetanalyst": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Budget Analyst",
   "soc": "13-2031",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Helps companies and governments plan how to spend money and checks that spending stays on track.",
   "wage": 95600,
   "day": [
    "Review department budgets",
    "Forecast spending",
    "Explain numbers to managers"
   ],
   "usg": "Accounting, finance, or economics",
   "also": [
    "finanalyst",
    "accountant"
   ],
   "fcsPathways": [
    "Finance & Accounting",
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "creditanalyst": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Credit Analyst",
   "soc": "13-2041",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Decides whether people and businesses are good candidates for loans by studying their finances.",
   "wage": 91100,
   "day": [
    "Review financial statements",
    "Score loan risk",
    "Recommend approvals"
   ],
   "usg": "Finance or accounting",
   "also": [
    "finanalyst",
    "riskspecialist"
   ],
   "fcsPathways": [
    "Finance & Accounting",
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "finmanager": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Financial Manager",
   "soc": "11-3031",
   "edu": "bach",
   "years": "4 yrs + experience",
   "summary": "Leads a company's money decisions — reporting, investing, and planning for growth.",
   "wage": 185500,
   "day": [
    "Oversee financial reports",
    "Plan investments and budgets",
    "Advise executives"
   ],
   "usg": "Finance or accounting, often an MBA",
   "also": [
    "finanalyst",
    "accountant",
    "ceo"
   ],
   "fcsPathways": [
    "Finance & Accounting",
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "riskspecialist": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Financial Risk Specialist",
   "soc": "13-2054",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Spots and measures the risks that could cost a company money — from market swings to bad loans.",
   "wage": 117400,
   "day": [
    "Model financial risks",
    "Monitor markets and credit",
    "Recommend safeguards"
   ],
   "usg": "Finance, economics, or math",
   "also": [
    "creditanalyst",
    "actuary",
    "finanalyst"
   ],
   "fcsPathways": [
    "Finance & Accounting",
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "underwriter": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Insurance Underwriter",
   "soc": "13-2053",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Decides whether to insure a person or business and what it should cost.",
   "wage": 103600,
   "day": [
    "Review applications",
    "Weigh risk factors",
    "Set coverage and prices"
   ],
   "usg": "Finance, business, or risk management",
   "also": [
    "actuary",
    "riskspecialist"
   ],
   "fcsPathways": [
    "Finance & Accounting",
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "taxpreparer": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Tax Preparer",
   "soc": "13-2082",
   "edu": "cert",
   "years": "Under 1 yr",
   "summary": "Prepares tax returns for people and small businesses — a busy, in-demand role every spring.",
   "wage": 57100,
   "day": [
    "Gather income records",
    "Prepare returns",
    "Answer client questions"
   ],
   "tcsg": "Accounting certificates",
   "also": [
    "accountant",
    "payrollspec"
   ],
   "fcsPathways": [
    "Finance & Accounting",
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "hrmanager": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Human Resources Manager",
   "soc": "11-3121",
   "edu": "bach",
   "years": "4 yrs + experience",
   "summary": "Leads hiring, pay, benefits, and workplace culture for a company's employees.",
   "wage": 167400,
   "day": [
    "Plan hiring and staffing",
    "Oversee pay and benefits",
    "Handle employee issues"
   ],
   "usg": "Human resources or business management",
   "also": [
    "hrspecialist",
    "compbenefits",
    "trainingmgr"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "hrassistant": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Human Resources Assistant",
   "soc": "43-4161",
   "edu": "assoc",
   "years": "1–2 yrs",
   "summary": "Supports the HR team with employee records, new-hire paperwork, and benefits questions — a common first step into HR.",
   "wage": 49800,
   "day": [
    "Update employee records",
    "Process new hires",
    "Answer benefits questions"
   ],
   "tcsg": "Business administrative technology / HR certificates",
   "also": [
    "hrspecialist",
    "hrmanager"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "compbenefits": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Compensation & Benefits Specialist",
   "soc": "13-1141",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Designs fair pay plans and benefits like health insurance and retirement for a company's employees.",
   "wage": 79500,
   "day": [
    "Compare pay to the market",
    "Manage benefit plans",
    "Analyze job roles"
   ],
   "usg": "Human resources, business, or finance",
   "also": [
    "hrspecialist",
    "hrmanager"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "trainingmgr": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Training & Development Manager",
   "soc": "11-3131",
   "edu": "bach",
   "years": "4 yrs + experience",
   "summary": "Leads the programs that help employees learn new skills and grow into leaders.",
   "wage": 146000,
   "day": [
    "Plan training programs",
    "Lead trainers",
    "Measure what's working"
   ],
   "usg": "Human resources, education, or business",
   "also": [
    "trainingspec",
    "hrmanager"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "trainingspec": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Training & Development Specialist",
   "soc": "13-1151",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Builds and teaches workplace training — from onboarding new hires to teaching new software.",
   "wage": 75600,
   "day": [
    "Create training materials",
    "Lead workshops",
    "Track employee progress"
   ],
   "usg": "Human resources, education, or communication",
   "also": [
    "trainingmgr",
    "hrspecialist"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "marketingmgr": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Marketing Manager",
   "soc": "11-2021",
   "edu": "bach",
   "years": "4 yrs + experience",
   "summary": "Leads the strategy behind a company's brand, ads, and campaigns.",
   "wage": 171200,
   "day": [
    "Plan marketing campaigns",
    "Lead creative and digital teams",
    "Track results and budgets"
   ],
   "usg": "Marketing or business",
   "also": [
    "marketing",
    "prmanager",
    "salesmgr"
   ],
   "fcsPathways": [
    "Marketing",
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "prmanager": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Public Relations Manager",
   "soc": "11-2032",
   "edu": "bach",
   "years": "4 yrs + experience",
   "summary": "Shapes how the public and media see a company and leads its communications team.",
   "wage": 152000,
   "day": [
    "Plan communication strategy",
    "Work with reporters",
    "Guide leaders on messaging"
   ],
   "usg": "Public relations, communication, or journalism",
   "also": [
    "prspecialist",
    "marketingmgr"
   ],
   "fcsPathways": [
    "Digital Media & Communications",
    "Marketing"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "prspecialist": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Public Relations Specialist",
   "soc": "27-3031",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Writes news releases, social posts, and speeches that tell a company's story.",
   "wage": 87700,
   "day": [
    "Write releases and posts",
    "Pitch stories to media",
    "Plan events"
   ],
   "usg": "Public relations or communication",
   "also": [
    "prmanager",
    "marketing"
   ],
   "fcsPathways": [
    "Digital Media & Communications",
    "Marketing"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "salesmgr": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Sales Manager",
   "soc": "11-2022",
   "edu": "bach",
   "years": "4 yrs + experience",
   "summary": "Leads a sales team, sets goals, and builds relationships with big customers.",
   "wage": 174800,
   "day": [
    "Set sales goals",
    "Coach the sales team",
    "Meet with key customers"
   ],
   "usg": "Business, marketing, or sales",
   "also": [
    "sales",
    "accountexec",
    "marketingmgr"
   ],
   "fcsPathways": [
    "Marketing",
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "eventplanner": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Meeting & Event Planner",
   "soc": "13-1121",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Plans conferences, company meetings, and events — from the venue to the last detail.",
   "wage": 51100,
   "day": [
    "Book venues and vendors",
    "Manage event budgets",
    "Run events on the day"
   ],
   "usg": "Hospitality, marketing, or communication",
   "also": [
    "marketing",
    "prspecialist"
   ],
   "fcsPathways": [
    "Marketing",
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "lawyer": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Lawyer",
   "soc": "23-1011",
   "edu": "adv",
   "years": "7 yrs",
   "summary": "Advises companies and people on the law, writes contracts, and represents clients in disputes.",
   "wage": 195200,
   "day": [
    "Research the law",
    "Draft contracts",
    "Advise clients"
   ],
   "usg": "Any bachelor's degree, then law school (J.D.)",
   "also": [
    "paralegal",
    "complianceofficer"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "paralegal": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Paralegal",
   "soc": "23-2011",
   "edu": "assoc",
   "years": "2 yrs",
   "summary": "Helps lawyers research cases, organize documents, and prepare for trials and deals.",
   "wage": 74300,
   "day": [
    "Research cases",
    "Draft legal documents",
    "Organize case files"
   ],
   "tcsg": "Paralegal Studies",
   "also": [
    "lawyer",
    "legalassistant"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "legalassistant": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Legal Assistant",
   "soc": "43-6012",
   "edu": "assoc",
   "years": "1–2 yrs",
   "summary": "Keeps a law office running — scheduling, preparing documents, and supporting attorneys.",
   "wage": 58100,
   "day": [
    "Prepare legal paperwork",
    "Manage schedules and filings",
    "Support attorneys"
   ],
   "tcsg": "Business administrative technology / legal office certificates",
   "also": [
    "paralegal",
    "lawyer"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "complianceofficer": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Compliance Officer",
   "soc": "13-1041",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Makes sure a company follows the laws and rules for its industry.",
   "wage": 80400,
   "day": [
    "Review policies and records",
    "Train staff on rules",
    "Investigate issues"
   ],
   "usg": "Business, finance, or legal studies",
   "also": [
    "lawyer",
    "riskspecialist"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "itmanager": {
   "inds": [
    "pro",
    "tech"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "IT Manager",
   "soc": "11-3021",
   "edu": "bach",
   "years": "4 yrs + experience",
   "summary": "Leads a company's technology team and plans the systems everyone depends on.",
   "wage": 190200,
   "day": [
    "Plan tech projects and budgets",
    "Lead IT staff",
    "Keep systems secure and running"
   ],
   "usg": "Information technology or computer science",
   "also": [
    "networkadmin",
    "cyberanalyst",
    "systemsanalyst"
   ],
   "fcsPathways": [
    "Computer Science & IT"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "systemsanalyst": {
   "inds": [
    "pro",
    "tech"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Computer Systems Analyst",
   "soc": "15-1211",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Connects business needs and technology — figuring out which systems a company needs and how to make them work.",
   "wage": 117100,
   "day": [
    "Study how teams work",
    "Design system changes",
    "Test new software"
   ],
   "usg": "Information systems or computer science",
   "also": [
    "businessanalyst",
    "softwaredev",
    "itmanager"
   ],
   "fcsPathways": [
    "Computer Science & IT"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "qatester": {
   "inds": [
    "pro",
    "tech"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Software QA Analyst & Tester",
   "soc": "15-1253",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Finds bugs before customers do by testing apps and software.",
   "wage": 109000,
   "day": [
    "Write test plans",
    "Run and automate tests",
    "Report bugs to developers"
   ],
   "usg": "Computer science or information technology",
   "also": [
    "softwaredev",
    "webdev"
   ],
   "fcsPathways": [
    "Computer Science & IT"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "dba": {
   "inds": [
    "pro",
    "tech"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Database Administrator",
   "soc": "15-1242",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Keeps a company's data organized, backed up, fast, and secure.",
   "wage": 111100,
   "day": [
    "Monitor databases",
    "Run backups",
    "Tune performance and security"
   ],
   "usg": "Computer science or information technology",
   "also": [
    "dbarchitect",
    "dataanalyst"
   ],
   "fcsPathways": [
    "Computer Science & IT"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "dbarchitect": {
   "inds": [
    "pro",
    "tech"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Database Architect",
   "soc": "15-1243",
   "edu": "bach",
   "years": "4 yrs + experience",
   "summary": "Designs how a company stores and connects its data so it can grow.",
   "wage": 147700,
   "day": [
    "Design data systems",
    "Plan data security",
    "Guide developers"
   ],
   "usg": "Computer science or information systems",
   "also": [
    "dba",
    "datascientist"
   ],
   "fcsPathways": [
    "Computer Science & IT"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "webdev": {
   "inds": [
    "pro",
    "tech"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Web Developer",
   "soc": "15-1254",
   "edu": "assoc",
   "years": "2 yrs",
   "summary": "Builds and maintains websites and web apps that companies use every day.",
   "wage": 96800,
   "day": [
    "Code web pages",
    "Fix bugs",
    "Work with designers"
   ],
   "tcsg": "Web Site Design/Development",
   "usg": "Computer science or web development",
   "also": [
    "softwaredev",
    "uxdesigner",
    "qatester"
   ],
   "fcsPathways": [
    "Computer Science & IT"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "purchasingmgr": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Purchasing Manager",
   "soc": "11-3061",
   "edu": "bach",
   "years": "4 yrs + experience",
   "summary": "Leads the team that buys the materials, equipment, and services a company needs.",
   "wage": 162900,
   "day": [
    "Negotiate big contracts",
    "Lead buyers",
    "Manage supplier relationships"
   ],
   "usg": "Supply chain management or business",
   "also": [
    "buyer",
    "supplychain"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "buyer": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Buyer & Purchasing Agent",
   "soc": "13-1028",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Finds suppliers, compares prices, and buys what a company needs at the best value.",
   "wage": 83300,
   "day": [
    "Compare suppliers",
    "Place orders",
    "Negotiate prices"
   ],
   "usg": "Supply chain management or business",
   "also": [
    "purchasingmgr",
    "procurementclerk",
    "supplychain"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "procurementclerk": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Procurement Clerk",
   "soc": "43-3061",
   "edu": "cert",
   "years": "Under 1 yr",
   "summary": "Handles purchase orders and tracks deliveries — an entry point into purchasing.",
   "wage": 52300,
   "day": [
    "Process purchase orders",
    "Track deliveries",
    "Keep supplier records"
   ],
   "tcsg": "Business administrative / supply chain certificates",
   "also": [
    "buyer",
    "purchasingmgr"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "facilitiesmgr": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Facilities Manager",
   "soc": "11-3013",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Keeps offices and campuses safe, comfortable, and running — from HVAC to moves.",
   "wage": 129300,
   "day": [
    "Plan building maintenance",
    "Manage vendors",
    "Oversee moves and renovations"
   ],
   "usg": "Facilities or business management",
   "also": [
    "adminservicesmgr",
    "opsmgr"
   ],
   "fcsPathways": [
    "Business & Entrepreneurship"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "architect": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Architect",
   "soc": "17-1011",
   "edu": "bach",
   "years": "5 yrs",
   "summary": "Designs buildings — from offices to schools — balancing looks, safety, and budget.",
   "wage": 117700,
   "day": [
    "Sketch and model designs",
    "Meet with clients",
    "Work with engineers and builders"
   ],
   "usg": "Architecture (B.Arch or M.Arch)",
   "also": [
    "archdrafter",
    "civileng",
    "aemanager"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ],
   "wageSource": "JobsEQ (Georgia)",
   "lanierPath": "Architectural drafting coursework to build CAD/design skills"
  },
  "aemanager": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Architecture & Engineering Manager",
   "soc": "11-9041",
   "edu": "bach",
   "years": "4 yrs + experience",
   "summary": "Leads teams of engineers or architects and keeps big projects on time and budget.",
   "wage": 167400,
   "day": [
    "Plan projects and budgets",
    "Lead technical teams",
    "Review designs"
   ],
   "usg": "Engineering or architecture",
   "also": [
    "civileng",
    "architect"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ],
   "wageSource": "JobsEQ (Georgia)",
   "lanierPath": "Drafting or engineering technology as a hands-on start",
   "ungPath": "Regents' Engineering Pathway: transfer to Georgia Southern, Georgia Tech, Kennesaw State, or Mercer"
  },
  "archdrafter": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Architectural & Civil Drafter",
   "soc": "17-3011",
   "edu": "assoc",
   "years": "2 yrs",
   "summary": "Turns architects' and engineers' ideas into detailed CAD drawings for buildings and roads.",
   "wage": 78900,
   "day": [
    "Create CAD drawings",
    "Update plans",
    "Check measurements"
   ],
   "tcsg": "Architectural and Engineering Drawing Technology",
   "also": [
    "architect",
    "civileng",
    "drafter"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ],
   "wageSource": "JobsEQ (Georgia)",
   "lanierPath": "Architectural and Engineering Drawing Technology degree"
  },
  "civileng": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Civil Engineer",
   "soc": "17-2051",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Designs roads, bridges, water systems, and site plans for a growing county like Forsyth.",
   "wage": 102500,
   "day": [
    "Design site and road plans",
    "Visit job sites",
    "Check plans meet codes"
   ],
   "usg": "Civil engineering",
   "also": [
    "surveyor",
    "archdrafter",
    "aemanager"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "envscientist": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Environmental Scientist",
   "soc": "19-2041",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Studies air, water, and soil to protect people and nature — often as a consultant to companies.",
   "wage": 101600,
   "day": [
    "Collect field samples",
    "Analyze lab results",
    "Write environmental reports"
   ],
   "usg": "Environmental science or biology",
   "also": [
    "civileng"
   ],
   "fcsPathways": [
    "Biotechnology",
    "Public Health"
   ],
   "wageSource": "JobsEQ (Georgia)"
  },
  "surveyor": {
   "inds": [
    "pro"
   ],
   "local": false,
   "demand": "High",
   "gem": false,
   "title": "Surveyor",
   "soc": "17-1022",
   "edu": "bach",
   "years": "4 yrs",
   "summary": "Measures land and sets property lines for new homes, roads, and developments.",
   "wage": 71900,
   "day": [
    "Measure land with GPS and drones",
    "Map property lines",
    "Prepare survey plats"
   ],
   "usg": "Surveying or civil engineering technology",
   "also": [
    "civileng",
    "archdrafter"
   ],
   "fcsPathways": [
    "Engineering & Technology"
   ],
   "wageSource": "JobsEQ (Georgia)"
  }
 },
 "industries": [
  {
   "id": "mfg",
   "name": "Advanced Manufacturing",
   "color": "#e08a2b",
   "tag": "Build it · make it · move it",
   "blurb": "Design, build, and run the machines and products made right here in Forsyth County — precision parts, welding, automation, and engineering.",
   "growth": "+11%",
   "growthSource": "Industrial engineers, projected 2024–34 (BLS Occupational Outlook Handbook)",
   "careers": [
    "welder",
    "cnc",
    "mechatronics",
    "automationtech",
    "mfgeng",
    "qualitytech",
    "drafter",
    "electricaltech",
    "qcanalyst",
    "opsmgr",
    "dronepilot",
    "robotics",
    "evtech",
    "maintenancetech",
    "mecheng",
    "eleceng",
    "indeng",
    "chemeng",
    "indelecrepair",
    "engtech",
    "machmaint",
    "assembler",
    "pressoperator",
    "extruder",
    "moldoperator",
    "multimachine",
    "chemoperator",
    "mixoperator",
    "cutoperator",
    "packaging",
    "papergoods",
    "prodplanner"
   ],
   "programs": {
    "fcs": [
     {
      "name": "Engineering & Technology",
      "desc": null,
      "url": null,
      "highSchools": [
       "denmark",
       "east",
       "central",
       "lambert",
       "north",
       "south",
       "west"
      ],
      "careers": [
       "mfgeng",
       "drafter",
       "automationtech"
      ]
     },
     {
      "name": "Mechatronics",
      "desc": null,
      "url": null,
      "highSchools": [
       "alliance"
      ],
      "careers": [
       "mechatronics",
       "automationtech"
      ]
     },
     {
      "name": "Automotive Technology",
      "desc": null,
      "url": null,
      "highSchools": [
       "central"
      ],
      "careers": [
       "cnc",
       "qualitytech"
      ]
     },
     {
      "name": "Heavy Equipment Operations",
      "desc": null,
      "url": null,
      "highSchools": [
       "east"
      ],
      "careers": [
       "qualitytech",
       "opsmgr"
      ]
     },
     {
      "name": "Construction & Carpentry",
      "desc": null,
      "url": null,
      "highSchools": [
       "east"
      ],
      "careers": [
       "opsmgr",
       "qualitytech"
      ]
     }
    ],
    "lanier": [
     {
      "name": "Mechatronics Technology (A.A.S.)",
      "desc": "Blends mechanical, electrical, and computer skills to install and maintain automated production systems.",
      "url": "https://www.laniertech.edu/programs/building-electrical-manufacturing/mechatronics-technology/",
      "careers": [
       "mechatronics",
       "automationtech"
      ]
     },
     {
      "name": "Precision Machining & Manufacturing",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/building-electrical-manufacturing/precision-machining-and-manufacturing/",
      "careers": [
       "cnc",
       "qualitytech"
      ]
     },
     {
      "name": "Automation Technology (A.A.S.)",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/building-electrical-manufacturing/automation-technology/",
      "careers": [
       "automationtech",
       "mechatronics"
      ]
     },
     {
      "name": "Electrical Systems Technology",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/building-electrical-manufacturing/electrical-systems-technology/",
      "careers": [
       "mechatronics",
       "automationtech"
      ]
     },
     {
      "name": "Welding & Joining Technology",
      "desc": "Learn to join metal using multiple welding processes — a high-demand trade across Forsyth County's manufacturers.",
      "url": "https://www.laniertech.edu/programs/building-electrical-manufacturing/welding-and-joining-technology/",
      "careers": [
       "welder"
      ]
     },
     {
      "name": "Drafting Technology",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/building-electrical-manufacturing/drafting-technology/",
      "careers": [
       "drafter"
      ]
     },
     {
      "name": "Building Automation Systems",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/building-electrical-manufacturing/building-automation-systems/",
      "careers": [
       "automationtech",
       "mechatronics"
      ]
     }
    ],
    "ung": [
     {
      "name": "Engineering (A.S.)",
      "desc": null,
      "url": null,
      "careers": [
       "mfgeng",
       "drafter"
      ]
     },
     {
      "name": "Engineering Technology (A.S.)",
      "desc": null,
      "url": null,
      "careers": [
       "mfgeng",
       "automationtech"
      ]
     },
     {
      "name": "Technology Management (B.A.S.)",
      "desc": null,
      "url": null,
      "careers": [
       "opsmgr",
       "mfgeng"
      ]
     },
     {
      "name": "Digital Design & Fabrication Certificate",
      "desc": null,
      "url": null,
      "careers": [
       "drafter",
       "mfgeng"
      ]
     }
    ]
   },
   "employers": [
    {
     "name": "A.C. Smith Poultry Company",
     "url": null,
     "also": []
    },
    {
     "name": "American BOA Inc",
     "url": "https://americanboas.com/",
     "also": []
    },
    {
     "name": "AV Stumpfl Inc",
     "url": "https://avstumpfl.com/en/",
     "also": []
    },
    {
     "name": "Blastec Inc.",
     "url": "https://www.blastec.com/",
     "also": []
    },
    {
     "name": "Collins Company",
     "url": "https://www.collinscompany.com/",
     "also": []
    },
    {
     "name": "Cross Technologies",
     "url": "https://www.crosstechnologies.com/",
     "also": [
      "tech"
     ]
    },
    {
     "name": "Dependable Tube Bending LLC",
     "url": "http://dependabletubebending.com",
     "also": []
    },
    {
     "name": "Dieffenbacher USA, Inc.",
     "url": "https://dieffenbacher.com/",
     "also": []
    },
    {
     "name": "DMAC Industries, Inc",
     "url": "https://www.d-macindustries.com/",
     "also": []
    },
    {
     "name": "Durham & Taylor Supply Company",
     "url": "https://www.durhamtaylorsupply.com/",
     "also": []
    },
    {
     "name": "Flex Fab Inc.",
     "url": "https://www.flex-fab.com/",
     "also": []
    },
    {
     "name": "FUTURA North America Inc.",
     "url": "https://www.futuraconverting.com/en/home/",
     "also": []
    },
    {
     "name": "Georgia Manufacturing Alliance",
     "url": "https://www.georgiamanufacturingalliance.com/",
     "also": []
    },
    {
     "name": "Georgia Thermal Products",
     "url": "https://www.gathermal.com/",
     "also": []
    },
    {
     "name": "GIK Acoustics",
     "url": "https://www.gikacoustics.com/",
     "also": []
    },
    {
     "name": "Harben",
     "url": "https://www.harben.com/",
     "also": []
    },
    {
     "name": "Kamstrup Water Metering LLC",
     "url": "https://www.kamstrup.com/en-us/find-us",
     "also": []
    },
    {
     "name": "L3 Harris",
     "url": "https://www.l3harris.com/",
     "also": []
    },
    {
     "name": "Mattress Safe",
     "url": "http://mattresssafe.com",
     "also": []
    },
    {
     "name": "Mission Allied Group, LLC.",
     "url": "https://www.industrynet.com/notify/bot/",
     "also": []
    },
    {
     "name": "Motovario Corporation",
     "url": "https://www.motovario.com/",
     "also": []
    },
    {
     "name": "MRI Next Generation Manufacturing",
     "url": "https://mri-inc.net/",
     "also": []
    },
    {
     "name": "Precision Welding Group",
     "url": "https://precisionweldinggroup.com/",
     "also": []
    },
    {
     "name": "River Valley Ingredients",
     "url": "https://rivervalleyingredients.com/",
     "also": []
    },
    {
     "name": "S & S Technical, LLC",
     "url": "https://sstechnical.com/",
     "also": []
    },
    {
     "name": "Scientific Games",
     "url": "https://www.scientificgames.com/",
     "also": [
      "pro"
     ]
    },
    {
     "name": "Siemens Corporation",
     "url": "https://www.siemens.com/us/en.html",
     "also": []
    },
    {
     "name": "Sterling Deaerator Company",
     "url": "https://www.sterlingdeaerator.com/",
     "also": []
    },
    {
     "name": "Swagelok",
     "url": "https://www.swagelok.com/en",
     "also": []
    },
    {
     "name": "SYENSQO",
     "url": "https://www.syensqo.com/",
     "also": [
      "bio"
     ]
    },
    {
     "name": "TAG Signs, LLC",
     "url": "http://tagsigns.com",
     "also": []
    },
    {
     "name": "Techlong International Inc.",
     "url": "https://www.tech-long-intl.com/",
     "also": []
    },
    {
     "name": "United Recycling of Cumming, LLC",
     "url": "https://unitedrecyclinginc.com/",
     "also": []
    }
   ],
   "community": {
    "Medical Device Manufacturing": [
     "3d Dds",
     "A & M Instruments Inc",
     "Biotech Inc",
     "Blu Tech Lenses",
     "Brain Ultimate",
     "Careserv Technologies LLC",
     "DELTA Medical Systems, Inc.",
     "Georgia Brace & Spine",
     "Zimmer Biomet"
    ],
    "Robotics & Automation": [
     "AGILOX North America",
     "Container Automation Systems",
     "Geek+",
     "IMO Automation, LLC",
     "Mujin Corp",
     "Rockwell Automation",
     "Siemens AG",
     "Softwear Government Solutions, Inc",
     "Universal Controls Inc"
    ],
    "Electronics & Semiconductors": [
     "ASMPT SMT Solutions",
     "AV Stumpfl Inc.",
     "Celestica",
     "Cross Technologies, Inc",
     "Flip Electronics",
     "IPTE USA",
     "Ingenico Group",
     "Innovative Circuits Inc",
     "KraftPowercon, Inc",
     "L3 Harris Military Displays",
     "Micron",
     "Nidec Corporation",
     "Ocean Networks",
     "Power Integrations, Inc.",
     "Precision, Inc.",
     "S.E.A. America",
     "International Display Corp",
     "Flight Display Systems"
    ],
    "Precision Tooling & Machining": [
     "Blow Mold Services, LLC",
     "Dave's Tool & Die",
     "Electro Optic US",
     "Fairbanks Scales",
     "Gunnco Pump & Control Inc",
     "Harben, Inc.",
     "Hoover Precision Products, Inc.",
     "ITH Bolting Technology",
     "J O King Inc",
     "Lothar Walther Precision Tool",
     "MRI",
     "Trendelkamp Lp",
     "Vision Mold Works"
    ],
    "Other Manufacturing": [
     "Complete Packaging Solutions & Systems Inc",
     "FSI Solutions / Flanders Scientific",
     "Mesh Engineering & Manufacturing",
     "Pump Measure Control"
    ],
    "Industrial Machinery & Equipment": [
     "Ficep Corporation",
     "Skaltek",
     "VisiConsult X-Ray Systems & Solutions"
    ],
    "Materials & Chemicals": [
     "Leachator Pumping Systems, Inc.",
     "Pirtek Usa Inc",
     "Quaker Houghton",
     "Stryten Energy",
     "Tosoh Specialty Chemicals USA, Inc."
    ],
    "Power & Electrical": [
     "NetZero USA",
     "Panduit",
     "Power Products",
     "Quantus Power Solutions",
     "Siemens AG (Suwanee)",
     "Vertiv",
     "Vossloh Kiepe Inc"
    ],
    "Corporate & Divisional HQs": [
     "AutomationDirect",
     "DataScan",
     "Hansgrohe USA",
     "Hoover Precision Products",
     "Metcam",
     "Sawnee EMC",
     "Scientific Games (Lottery Division)"
    ]
   },
   "hero": "img/industries/mfg.jpg",
   "heroAlt": "An engineer working on a laptop beside automotive wiring test rigs",
   "heroPos": "center 50%"
  },
  {
   "id": "health",
   "name": "Healthcare",
   "color": "#c0392b",
   "tag": "Care for your community",
   "blurb": "Help people heal and stay well — nursing, dental, emergency care, therapy, and imaging across Forsyth County's clinics and hospitals.",
   "growth": "+8.4%",
   "growthSource": "Healthcare & social assistance sector, projected 2024–34 (BLS Employment Projections)",
   "careers": [
    "rn",
    "dentalhyg",
    "medassist",
    "paramedic",
    "radtech",
    "pta",
    "healthinfo",
    "phlebotomist",
    "labtech",
    "vettech",
    "pharmtech",
    "physician",
    "anesthesiologist",
    "surgeon",
    "pa",
    "np",
    "crna",
    "perfusionist",
    "surgtech",
    "anesthesiatech",
    "sterileproc",
    "sonographer",
    "resptherapist",
    "pharmacist",
    "pt",
    "athletictrainer",
    "ot",
    "ota",
    "dentist",
    "slp",
    "cna",
    "lpn",
    "medlabtech",
    "hes",
    "hcsw",
    "massage",
    "healthmgr",
    "medsec",
    "mhsw",
    "ohsspec",
    "ohstech",
    "ophlab",
    "ophtech",
    "optician",
    "psychtech",
    "mhcounselor",
    "chw",
    "rehabcounselor",
    "cardiotech",
    "psychologist",
    "dentalasst",
    "dentallab",
    "dietitian",
    "erphysician",
    "internist"
   ],
   "programs": {
    "fcs": [
     {
      "name": "Allied Health & Medicine",
      "desc": null,
      "url": null,
      "highSchools": [
       "denmark",
       "west",
       "east"
      ],
      "careers": [
       "medassist",
       "rn"
      ]
     },
     {
      "name": "Clinical Lab",
      "desc": null,
      "url": null,
      "highSchools": [
       "alliance"
      ],
      "careers": [
       "labtech",
       "phlebotomist"
      ]
     },
     {
      "name": "Emergency Medical Technician",
      "desc": "A high school CTAE pathway (Alliance Academy) in emergency patient care at the EMT level: assessment, trauma and medical emergencies, and ambulance operations. A direct feeder into Lanier Tech's EMS Education program.",
      "url": null,
      "careers": [
       "paramedic"
      ],
      "highSchools": [
       "alliance"
      ]
     },
     {
      "name": "Emergency Medical Responder",
      "desc": "A high school CTAE pathway (Alliance Academy) covering first-on-scene emergency care: patient assessment, CPR, bleeding control, and stabilizing patients until EMS arrives.",
      "url": null,
      "careers": [
       "paramedic"
      ],
      "highSchools": [
       "alliance"
      ]
     },
     {
      "name": "Biotechnology",
      "desc": null,
      "url": null,
      "highSchools": [
       "central",
       "lambert",
       "south"
      ],
      "careers": [
       "labtech",
       "researchasst"
      ]
     },
     {
      "name": "Phlebotomy",
      "desc": null,
      "url": null,
      "highSchools": [
       "lambert"
      ],
      "careers": [
       "phlebotomist"
      ]
     },
     {
      "name": "Sports Medicine",
      "desc": null,
      "url": null,
      "highSchools": [
       "lambert",
       "north"
      ],
      "careers": [
       "paramedic",
       "medassist"
      ]
     },
     {
      "name": "Public Health",
      "desc": null,
      "url": null,
      "highSchools": [
       "north",
       "fva"
      ],
      "careers": [
       "rn",
       "medassist"
      ]
     },
     {
      "name": "Mental Health Professional",
      "desc": null,
      "url": null,
      "highSchools": [
       "south"
      ],
      "careers": [
       "medassist"
      ]
     }
    ],
    "lanier": [
     {
      "name": "Associate of Science in Nursing",
      "desc": "Prepares graduates to sit for the NCLEX-RN and begin work as registered nurses.",
      "url": "https://www.laniertech.edu/programs/healthcare/associate-of-science-in-nursing/",
      "careers": [
       "rn"
      ]
     },
     {
      "name": "Practical Nursing",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/healthcare/practical-nursing/",
      "careers": [
       "rn"
      ]
     },
     {
      "name": "Dental Hygiene & Dental Assisting",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/healthcare/dental-assisting/",
      "careers": [
       "dentalhyg"
      ]
     },
     {
      "name": "Medical Assisting",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/healthcare/medical-assisting/",
      "careers": [
       "medassist"
      ]
     },
     {
      "name": "Radiologic Technology / CT",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/healthcare/radiologic-technology/",
      "careers": [
       "radtech"
      ]
     },
     {
      "name": "Physical Therapist Assistant (A.A.S.)",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/healthcare/physical-therapist-assistant/",
      "careers": [
       "medassist"
      ]
     },
     {
      "name": "EMS Education",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/healthcare/ems-education/",
      "careers": [
       "paramedic"
      ]
     },
     {
      "name": "Health Information Management",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/healthcare/health-information-management-technology/",
      "careers": [
       "medassist"
      ]
     }
    ],
    "ung": [
     {
      "name": "Nursing (BSN)",
      "desc": "A four-year bachelor's degree for registered nurses, opening leadership and specialty roles.",
      "url": "https://ung.edu/degrees/bachelors/nursing.php",
      "careers": [
       "rn"
      ]
     },
     {
      "name": "Kinesiology (A.S. & B.S.)",
      "desc": null,
      "url": null,
      "careers": [
       "paramedic"
      ]
     },
     {
      "name": "Clinical Health Sciences (A.S.)",
      "desc": null,
      "url": null,
      "careers": [
       "labtech",
       "radtech"
      ]
     },
     {
      "name": "Health Informatics & Administration",
      "desc": null,
      "url": null,
      "careers": [
       "medassist"
      ]
     },
     {
      "name": "Human Services Delivery & Administration",
      "desc": null,
      "url": null,
      "careers": [
       "medassist"
      ]
     }
    ]
   },
   "employers": [
    {
     "name": "4EVERYOUNG Anti Aging Solutions",
     "url": "https://4everyoungantiaging.com/",
     "also": []
    },
    {
     "name": "A Plus Dentistry",
     "url": "https://aplusdentistry.com/",
     "also": []
    },
    {
     "name": "ABW Solutions, LLC",
     "url": "https://abwmedtrans.com/",
     "also": []
    },
    {
     "name": "Bragg Dental",
     "url": "https://www.braggdental.com/",
     "also": []
    },
    {
     "name": "Central EMS",
     "url": "https://priorityambulance.com/brands/central-ems/",
     "also": []
    },
    {
     "name": "Children's Healthcare of Atlanta Forsyth",
     "url": "https://www.choa.org/",
     "also": []
    },
    {
     "name": "Comfort Keepers",
     "url": "https://www.comfortkeepers.com/",
     "also": []
    },
    {
     "name": "ConfiDENT Cumming, LLC.",
     "url": "https://confidentsmiles4u.com/",
     "also": []
    },
    {
     "name": "Cumming Pediatric Dentistry & Orthodontics",
     "url": "https://www.cummingpedoortho.com/",
     "also": []
    },
    {
     "name": "Dermani MedSpa - Cumming",
     "url": "https://dermanimedspa.com/cumming-ga/",
     "also": []
    },
    {
     "name": "Encompass Health Rehabilitation Hospital",
     "url": "https://www.encompasshealth.com/locations/cumming-rehab",
     "also": []
    },
    {
     "name": "Georgia Implants and Dentures",
     "url": "https://www.georgiaimplantsanddentures.com/",
     "also": []
    },
    {
     "name": "HOPE Primary Care & Dentistry",
     "url": "https://hopepcp.com/",
     "also": []
    },
    {
     "name": "Hello Family Dental",
     "url": "https://www.hellofamilydental.com/",
     "also": []
    },
    {
     "name": "Homestead Animal Hospital",
     "url": "https://www.vethomestead.com/",
     "also": [
      "bio"
     ]
    },
    {
     "name": "Kaiser Permanente",
     "url": "https://healthy.kaiserpermanente.org/",
     "also": [
      "pro"
     ]
    },
    {
     "name": "Magnolia Pharmacy",
     "url": "https://mymagnoliarx.com/",
     "also": [
      "bio"
     ]
    },
    {
     "name": "MDSi Inc",
     "url": "https://www.mdsiinc.com/",
     "also": [
      "tech"
     ]
    },
    {
     "name": "North Atlanta Family Dentistry",
     "url": "https://www.smilegeorgia.com/",
     "also": []
    },
    {
     "name": "Northeast Georgia Health System",
     "url": "https://www.nghs.com/",
     "also": []
    },
    {
     "name": "Northside Hospital-Forsyth",
     "url": "https://www.northside.com/locations/northside-hospital-forsyth",
     "also": []
    },
    {
     "name": "Reboot Health (Zivel Cumming)",
     "url": "https://www.zivel.com/locations/georgia/windermere",
     "also": []
    },
    {
     "name": "Sawnee Family Dentistry, PC",
     "url": "https://www.sawneefamilydentistry.com/",
     "also": []
    },
    {
     "name": "Serenity Orthodontics",
     "url": "https://www.serenityortho.com/",
     "also": []
    },
    {
     "name": "SmileBox / Lifeway Family Dental",
     "url": "https://smileboxdental.com/",
     "also": []
    },
    {
     "name": "Vickery Animal Hospital",
     "url": "https://vickeryanimalhospital.com/",
     "also": [
      "bio"
     ]
    },
    {
     "name": "Wellstar North Fulton Medical Center",
     "url": "https://www.wellstar.org/",
     "also": []
    }
   ],
   "community": {
    "Dental": [
     "A1 Dental",
     "Ace Digital Dental Laboratory LLC",
     "Advanced Dental Associates, LLC",
     "Alec N Elchahal PC",
     "All Smiles Family & Cosmetic Dentistry",
     "All Stars Pediatric Dentistry",
     "Alpha Cosmetic Dentistry Inc",
     "Alpharetta Children's Dentistry",
     "Alpharetta Comprehensive Dentistry",
     "Aspen Dental",
     "Atlanta Oral & Facial Surgery",
     "Avenue Dental",
     "Castleberry Dental",
     "Center for Advanced Dentistry",
     "Children & Teen Dental Group",
     "Comprehensive Dental Care",
     "Cumming Dental Associates",
     "DentFirst",
     "Dental Smiles At Johns Creek",
     "Dental Town",
     "Dentistry At Vickery Creek",
     "Dentistry For Children",
     "Dentistry at Windermere",
     "Dentistry for Children Llc",
     "Dentistry for Smiles",
     "Dr. Skognes",
     "Exceptional Dentistry",
     "Family Dentistry & Orthodontics",
     "Family Dentistry of Forsyth",
     "Great Expressions Dental Centers",
     "Greater Atlanta Oral Facial Surgery, LLC",
     "Hiser Orthodontics",
     "Hope Dentistry Llc",
     "Ideal Dental",
     "Imagix Dental",
     "Inspirational Smiles",
     "Inspiring Smiles",
     "John's Creek Dental Care",
     "Karl Lugus, DDS",
     "Lemons Dental Esthetics",
     "Mark Lipinski Llc",
     "Max Couch, Jr, Dds, Mds",
     "Midway Family Dentistry",
     "Montes Periodontics & Implant Dentistry",
     "Natural Smile Dental Lab Denture repair",
     "North Cumming Dentistry",
     "North Fulton Endodontics, P.C.",
     "North Georgia Dental Care",
     "North Georgia Oral Surgery",
     "North Georgia Smiles",
     "O'Rourke Family and Cosmetic Dentistry",
     "Pediatric Dentistry Of Forsyth",
     "Pinnacle Endodontics Of GA",
     "Pleasant Dentistry",
     "Reznik & Vaine",
     "Sage Dental",
     "Shackelford Dental",
     "Smile Creations Dental",
     "Smile Doctors",
     "Smile Pop",
     "Tim Devine Pc",
     "Village Pediatric Dentistry",
     "Walton Orthodontics",
     "Washburn Family Dentistry",
     "Windemere Orthodontics",
     "Windermere Dental",
     "Windermere Orthodontics",
     "Cumming Dental Management, Inc"
    ],
    "Medical": [
     "Academy Orthopedics",
     "Advanced Urology",
     "Alderdice Sports & Family",
     "AllCare",
     "Allergy and Asthma Consultants, P.C.",
     "Alpha Medical Assoc Profe",
     "Alpha OBGYN",
     "Alpharetta Pediatrics",
     "Ankle & Foot Centers of North Georgia",
     "Arthritis & Total Joint Specialists",
     "Atlanta Allergy & Asthma",
     "Atlanta Bariatrics",
     "Atlanta Cancer Care",
     "Atlanta Center-dermatologic",
     "Atlanta ENT, Sinus & Allergy Associates, P.C.",
     "Atlanta Gastroenterology",
     "Atlanta Heart Specialists",
     "Atlanta Plastic Surgery, PC",
     "Atlanta Vein Specialists",
     "Aura Functional Neurology Center Llc",
     "Bald Ridge Family Practice",
     "Baptist North Family Medicine",
     "Behaviorlink",
     "CPM OB/GYN",
     "Campbell Family Medicine",
     "Cancer and Blood Specialists of GA",
     "CardioVascular Group, P.C.",
     "Children's Cardiology Svc",
     "Children's Cardiovascular Medicine, P.C.",
     "Children's Healthcare of Atlanta Cardiology, Inc.",
     "Children's Medical Group, P.C.",
     "Clayton Robert D MD",
     "Cleaver Dermatology and Aesthetics",
     "Colon & Rectal Clinic",
     "Creekview Pediatrics",
     "Cumming Family Medicine",
     "Cumming Family Medicine Inc",
     "Cumming Pediatric Group",
     "Daulton E. Todd, Jr. MD",
     "Dawson Pediatrics",
     "Derm Clinic MD",
     "Dermatology Associates of Georgia",
     "Digestive Care Physicians LLC",
     "Dominion Orthopaedic Clinic, LLC",
     "Dr. John Lee",
     "Dr. Shannon Mize",
     "ENT of Georgia",
     "Ear, Nose & Throat Institute",
     "Emory Healthcare Inc",
     "Family First Primary Clinic Llc",
     "Family Practice Center, PC",
     "Forefront Dermatology, S.c.",
     "Forsyth Foot & Ankle",
     "GI North Clinic",
     "Genesis Health Center",
     "Georgia Cancer Specialists",
     "Georgia Colon & Rectal Surgical Associates",
     "Georgia Gynecologic Oncology",
     "Georgia Pain & Wellness Center",
     "Georgia Retina PC",
     "Georgia Urology",
     "Georgia's Allergy & Asthma Institute",
     "Goyco Internal Medicine",
     "Heart & Vascular Care",
     "Hemorrhoid Centers of America",
     "Hogan Healthcare Center Pc",
     "Idsga",
     "Indira Devu Md Pc",
     "Infectious Disease Consultants",
     "Infectious Disease Professionals",
     "Infectious Disease Services of GA, PC",
     "Internal Medicine Assoc-John",
     "John's Creek ENT",
     "Johns Creek Gastroenterology",
     "Johns Creek Pediatrics",
     "Johns Creek Primary Care",
     "Johns Creek Surgery",
     "Kidney Care Center Of Georgia",
     "Lakeside Pediatrics",
     "Many Smiles Dental",
     "Marietta Eye Clinic",
     "Milan Eye Center",
     "Modern Obstetrics & Gynecology",
     "My Pain Clinic",
     "NSC Cardiology",
     "North Atlanta Dermatology",
     "North Atlanta Plastic Surgery Group",
     "North Atlanta Primary Care",
     "North Atlanta Vascular & Vein Center",
     "North Atlanta Vascular & Vein-Cummings, GA",
     "North Atlanta Women's Care",
     "North Fulton Neurology",
     "North Point Pulmonary Associates",
     "North Pointe OB/GYN Associates",
     "Northeast Georgia Physicians Group",
     "Northside Anesthesiology Consultants, LLC",
     "Northside ENT Specialists",
     "Northside Family Medicine",
     "Northside Nephrology P.C.",
     "Northside Pulmonary & Sleep Medicine",
     "Northside Urgent Care and Family Medicine",
     "Obstetrics & Gynecology of Atlanta PC",
     "Olansky Dermatology & Aesthetics",
     "One Family Pediatrics, LLC",
     "Paul Internal Medicine",
     "Paul Korb, DDS",
     "Peach Clinic",
     "Peachtree Immediate Care",
     "Peachtree Orthopedics",
     "Peachtree Women's Clinic",
     "Pediatric Associates of Johns Creek, PC",
     "Pediatrix",
     "Perimeter North Family Medicine",
     "Perimeter North Medical Associates",
     "Perlow Urology Practice",
     "Physician's Express Care",
     "Pickford Medical Clinic",
     "Premier Medical Associates",
     "Roswell Pediatric Center, P.C",
     "Scott Griffith Md",
     "Smiles For Kids Children's Dentistry",
     "Souteast Medical Group",
     "South Atlanta Urology and Gynecology",
     "Southern Skin & Beauty Bar",
     "Spectrum Neurosurgical Specialists",
     "Stahl Primary Care",
     "Summit Spine & Joint Centers",
     "Sweet Dreams",
     "Tama Clinic",
     "The Hand & Upper Extremity Center of Georgia",
     "The Little Clinic",
     "The Vein Center",
     "Thomas Lifetime Health Llc",
     "United Pediatrics",
     "Vaccines On The Go Inc",
     "VeinInnovations",
     "Vickery Pediatrics",
     "Village Medical",
     "Vishal Bhalani Md",
     "Vital Neurology Llc"
    ],
    "Imaging": [
     "Advanced Imaging Centers",
     "American Health Imaging",
     "Bako DX",
     "First Impression 3D Imaging",
     "ImageLink",
     "Resurgens Orthopaedics",
     "Women's Imaging Specialists"
    ],
    "Lab": [
     "Clinical Pathology Labs Se",
     "Diagnostic Solutions Laboratory",
     "LabCorp",
     "Omega Molecular Laboratories",
     "Quest Diagnostics",
     "Transmed Co"
    ]
   },
   "hero": "img/industries/health.jpg",
   "heroAlt": "A surgical team in blue scrubs operating under bright lights",
   "heroPos": "center 45%"
  },
  {
   "id": "bio",
   "name": "Bio & Life Sciences",
   "color": "#9b5bb5",
   "tag": "Science that improves lives",
   "blurb": "Work in biology, chemistry, and laboratory science — the research, testing, and discovery behind medicine, health, and biotechnology.",
   "growth": "+8.7%",
   "growthSource": "Scientific R&D services (physical, engineering & life sciences), projected 2024–34 (BLS Employment Projections)",
   "careers": [
    "radtech",
    "phlebotomist",
    "labtech",
    "biologist",
    "chemist",
    "qcanalyst",
    "researchasst",
    "vettech",
    "pharmtech",
    "pharmacist",
    "medlabtech",
    "vet",
    "foodscientist",
    "chemeng"
   ],
   "programs": {
    "fcs": [
     {
      "name": "Biotechnology",
      "desc": null,
      "url": null,
      "highSchools": [
       "central",
       "lambert",
       "south"
      ],
      "careers": [
       "labtech",
       "researchasst"
      ]
     },
     {
      "name": "Veterinary Science",
      "desc": null,
      "url": null,
      "highSchools": [
       "denmark",
       "central",
       "north"
      ],
      "careers": [
       "vettech"
      ]
     },
     {
      "name": "Clinical Lab",
      "desc": null,
      "url": null,
      "highSchools": [
       "alliance"
      ],
      "careers": [
       "labtech",
       "phlebotomist"
      ]
     },
     {
      "name": "Public Health",
      "desc": null,
      "url": null,
      "highSchools": [
       "fva",
       "north"
      ],
      "careers": [
       "labtech"
      ]
     }
    ],
    "lanier": [
     {
      "name": "Phlebotomy",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/healthcare/phlebotomy-technician/",
      "careers": [
       "phlebotomist"
      ]
     },
     {
      "name": "Medical lab support coursework",
      "desc": null,
      "url": "https://careertraining.laniertech.edu/health-and-fitness-medical-programs/",
      "careers": [
       "labtech"
      ]
     }
    ],
    "ung": [
     {
      "name": "Biology (B.S.)",
      "desc": "Foundation for lab, research, healthcare, and biotechnology careers.",
      "url": "https://ung.edu/degrees/bachelors/biology.php",
      "careers": [
       "biologist",
       "researchasst"
      ]
     },
     {
      "name": "Chemistry (B.S.)",
      "desc": null,
      "url": null,
      "careers": [
       "biologist",
       "researchasst"
      ]
     },
     {
      "name": "Chemistry with Biochemistry Concentration",
      "desc": null,
      "url": null,
      "careers": [
       "researchasst",
       "biologist"
      ]
     },
     {
      "name": "Clinical Health Sciences (A.S.)",
      "desc": null,
      "url": null,
      "careers": [
       "labtech"
      ]
     }
    ]
   },
   "employers": [
    {
     "name": "SYENSQO",
     "url": "https://www.syensqo.com/",
     "also": [
      "mfg"
     ]
    },
    {
     "name": "Magnolia Pharmacy",
     "url": "https://mymagnoliarx.com/",
     "also": [
      "health"
     ]
    },
    {
     "name": "Homestead Animal Hospital",
     "url": "https://www.vethomestead.com/",
     "also": [
      "health"
     ]
    },
    {
     "name": "Vickery Animal Hospital",
     "url": "https://vickeryanimalhospital.com/",
     "also": [
      "health"
     ]
    },
    {
     "name": "Children's Healthcare of Atlanta (Research)",
     "url": "https://www.choa.org/",
     "also": []
    },
    {
     "name": "Healthy Vending Options, Inc",
     "url": "https://healthyvendingoptions.net/",
     "also": []
    }
   ],
   "community": {
    "Biopharmaceutical & Devices": [
     "Alimera Sciences",
     "Zimmer Biomet",
     "Hanger",
     "Southern Prosthetic Supply (SPS)",
     "BioTech",
     "Micron",
     "Enveric Biosciences, Inc"
    ],
    "Clinical & Medical Research Services": [
     "In-Quest Medical Research",
     "Fusion Life Sciences Tech"
    ]
   },
   "hero": "img/industries/bio.jpg",
   "heroAlt": "A lab technician in a hairnet and gloves working at a microscope",
   "heroPos": "center 40%"
  },
  {
   "id": "pro",
   "name": "Professional Services + HQs",
   "color": "#2563b0",
   "tag": "Lead it · grow it · run it",
   "blurb": "Drive business strategy, marketing, finance, and operations for the companies headquartered right here in Forsyth County.",
   "growth": "+7.5%",
   "growthSource": "Professional, scientific & technical services sector, projected 2024–34 (BLS Employment Projections)",
   "careers": [
    "marketing",
    "businessanalyst",
    "financialadvisor",
    "sales",
    "projectmgr",
    "hrspecialist",
    "opsmgr",
    "accountexec",
    "dataanalyst",
    "uxdesigner",
    "graphicdesigner",
    "accountant",
    "finanalyst",
    "actuary",
    "fintechdev",
    "payrollspec",
    "supplychain",
    "ceo",
    "adminservicesmgr",
    "bizopsspec",
    "opsresearch",
    "budgetanalyst",
    "creditanalyst",
    "finmanager",
    "riskspecialist",
    "underwriter",
    "taxpreparer",
    "hrmanager",
    "hrassistant",
    "compbenefits",
    "trainingmgr",
    "trainingspec",
    "marketingmgr",
    "prmanager",
    "prspecialist",
    "salesmgr",
    "eventplanner",
    "lawyer",
    "paralegal",
    "legalassistant",
    "complianceofficer",
    "itmanager",
    "systemsanalyst",
    "qatester",
    "dba",
    "dbarchitect",
    "webdev",
    "purchasingmgr",
    "buyer",
    "procurementclerk",
    "facilitiesmgr",
    "architect",
    "aemanager",
    "archdrafter",
    "civileng",
    "envscientist",
    "surveyor",
    "softwaredev",
    "cyberanalyst",
    "datascientist"
   ],
   "programs": {
    "fcs": [
     {
      "name": "Business & Entrepreneurship",
      "desc": null,
      "url": null,
      "highSchools": [
       "denmark",
       "east",
       "south"
      ],
      "careers": [
       "businessanalyst",
       "opsmgr"
      ]
     },
     {
      "name": "Marketing",
      "desc": null,
      "url": null,
      "highSchools": [
       "denmark",
       "east",
       "central",
       "fva",
       "lambert",
       "north",
       "south",
       "west"
      ],
      "careers": [
       "marketing"
      ]
     },
     {
      "name": "Finance & Accounting",
      "desc": null,
      "url": null,
      "highSchools": [
       "alliance",
       "denmark",
       "lambert",
       "south",
       "west"
      ],
      "careers": [
       "financialadvisor"
      ]
     },
     {
      "name": "Digital Media & Communications",
      "desc": null,
      "url": null,
      "highSchools": [
       "alliance",
       "east",
       "central",
       "fva",
       "lambert",
       "north",
       "south",
       "west"
      ],
      "careers": [
       "marketing",
       "uxdesigner"
      ]
     }
    ],
    "lanier": [
     {
      "name": "Business Management (A.A.S.)",
      "desc": "Practical management training covering operations, HR, and finance — ready for supervisory roles in two years.",
      "url": "https://www.laniertech.edu/programs/business/business-management/",
      "careers": [
       "opsmgr",
       "hrspecialist"
      ]
     },
     {
      "name": "Accounting Technology",
      "desc": null,
      "url": "https://www.laniertech.edu/programs/business/accounting/",
      "careers": [
       "financialadvisor"
      ]
     },
     {
      "name": "Digital Marketing Certificate",
      "desc": "A fast-track credential for launching careers in social media, SEO, content, and digital advertising.",
      "url": "https://careertraining.laniertech.edu/training-programs/digital-marketing-strategist/",
      "careers": [
       "marketing"
      ]
     },
     {
      "name": "Project Management Certificate",
      "desc": null,
      "url": "https://careertraining.laniertech.edu/business-project-management-programs/",
      "careers": [
       "projectmgr"
      ]
     }
    ],
    "ung": [
     {
      "name": "Business Administration (B.B.A.)",
      "desc": "A broad foundation in strategy, finance, and management — the gateway to leadership roles across any industry.",
      "url": null,
      "careers": [
       "businessanalyst",
       "opsmgr"
      ]
     },
     {
      "name": "Marketing (B.B.A.)",
      "desc": "Build skills in brand strategy, digital marketing, and consumer behavior for agencies and in-house teams alike.",
      "url": null,
      "careers": [
       "marketing"
      ]
     },
     {
      "name": "Accounting (B.B.A.)",
      "desc": null,
      "url": null,
      "careers": [
       "financialadvisor"
      ]
     },
     {
      "name": "Communication (B.A.)",
      "desc": null,
      "url": null,
      "careers": [
       "marketing",
       "uxdesigner"
      ]
     },
     {
      "name": "Organizational Leadership (B.A.S.)",
      "desc": null,
      "url": null,
      "careers": [
       "hrspecialist",
       "opsmgr"
      ]
     }
    ]
   },
   "employers": [
    {
     "name": "1st Franklin Financial Corporation",
     "url": "https://www.1ffc.com/",
     "also": []
    },
    {
     "name": "AWE! Creative & Marketing",
     "url": "https://prospeo.io/c/awe-creative-marketing",
     "also": []
    },
    {
     "name": "Because Mom Marketing & Social Agency",
     "url": "https://www.becausemommarketing.com/",
     "also": []
    },
    {
     "name": "Better Business Bureau of Metro Atlanta, Athens, & NE Georgia",
     "url": "https://www.bbb.org/",
     "also": []
    },
    {
     "name": "Black Bird Motion Media LLC",
     "url": "https://blackbirdme.com/",
     "also": []
    },
    {
     "name": "Conquest Strategic Marketing",
     "url": "https://conquestsm.com/",
     "also": []
    },
    {
     "name": "Cooper & Company General Contractors, Inc.",
     "url": "https://www.coopergc.com/",
     "also": []
    },
    {
     "name": "Cork & Glass",
     "url": "https://corkandglass.com/",
     "also": []
    },
    {
     "name": "Duffey Southeast Construction, Inc.",
     "url": "https://www.duffeyse.com/",
     "also": []
    },
    {
     "name": "EWISE Marketing & Communications",
     "url": "https://www.ewisecommunications.com/",
     "also": []
    },
    {
     "name": "Forsyth Local",
     "url": null,
     "also": []
    },
    {
     "name": "Keller Williams Realty Community Partners",
     "url": "https://kw.com/",
     "also": []
    },
    {
     "name": "MainStreet400",
     "url": "https://mainstreet400.com/website-design/",
     "also": []
    },
    {
     "name": "Newton Simon Advertising",
     "url": "https://newtonsimon.com/",
     "also": []
    },
    {
     "name": "North Georgia Community Foundation",
     "url": "https://www.ngcf.org/",
     "also": []
    },
    {
     "name": "OUTFRONT Media",
     "url": "https://www.outfrontmedia.com/",
     "also": []
    },
    {
     "name": "Phoenix Benefits Management",
     "url": "https://www.phoenixpbm.com/",
     "also": []
    },
    {
     "name": "Renaissance Marketing",
     "url": "https://www.renaissance-marketing.com/",
     "also": []
    },
    {
     "name": "Riptide LLC",
     "url": "https://www.riptidellc.com/about-3",
     "also": []
    },
    {
     "name": "Sandler Sales Institute",
     "url": "https://www.sandler.com/",
     "also": []
    },
    {
     "name": "Schooley Mitchell of Cumming",
     "url": "https://www.schooleymitchell.com/",
     "also": []
    },
    {
     "name": "Wingman Payments",
     "url": "https://wingmanpayments.com/",
     "also": []
    },
    {
     "name": "Winter Construction",
     "url": "https://www.winter-construction.com/",
     "also": []
    },
    {
     "name": "Working Web Media, LLC",
     "url": "https://www.workingwebmedia.com/",
     "also": []
    },
    {
     "name": "Yonder Agency",
     "url": "https://www.yonderagency.com/",
     "also": []
    }
   ],
   "community": {
    "Corporate & Divisional HQs": [
     "AutomationDirect",
     "Sawnee EMC",
     "Hoover Precision Products",
     "DataScan",
     "Metcam",
     "Scientific Games (Lottery Division)",
     "Hansgrohe USA",
     "PBD Worldwide",
     "Tele-Consultants Inc",
     "Acorn Management Partners, LLC"
    ],
    "Architecture, Engineering & Design Services": [
     "Dynamic Technical Formulations",
     "CSA Group",
     "Green Brothers Earth Works",
     "Choice Refrigerants",
     "Trescal",
     "Kimley-Horn",
     "Proclaim Landscape Associates",
     "Vernier, Inc.",
     "LTIMindtree",
     "Schnabel Engineering",
     "Biosystems, Inc.",
     "Iba America",
     "US Tech",
     "BrightView",
     "Bruks Siwertell",
     "Structural Consulting Group",
     "Momentum PMV",
     "Arcxis",
     "SJH Engineering",
     "Infinity Structures Inc",
     "SAFEbuilt",
     "PMH Associates",
     "Conway & Owen",
     "DLP Construction Co Inc",
     "Apex Designs",
     "BCC engineering",
     "Civil Engineering Company",
     "Landtec Consulting & Surveying",
     "BE-CI",
     "Affiniti",
     "Atlas",
     "Spicer Group",
     "As-Tech Engineering Co",
     "Prodesa USA",
     "Barker Cunningham Barrington PC",
     "Custom Engineering Solutions, Inc",
     "McWhorter & Anderson",
     "Palmer Construction Consultant",
     "Dusty's Trees And Landscape Services",
     "Mold-b-gone",
     "Appalachian Surveying",
     "Fagan Engineering Service Llc",
     "Superior Home Design LLC",
     "FRC Systems International LLC",
     "Cumming Asbestos Testing & Removal Pros",
     "Baran Americas Inc",
     "McClure Surveying Inc",
     "Acr Engineering Inc",
     "Logicircuit, Inc",
     "Engineered Architectural Systems",
     "El Amar Engineering & Construction, Inc",
     "Lazer Pharmaceuticals Llc",
     "Mangan Inc",
     "Ingenium Enterprises",
     "Inteworx.net Inc",
     "Mold Gone 4 Good",
     "Torad Engineering",
     "Jericho Design Group",
     "Premier Engineering, LLC",
     "Summit Engineering Consultant",
     "Higginbotham Design & Engineering",
     "Falcon Design Consultants"
    ],
    "Accounting & Tax Services": [
     "Mudd Lee Llc",
     "Bean & Byte Counters",
     "Reddy CPA",
     "Liberty Tax",
     "SPW & Associates LLC",
     "CITITAX Associates",
     "Rushton",
     "R L Goodrich & Co.",
     "Myers & Barnes Llc",
     "Le Roy Cole & Stephens Llc",
     "Christopher B Smith-CPA-PC",
     "Sikich LLP",
     "Robert A Mcalister Pc",
     "H&R Block",
     "Rainey R Allan PC CPA",
     "Frost & Bare, LLP",
     "Buchanan Clark Schlader LLP",
     "H Richard Lee Jr LLC",
     "Daniel Ahart Tax Service",
     "Cumming Tax Pros",
     "Timothy J. Cagle, CPA",
     "Affordable Accounting & Tax SE",
     "Comprehensive Accounting Services",
     "Adaniel Ahart",
     "Natic Taylor & Co Llc",
     "Surgimed Services Inc",
     "Johnston & Associates Inc",
     "Jon W Newcomer",
     "Worth & Associates, CPAs",
     "Jackson Hewitt",
     "Accurate Tax Partners",
     "Paramount Business Advisors",
     "All Pax Bookkeeping",
     "Reliance Payroll",
     "Tax Shelter Inc",
     "Akins & Amos, Cpas",
     "Grenner & Associates LLC",
     "Keystone Accounting Inc",
     "Putman & Co PC",
     "Cdm Business & Tax Services",
     "Dawsonville Accounting & Tax",
     "Tax Shelter",
     "Manage My Taxes Inc",
     "Lee Mudd Cpa Llc",
     "Regulatory Back Office Inc",
     "Usa Payroll",
     "Payroll Shelter, Inc"
    ],
    "Legal Services": [
     "Underwood Scoggins",
     "Miles Hansford Law Firm",
     "Van Sant Law",
     "O'Kelley & Sorohan LLC",
     "Boling Rice LLC",
     "Tallant Howell Law Firm",
     "Spaulding Injury Law",
     "Susan Mc Carthy",
     "Ballew Law",
     "Bettis Musgrove",
     "Perrie & Associates, LLC",
     "B Phillips & Assoc PC",
     "The Siemon Law Firm, PC",
     "Thomas P. Knox",
     "Marcus A. Rosin Lawyer",
     "Stephen Lewis Attorney At Law",
     "BMW Law Group",
     "Realty Title",
     "Jonathan R Brockman PC",
     "Clements Bernard Walker",
     "Zeliff Watson",
     "Premier Arbitration Service",
     "Rolader & Rolader",
     "James Stuart Teague, P.C.",
     "Bettis Law Group",
     "Herrin & Alexander LLC",
     "Weissman",
     "McMichael & Gray, PC",
     "Bovis, Kyle & Burch, LLC",
     "Pirkle Law Firm",
     "Vaughan Law Firm",
     "Resolve to Solve, Inc",
     "Wilson Legal",
     "Lipscomb, Johnson, Sleister, Dailey & Smith, LLP",
     "Fabian & Assoc",
     "Craig Alan Long LLC",
     "The Manley Firm",
     "William E Porter PC",
     "Humberto Izquierdo Jr Law Ofc",
     "Neville Law",
     "Teiger Law Center, P.C.",
     "Law Offices Of John C. Dabney",
     "Hodges Law Firm, LLC",
     "The Manton Law Firm, LLC",
     "Betty A Nappier Law Office",
     "Forsyth County Business",
     "Carl Chapman Attorney At Law",
     "Bourne Law Firm",
     "Spillers Law Firm",
     "Debra E Paris PC",
     "Izquierdo Law Offices of Humberto Jr PC",
     "Hamilton Law Firm",
     "Weaver Law Firm",
     "By ADF Designs",
     "Venus Ventures, LLC",
     "Tera Reese Beisbier LLC",
     "The McCormick Firm, PC",
     "Hedden Law"
    ],
    "Advertising & Media Services": [
     "Benson Media",
     "Corporate Imaging Concepts",
     "TC Marketing",
     "Extreme Reach",
     "Mmi Creative",
     "United Sales Marketing Group",
     "World Logo",
     "Eyecon Marketing Group",
     "Manalo Marketing Inc",
     "Kelton Group",
     "Forsyth County News",
     "Asn Inc",
     "Directory Marketing Solutions",
     "Touchpoint Marketing Service LLC",
     "M Square Sales & Marketing",
     "Franchise Marketing Systems"
    ],
    "Direct Mail & Print Services": [
     "Associated Printing & Mailing Services"
    ],
    "Management & Business Consulting": [
     "iParametrics",
     "McCallum Group Inc",
     "21 Tango Consulting",
     "CLEAResult",
     "Prokoz Inc",
     "SCORE",
     "Matrix Tbsc, Inc",
     "Safelink Consulting, Inc",
     "Dj Consultants Inc",
     "R & D Strategic Solutions Llc",
     "Leadership Freedom Llc",
     "Essential Concepts Consulting",
     "Ishr Group",
     "Actuarial Resources Corp",
     "Venuequest",
     "Juncos Consulting",
     "Oldham Consulting",
     "Mastercompliance Llc",
     "Refocus Consulting LLC",
     "Rtr Consulting LLC",
     "Dimension Consulting LLC",
     "Autism Advisory Services"
    ],
    "IT & Technical Consulting Services": [
     "Isymmetry, Inc.",
     "Dataset",
     "Motrex",
     "Compunet Consulting Group Inc",
     "NexTec",
     "XL Softek",
     "Corpteq Solutions Inc",
     "Samurai Infotech",
     "Staar Tech Consulting Llc",
     "Remote It Consultants Llc",
     "Redshift Enterprise Consulting Solutions",
     "Aavtek Consulting Llc"
    ],
    "Staffing & HR Consulting Services": [
     "Resourcis",
     "Resourcing Edge",
     "Bridge Staffing"
    ],
    "Appraisal & Valuation Services": [
     "Metro Appraisals Inc",
     "Chattahoochee Valuation Group",
     "Chestatee Appraisals",
     "Market Valuation Service"
    ],
    "Land Surveying & Testing Services": [
     "Elevated Land Services",
     "Xeno Genesis",
     "Geolanta"
    ],
    "Environmental & Scientific Consulting Services": [
     "A & D Environmental Services (GA)",
     "Environ Associates Inc",
     "Rks Green Consulting Group Llc"
    ],
    "Financial & Insurance Services": [
     "StopLoss Specialists",
     "Informa Research Services",
     "Consolidated Banking SVC Inc",
     "Automated Profit Sharing"
    ]
   },
   "hero": "img/industries/pro.jpg",
   "heroAlt": "Coworkers at their desks in an open office under hanging lights",
   "heroPos": "center 78%"
  },
  {
   "id": "tech",
   "name": "Technology + IT",
   "color": "#1a7a3c",
   "tag": "Code it · connect it · secure it",
   "blurb": "Build software, networks, and digital infrastructure for the tech-forward companies growing across Forsyth County.",
   "growth": "+10.1%",
   "growthSource": "Computer & mathematical occupations, projected 2024–34 (BLS Employment Projections)",
   "careers": [
    "mechatronics",
    "automationtech",
    "businessanalyst",
    "sales",
    "projectmgr",
    "softwaredev",
    "networkadmin",
    "cyberanalyst",
    "itsupport",
    "dataanalyst",
    "cloudeng",
    "sysadmin",
    "uxdesigner",
    "dronepilot",
    "gamedev",
    "aieng",
    "graphicdesigner",
    "eleceng",
    "pentester",
    "datascientist",
    "datacentertech",
    "fintechdev",
    "opsresearch",
    "itmanager",
    "systemsanalyst",
    "qatester",
    "dba",
    "dbarchitect",
    "webdev"
   ],
   "programs": {
    "fcs": [
     {
      "name": "Computer Science & IT",
      "desc": null,
      "url": null,
      "highSchools": [
       "alliance",
       "denmark",
       "east",
       "central",
       "fva",
       "lambert",
       "north",
       "south",
       "west"
      ],
      "careers": [
       "softwaredev",
       "dataanalyst"
      ]
     },
     {
      "name": "Cybersecurity",
      "desc": null,
      "url": null,
      "highSchools": [
       "alliance"
      ],
      "careers": [
       "cyberanalyst"
      ]
     },
     {
      "name": "Digital Media & Communications",
      "desc": null,
      "url": null,
      "highSchools": [
       "alliance",
       "east",
       "central",
       "fva",
       "lambert",
       "north",
       "south",
       "west"
      ],
      "careers": [
       "uxdesigner"
      ]
     },
     {
      "name": "Engineering & Technology",
      "desc": null,
      "url": null,
      "highSchools": [
       "denmark",
       "east",
       "central",
       "lambert",
       "north",
       "south",
       "west"
      ],
      "careers": [
       "softwaredev",
       "networkadmin"
      ]
     },
     {
      "name": "Drone & Unmanned Aircraft Systems",
      "desc": "A high school CTAE pathway (Alliance Academy) covering drone flight, FAA regulations, and aerial data capture — a growing field across construction, agriculture, and public safety.",
      "url": null,
      "highSchools": [
       "alliance"
      ],
      "careers": [
       "dronepilot"
      ]
     },
     {
      "name": "Game Design",
      "desc": "Introduces students to game mechanics, design principles, and basic programming through hands-on game development projects.",
      "url": null,
      "highSchools": [
       "alliance",
       "fva"
      ],
      "careers": [
       "gamedev"
      ]
     },
     {
      "name": "Artificial Intelligence",
      "desc": "A high school CTAE pathway (Denmark High School) introducing machine learning concepts, data, and AI tools — a foundation for computer science and data-focused careers.",
      "url": null,
      "highSchools": [
       "denmark"
      ],
      "careers": [
       "aieng",
       "dataanalyst"
      ]
     },
     {
      "name": "Cloud Computing",
      "desc": "A high school CTAE pathway (Denmark High School) covering cloud infrastructure, virtualization, and the platforms (AWS, Azure, Google Cloud) businesses run on today.",
      "url": null,
      "highSchools": [
       "denmark"
      ],
      "careers": [
       "cloudeng"
      ]
     },
     {
      "name": "Graphic Design",
      "desc": "Builds visual design skills — branding, layout, and digital media — using industry-standard design software.",
      "url": null,
      "highSchools": [
       "alliance"
      ],
      "careers": [
       "graphicdesigner",
       "uxdesigner"
      ]
     }
    ],
    "lanier": [
     {
      "name": "Computer Information Systems",
      "desc": "Hands-on preparation for IT support, networking, and systems administration roles.",
      "url": "https://www.laniertech.edu/programs/cyber-computer-related/computer-information-systems/",
      "careers": [
       "itsupport",
       "networkadmin"
      ]
     },
     {
      "name": "Networking Technology",
      "desc": "Build and maintain the network infrastructure that keeps businesses connected and secure.",
      "url": "https://laniertech.smartcatalogiq.com/en/2026-2027/catalog/programs-of-study/computer-information-systems/degree-level-programs/networking-specialist-degree-program",
      "careers": [
       "networkadmin"
      ]
     },
     {
      "name": "Cybersecurity (A.A.S.)",
      "desc": "Hands-on training to protect systems, detect threats, and respond to cyberattacks.",
      "url": "https://careertraining.laniertech.edu/information-technology-cybersecurity-programs/",
      "careers": [
       "cyberanalyst"
      ]
     },
     {
      "name": "Web Development Certificate",
      "desc": null,
      "url": "https://careertraining.laniertech.edu/training-programs/web-design-professional/",
      "careers": [
       "softwaredev",
       "uxdesigner"
      ]
     }
    ],
    "ung": [
     {
      "name": "Computer Science (B.S.)",
      "desc": "A rigorous degree preparing graduates for software engineering, AI, and data science careers.",
      "url": "https://ung.edu/degrees/bachelors/computer-science.php",
      "careers": [
       "softwaredev"
      ]
     },
     {
      "name": "Information Technology (B.S.)",
      "desc": "Broad IT education covering systems, networking, databases, and project management.",
      "url": null,
      "careers": [
       "networkadmin",
       "itsupport"
      ]
     },
     {
      "name": "Cybersecurity Certificate",
      "desc": null,
      "url": null,
      "careers": [
       "cyberanalyst"
      ]
     },
     {
      "name": "Data Analytics Certificate",
      "desc": null,
      "url": null,
      "careers": [
       "dataanalyst"
      ]
     }
    ]
   },
   "employers": [
    {
     "name": "AT&T",
     "url": "https://www.att.com/",
     "also": [
      "pro"
     ]
    },
    {
     "name": "CarShield",
     "url": "https://www.carshield.com/",
     "also": []
    },
    {
     "name": "Comcast",
     "url": "https://corporate.comcast.com/",
     "also": [
      "pro"
     ]
    },
    {
     "name": "Cybersecurity Auditing Technologies, LLC",
     "url": "https://theorg.com/org/cybersecurity-auditing-technologies-llc",
     "also": []
    },
    {
     "name": "Eclipse Networks",
     "url": "https://www.eclipse-networks.com/",
     "also": []
    },
    {
     "name": "Forsyth County Public Library",
     "url": "https://www.forsythpl.org/",
     "also": []
    },
    {
     "name": "Georgia United Credit Union",
     "url": "https://www.gucu.org/",
     "also": []
    },
    {
     "name": "Interstate Telecommunication, Inc.",
     "url": "https://www.interstatenetworks.com/",
     "also": []
    },
    {
     "name": "Joonik, LLC.",
     "url": "https://www.joonik.com/",
     "also": []
    },
    {
     "name": "MDSi Inc",
     "url": "https://www.mdsiinc.com/",
     "also": [
      "health"
     ]
    },
    {
     "name": "Macrovey",
     "url": "https://www.macrovey.com/",
     "also": []
    },
    {
     "name": "Sturgeon Technology Services, LLC",
     "url": "https://www.celestica.com/our-expertise/services/celestica-services",
     "also": []
    },
    {
     "name": "Syclone IT",
     "url": "https://syclone.net/",
     "also": []
    },
    {
     "name": "Technali, LLC",
     "url": "https://www.technali.com/",
     "also": []
    },
    {
     "name": "Transcend Networks",
     "url": "https://www.transcendnetworks.com/",
     "also": []
    },
    {
     "name": "Tuesday AI Edge",
     "url": "https://tuesdayaia.com/",
     "also": []
    },
    {
     "name": "Undocked, Inc.",
     "url": "https://www.undocked.net/",
     "also": []
    },
    {
     "name": "Verin Technology Consulting",
     "url": "https://www.verinconsulting.com/",
     "also": []
    }
   ],
   "community": {
    "Electronics & Semiconductors": [
     "ASMPT SMT Solutions",
     "Celestica",
     "Flip Electronics",
     "IPTE USA",
     "Ingenico Group",
     "Innovative Circuits Inc",
     "KraftPowercon, Inc",
     "Micron",
     "Nidec Corporation",
     "Ocean Networks",
     "Power Integrations, Inc.",
     "S.E.A. America",
     "Siemens Energy AG"
    ],
    "Robotics & Automation": [
     "AGILOX North America",
     "Container Automation Systems",
     "Geek+",
     "IMO Automation, LLC",
     "Mujin Corp",
     "Rockwell Automation",
     "Siemens AG",
     "Softwear Government Solutions, Inc",
     "Todo Robotics Llc",
     "Universal Controls Inc"
    ],
    "Software & Services": [
     "AutomationDirect",
     "DataScan",
     "Isymmetry, Inc.",
     "Dataset",
     "Motrex",
     "Compunet Consulting Group Inc",
     "NexTec",
     "XL Softek",
     "Corpteq Solutions Inc",
     "Samurai Infotech",
     "Staar Tech Consulting Llc",
     "Remote It Consultants Llc",
     "Redshift Enterprise Consulting Solutions",
     "Aavtek Consulting Llc"
    ]
   },
   "hero": "img/industries/tech.jpg",
   "heroAlt": "A team writing code on laptops around a shared table",
   "heroPos": "center 50%"
  }
 ],
 "dreams": [
  {
   "id": "doctor",
   "label": "a doctor",
   "emoji": "🩺",
   "careers": [
    "physician",
    "anesthesiologist",
    "surgeon",
    "pa",
    "np",
    "crna",
    "perfusionist",
    "surgtech",
    "anesthesiatech",
    "sterileproc",
    "radtech",
    "sonographer",
    "resptherapist",
    "paramedic",
    "labtech",
    "pharmacist"
   ]
  },
  {
   "id": "nurse",
   "label": "a nurse",
   "emoji": "💉",
   "careers": [
    "rn",
    "lpn",
    "cna",
    "np",
    "crna",
    "medassist",
    "surgtech",
    "phlebotomist",
    "resptherapist",
    "paramedic",
    "healthinfo"
   ]
  },
  {
   "id": "sports",
   "label": "in sports",
   "emoji": "🏈",
   "careers": [
    "athletictrainer",
    "pt",
    "pta",
    "ot",
    "ota",
    "physician",
    "dataanalyst",
    "marketing"
   ]
  },
  {
   "id": "scientist",
   "label": "a scientist",
   "emoji": "🔬",
   "careers": [
    "biologist",
    "chemist",
    "researchasst",
    "labtech",
    "medlabtech",
    "qcanalyst",
    "pharmacist",
    "foodscientist",
    "chemeng",
    "vet"
   ]
  },
  {
   "id": "engineer",
   "label": "an engineer",
   "emoji": "🛠",
   "careers": [
    "mecheng",
    "eleceng",
    "indeng",
    "chemeng",
    "mfgeng",
    "mechatronics",
    "automationtech",
    "robotics",
    "electricaltech",
    "drafter",
    "cnc",
    "qualitytech",
    "evtech"
   ]
  },
  {
   "id": "computers",
   "label": "in computers",
   "emoji": "💻",
   "careers": [
    "softwaredev",
    "cyberanalyst",
    "pentester",
    "aieng",
    "dataanalyst",
    "datascientist",
    "cloudeng",
    "sysadmin",
    "networkadmin",
    "itsupport",
    "gamedev",
    "uxdesigner"
   ]
  },
  {
   "id": "business",
   "label": "in business",
   "emoji": "📈",
   "careers": [
    "accountant",
    "finanalyst",
    "financialadvisor",
    "actuary",
    "businessanalyst",
    "projectmgr",
    "opsmgr",
    "hrspecialist",
    "sales",
    "accountexec",
    "fintechdev",
    "supplychain"
   ]
  },
  {
   "id": "creative",
   "label": "creative",
   "emoji": "🎨",
   "careers": [
    "graphicdesigner",
    "uxdesigner",
    "marketing",
    "gamedev",
    "accountexec",
    "drafter",
    "dronepilot"
   ]
  },
  {
   "id": "hands",
   "label": "hands-on",
   "emoji": "🔧",
   "careers": [
    "welder",
    "cnc",
    "mechatronics",
    "electricaltech",
    "automationtech",
    "maintenancetech",
    "qualitytech",
    "dentalhyg",
    "radtech",
    "vettech",
    "surgtech"
   ]
  },
  {
   "id": "animals",
   "label": "with animals",
   "emoji": "🐾",
   "careers": [
    "vet",
    "vettech",
    "biologist",
    "researchasst",
    "labtech"
   ]
  }
 ],
 "schools": {
  "fcs": {
   "short": "FCS",
   "name": "Forsyth County Schools",
   "sub": "Career pathways (high school)",
   "stage": "Start here in high school",
   "color": "#c9982c",
   "about": "Forsyth County Schools offer career, technical, and agricultural education (CTAE) pathways that let students explore an industry, earn credentials, and build experience before they graduate.",
   "site": "https://www.forsyth.k12.ga.us/",
   "siteLabel": "forsyth.k12.ga.us",
   "programsUrl": "https://www.forsyth.k12.ga.us/ctae",
   "logo": "img/logos/fcs.png"
  },
  "lanier": {
   "short": "LT",
   "name": "Lanier Technical College",
   "sub": "Diplomas, certificates & associate degrees",
   "stage": "Hands-on technical training",
   "color": "#5d9731",
   "about": "Lanier Tech provides hands-on, career-focused diplomas and associate degrees, often with direct ties to local employers and short timelines to enter the workforce.",
   "site": "https://www.laniertech.edu/",
   "siteLabel": "laniertech.edu",
   "programsUrl": "https://www.laniertech.edu/programs/all-programs-of-study/",
   "logo": "img/logos/lanier.png"
  },
  "ung": {
   "short": "UNG",
   "name": "University of North Georgia",
   "sub": "Associate & bachelor's degrees",
   "stage": "4-year & advanced degrees",
   "color": "#1f3d7c",
   "about": "UNG offers associate and bachelor's degrees for students pursuing professional and advanced roles, including transfer pathways from technical and high-school programs.",
   "site": "https://ung.edu/",
   "siteLabel": "ung.edu",
   "programsUrl": "https://ung.edu/degrees/",
   "logo": "img/logos/ung.png",
   "logoFill": true
  }
 },
 "highSchools": {
  "alliance": {
   "name": "Alliance Academy for Innovation",
   "short": "AAI",
   "logo": "img/logos/hs-alliance.png",
   "url": "https://alliance.forsyth.k12.ga.us/",
   "guideUrl": "https://forsythk12org-my.sharepoint.com/personal/f38141_forsythk12_org",
   "pathwayPages": {
    "Clinical Lab": "https://alliance.forsyth.k12.ga.us/our-school/pathways/school-of-healthcare-and-public-safety",
    "Emergency Medical Technician": "https://alliance.forsyth.k12.ga.us/our-school/pathways/school-of-healthcare-and-public-safety",
    "Emergency Medical Responder": "https://alliance.forsyth.k12.ga.us/our-school/pathways/school-of-healthcare-and-public-safety",
    "Mechatronics": "https://alliance.forsyth.k12.ga.us/academics/ctae"
   }
  },
  "denmark": {
   "name": "Denmark High School",
   "short": "DHS",
   "logo": "img/logos/hs-denmark.png",
   "url": "https://dhs.forsyth.k12.ga.us/",
   "guideUrl": "https://resources.finalsite.net/images/forsythk12gaus/DenmarkHSCTAEPathwayGuide",
   "pathwayPages": {
    "Allied Health & Medicine": "https://dhs.forsyth.k12.ga.us/academics/ctaecareer-pathways/denmark-pathway-options",
    "Engineering & Technology": "https://dhs.forsyth.k12.ga.us/academics/ctaecareer-pathways/denmark-pathway-options"
   }
  },
  "east": {
   "name": "East Forsyth High School",
   "short": "EFHS",
   "logo": "img/logos/hs-east.png",
   "url": "https://efhs.forsyth.k12.ga.us/",
   "guideUrl": "https://resources.finalsite.net/images/forsythk12gaus/EFHSCTAEPathwayguidesheet",
   "pathwayPages": {
    "Allied Health & Medicine": "https://efhs.forsyth.k12.ga.us/academics/career-tech-pathways",
    "Engineering & Technology": "https://efhs.forsyth.k12.ga.us/academics/career-tech-pathways",
    "Construction & Carpentry": "https://efhs.forsyth.k12.ga.us/academics/career-tech-pathways",
    "Heavy Equipment Operations": "https://efhs.forsyth.k12.ga.us/academics/career-tech-pathways"
   }
  },
  "central": {
   "name": "Forsyth Central High School",
   "short": "FCHS",
   "logo": "img/logos/hs-central.png",
   "url": "https://fchs.forsyth.k12.ga.us/",
   "guideUrl": "https://resources.finalsite.net/images/forsythk12gaus/FCHSCTAEPathwayGuide",
   "pathwayPages": {
    "Biotechnology": "https://fchs.forsyth.k12.ga.us/academics/academies/stem-academy",
    "Engineering & Technology": "https://fchs.forsyth.k12.ga.us/academics/academic-departments/ctaecareer-pathways/engineering-technology",
    "Automotive Technology": "https://fchs.forsyth.k12.ga.us/academics/academic-departments/ctaecareer-pathways/automotive-technology"
   }
  },
  "fva": {
   "name": "Forsyth Virtual Academy",
   "short": "FVA",
   "logo": "img/logos/hs-fva.png",
   "url": "https://ace.forsyth.k12.ga.us/forsyth-virtual-academy",
   "guideUrl": "https://docs.google.com/document/d/1i4Zj6Nxy4n0LRuj-z7vqL9iNLrfbATQtC7UiB4vUVPk/edit?tab=t.0",
   "pathwayPages": {
    "Public Health": "https://ace.forsyth.k12.ga.us/forsyth-virtual-academy/our-program"
   }
  },
  "lambert": {
   "name": "Lambert High School",
   "short": "LHS",
   "logo": "img/logos/hs-lambert.png",
   "url": "https://lhs.forsyth.k12.ga.us/",
   "guideUrl": "https://resources.finalsite.net/images/v1786123797/forsythk12gaus/LambertHSCTAEPathway",
   "pathwayPages": {
    "Biotechnology": "https://lhs.forsyth.k12.ga.us/academics/ctaecareer-pathways/healthcare",
    "Phlebotomy": "https://lhs.forsyth.k12.ga.us/academics/ctaecareer-pathways/healthcare",
    "Sports Medicine": "https://lhs.forsyth.k12.ga.us/academics/ctaecareer-pathways/healthcare",
    "Engineering & Technology": "https://lhs.forsyth.k12.ga.us/academics/ctaecareer-pathways/engineering"
   }
  },
  "north": {
   "name": "North Forsyth High School",
   "short": "NFHS",
   "logo": "img/logos/hs-north.png",
   "url": "https://nfhs.forsyth.k12.ga.us/",
   "guideUrl": "https://resources.finalsite.net/images/v1786123743/forsythk12gaus/NFHSCTAEPathway",
   "pathwayPages": {
    "Sports Medicine": "https://nfhs.forsyth.k12.ga.us/academics/ctaecareer-pathways/sports-medicinepublic-health",
    "Public Health": "https://nfhs.forsyth.k12.ga.us/academics/ctaecareer-pathways/sports-medicinepublic-health",
    "Engineering & Technology": "https://nfhs.forsyth.k12.ga.us/academics/ctaecareer-pathways/engineering-technology"
   }
  },
  "south": {
   "name": "South Forsyth High School",
   "short": "SFHS",
   "logo": "img/logos/hs-south.png",
   "url": "https://sfhs.forsyth.k12.ga.us/",
   "guideUrl": "https://resources.finalsite.net/images/v1786123714/forsythk12gaus/SFHSCTAEPathwayGuideSheets",
   "pathwayPages": {
    "Biotechnology": "http://sfhs.forsyth.k12.ga.us/academics/career-tech/healthcarebiotechnology",
    "Mental Health Professional": "http://sfhs.forsyth.k12.ga.us/academics/career-tech/essentials-of-healthcare",
    "Engineering & Technology": "https://sfhs.forsyth.k12.ga.us/academics/career-tech/engineering-technology"
   }
  },
  "west": {
   "name": "West Forsyth High School",
   "short": "WFHS",
   "logo": "img/logos/hs-west.png",
   "url": "https://wfhs.forsyth.k12.ga.us/",
   "guideUrl": "https://resources.finalsite.net/forsythk12gaus/WFHSCTAEPathwayGuideSheets",
   "pathwayPages": {
    "Allied Health & Medicine": "https://wfhs.forsyth.k12.ga.us/academics/ctaecareer-pathways/healthcare",
    "Engineering & Technology": "https://wfhs.forsyth.k12.ga.us/academics/ctaecareer-pathways/engineering"
   }
  }
 },
 "eduLevels": {
  "cert": {
   "label": "Certificate",
   "long": "Short-term certificate or license",
   "time": "Under 1 year",
   "order": 1
  },
  "assoc": {
   "label": "Diploma / Associate",
   "long": "Technical diploma or associate degree",
   "time": "1–2 years",
   "order": 2
  },
  "bach": {
   "label": "Bachelor's",
   "long": "Bachelor's degree",
   "time": "4 years",
   "order": 3
  },
  "adv": {
   "label": "Graduate",
   "long": "Graduate or professional degree",
   "time": "6+ years",
   "order": 4
  }
 },
 "highDemand": {
  "name": "Georgia High-Demand Career List",
  "note": "Rows provided so far: Health Science, part of Human Services, Manufacturing, and Professional Services & Corporate HQ. Add more rows to mark more careers.",
  "occupations": [
   {
    "cluster": "Health Science",
    "title": "Cardiovascular Technologists and Technicians",
    "soc": "29-2031"
   },
   {
    "cluster": "Health Science",
    "title": "Clinical and Counseling Psychologists",
    "soc": "19-3033"
   },
   {
    "cluster": "Health Science",
    "title": "Clinical Laboratory Technologists and Technicians",
    "soc": "29-2018"
   },
   {
    "cluster": "Health Science",
    "title": "Dental Assistants",
    "soc": "31-9091"
   },
   {
    "cluster": "Health Science",
    "title": "Dental Hygienists",
    "soc": "29-1292"
   },
   {
    "cluster": "Health Science",
    "title": "Dental Laboratory Technicians",
    "soc": "51-9081"
   },
   {
    "cluster": "Health Science",
    "title": "Dentists, General",
    "soc": "29-1021"
   },
   {
    "cluster": "Health Science",
    "title": "Diagnostic Medical Sonographers",
    "soc": "29-2032"
   },
   {
    "cluster": "Health Science",
    "title": "Dietitians and Nutritionists",
    "soc": "29-1031"
   },
   {
    "cluster": "Health Science",
    "title": "Emergency Medicine Physicians",
    "soc": "29-1214"
   },
   {
    "cluster": "Health Science",
    "title": "Family Medicine Physicians",
    "soc": "29-1215"
   },
   {
    "cluster": "Health Science",
    "title": "General Internal Medicine Physicians",
    "soc": "29-1216"
   },
   {
    "cluster": "Health Science",
    "title": "Health Education Specialists",
    "soc": "21-1091"
   },
   {
    "cluster": "Health Science",
    "title": "Health Technologists and Technicians, All Other",
    "soc": "29-2099"
   },
   {
    "cluster": "Health Science",
    "title": "Healthcare Diagnosing or Treating Practitioners, All Other",
    "soc": "29-1299"
   },
   {
    "cluster": "Health Science",
    "title": "Healthcare Social Workers",
    "soc": "21-1022"
   },
   {
    "cluster": "Health Science",
    "title": "Licensed Practical and Licensed Vocational Nurses",
    "soc": "29-2061"
   },
   {
    "cluster": "Health Science",
    "title": "Massage Therapists",
    "soc": "31-9011"
   },
   {
    "cluster": "Health Science",
    "title": "Medical and Health Services Managers",
    "soc": "11-9111"
   },
   {
    "cluster": "Health Science",
    "title": "Medical Assistants",
    "soc": "31-9092"
   },
   {
    "cluster": "Health Science",
    "title": "Medical Equipment Preparers",
    "soc": "31-9093"
   },
   {
    "cluster": "Health Science",
    "title": "Medical Records Specialists",
    "soc": "29-2072"
   },
   {
    "cluster": "Health Science",
    "title": "Medical Secretaries and Administrative Assistants",
    "soc": "43-6013"
   },
   {
    "cluster": "Health Science",
    "title": "Mental Health and Substance Abuse Social Workers",
    "soc": "21-1023"
   },
   {
    "cluster": "Health Science",
    "title": "Nurse Practitioners",
    "soc": "29-1171"
   },
   {
    "cluster": "Health Science",
    "title": "Nursing Assistants",
    "soc": "31-1131"
   },
   {
    "cluster": "Health Science",
    "title": "Occupational Health and Safety Specialists",
    "soc": "19-5011"
   },
   {
    "cluster": "Health Science",
    "title": "Occupational Health and Safety Technicians",
    "soc": "19-5012"
   },
   {
    "cluster": "Health Science",
    "title": "Occupational Therapists",
    "soc": "29-1122"
   },
   {
    "cluster": "Health Science",
    "title": "Occupational Therapy Assistants",
    "soc": "31-2011"
   },
   {
    "cluster": "Health Science",
    "title": "Ophthalmic Laboratory Technicians",
    "soc": "51-9083"
   },
   {
    "cluster": "Health Science",
    "title": "Ophthalmic Medical Technicians",
    "soc": "29-2057"
   },
   {
    "cluster": "Health Science",
    "title": "Opticians, Dispensing",
    "soc": "29-2081"
   },
   {
    "cluster": "Health Science",
    "title": "Pharmacists",
    "soc": "29-1051"
   },
   {
    "cluster": "Health Science",
    "title": "Pharmacy Technicians",
    "soc": "29-2052"
   },
   {
    "cluster": "Health Science",
    "title": "Phlebotomists",
    "soc": "31-9097"
   },
   {
    "cluster": "Health Science",
    "title": "Physical Therapist Assistants",
    "soc": "31-2021"
   },
   {
    "cluster": "Health Science",
    "title": "Physical Therapists",
    "soc": "29-1123"
   },
   {
    "cluster": "Health Science",
    "title": "Physician Assistants",
    "soc": "29-1071"
   },
   {
    "cluster": "Health Science",
    "title": "Physicians, All Other",
    "soc": "29-1229"
   },
   {
    "cluster": "Health Science",
    "title": "Psychiatric Technicians",
    "soc": "29-2053"
   },
   {
    "cluster": "Health Science",
    "title": "Radiologic Technologists and Technicians",
    "soc": "29-2034"
   },
   {
    "cluster": "Health Science",
    "title": "Registered Nurses",
    "soc": "29-1141"
   },
   {
    "cluster": "Health Science",
    "title": "Respiratory Therapists",
    "soc": "29-1126"
   },
   {
    "cluster": "Health Science",
    "title": "Speech-Language Pathologists",
    "soc": "29-1127"
   },
   {
    "cluster": "Health Science",
    "title": "Substance Abuse, Behavioral Disorder, and Mental Health Counselors",
    "soc": "21-1018"
   },
   {
    "cluster": "Health Science",
    "title": "Surgical Technologists",
    "soc": "29-2055"
   },
   {
    "cluster": "Health Science",
    "title": "Therapists, All Other",
    "soc": "29-1129"
   },
   {
    "cluster": "Human Services",
    "title": "Athletes and Sports Competitors",
    "soc": "27-2021"
   },
   {
    "cluster": "Human Services",
    "title": "Clergy",
    "soc": "21-2011"
   },
   {
    "cluster": "Human Services",
    "title": "Coaches and Scouts",
    "soc": "27-2022"
   },
   {
    "cluster": "Human Services",
    "title": "Community and Social Service Specialists, All Other",
    "soc": "21-1099"
   },
   {
    "cluster": "Human Services",
    "title": "Community Health Workers",
    "soc": "21-1094"
   },
   {
    "cluster": "Human Services",
    "title": "Counselors, All Other",
    "soc": "21-1019"
   },
   {
    "cluster": "Human Services",
    "title": "Interior Designers",
    "soc": "27-1025"
   },
   {
    "cluster": "Human Services",
    "title": "Rehabilitation Counselors",
    "soc": "21-1015"
   },
   {
    "cluster": "Human Services",
    "title": "Skincare Specialists",
    "soc": "39-5094"
   },
   {
    "cluster": "Human Services",
    "title": "Social and Community Service Managers",
    "soc": "11-9151"
   },
   {
    "cluster": "Manufacturing",
    "title": "Electrical and Electronic Engineering Technologists and Technicians",
    "soc": "17-3023"
   },
   {
    "cluster": "Manufacturing",
    "title": "Electrical and Electronics Repairers, Commercial and Industrial Equipment",
    "soc": "49-2094"
   },
   {
    "cluster": "Manufacturing",
    "title": "Industrial Machinery Mechanics",
    "soc": "49-9041"
   },
   {
    "cluster": "Manufacturing",
    "title": "Chemical Equipment Operators and Tenders",
    "soc": "51-9011"
   },
   {
    "cluster": "Manufacturing",
    "title": "Cutting and Slicing Machine Setters, Operators, and Tenders",
    "soc": "51-9032"
   },
   {
    "cluster": "Manufacturing",
    "title": "Cutting, Punching, and Press Machine Setters, Operators, and Tenders, Metal and Plastic",
    "soc": "51-4031"
   },
   {
    "cluster": "Manufacturing",
    "title": "Engineering Technologists and Technicians, Except Drafters, All Other",
    "soc": "17-3029"
   },
   {
    "cluster": "Manufacturing",
    "title": "Extruding and Drawing Machine Setters, Operators, and Tenders, Metal and Plastic",
    "soc": "51-4021"
   },
   {
    "cluster": "Manufacturing",
    "title": "Inspectors, Testers, Sorters, Samplers, and Weighers",
    "soc": "51-9061"
   },
   {
    "cluster": "Manufacturing",
    "title": "Machinists",
    "soc": "51-4041"
   },
   {
    "cluster": "Manufacturing",
    "title": "Maintenance Workers, Machinery",
    "soc": "49-9043"
   },
   {
    "cluster": "Manufacturing",
    "title": "Miscellaneous Assemblers and Fabricators",
    "soc": "51-2098"
   },
   {
    "cluster": "Manufacturing",
    "title": "Mixing and Blending Machine Setters, Operators, and Tenders",
    "soc": "51-9023"
   },
   {
    "cluster": "Manufacturing",
    "title": "Molding, Coremaking, and Casting Machine Setters, Operators, and Tenders, Metal and Plastic",
    "soc": "51-4072"
   },
   {
    "cluster": "Manufacturing",
    "title": "Multiple Machine Tool Setters, Operators, and Tenders, Metal and Plastic",
    "soc": "51-4081"
   },
   {
    "cluster": "Manufacturing",
    "title": "Packaging and Filling Machine Operators and Tenders",
    "soc": "51-9111"
   },
   {
    "cluster": "Manufacturing",
    "title": "Paper Goods Machine Setters, Operators, and Tenders",
    "soc": "51-9196"
   },
   {
    "cluster": "Manufacturing",
    "title": "Production, Planning, and Expediting Clerks",
    "soc": "43-5061"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Chief Executives",
    "soc": "11-1011"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "General and Operations Managers",
    "soc": "11-1021"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Administrative Services Managers",
    "soc": "11-3012"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Business Operations Specialists, All Other",
    "soc": "13-1199"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Management Analysts",
    "soc": "13-1111"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Operations Research Analysts",
    "soc": "15-2031"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Project Management Specialists",
    "soc": "13-1082"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Accountants and Auditors",
    "soc": "13-2011"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Bookkeeping, Accounting, and Auditing Clerks",
    "soc": "43-3031"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Budget Analysts",
    "soc": "13-2031"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Credit Analysts",
    "soc": "13-2041"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Financial and Investment Analysts",
    "soc": "13-2051"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Financial Managers",
    "soc": "11-3031"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Financial Risk Specialists",
    "soc": "13-2054"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Insurance Underwriters",
    "soc": "13-2053"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Tax Preparers",
    "soc": "13-2082"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Human Resources Managers",
    "soc": "11-3121"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Human Resources Specialists",
    "soc": "13-1071"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Human Resources Assistants, Except Payroll and Timekeeping",
    "soc": "43-4161"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Compensation, Benefits, and Job Analysis Specialists",
    "soc": "13-1141"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Training and Development Managers",
    "soc": "11-3131"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Training and Development Specialists",
    "soc": "13-1151"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Marketing Managers",
    "soc": "11-2021"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Market Research Analysts and Marketing Specialists",
    "soc": "13-1161"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Public Relations Managers",
    "soc": "11-2032"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Public Relations Specialists",
    "soc": "27-3031"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Graphic Designers",
    "soc": "27-1024"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Sales Managers",
    "soc": "11-2022"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Meeting, Convention, and Event Planners",
    "soc": "13-1121"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Lawyers",
    "soc": "23-1011"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Paralegals and Legal Assistants",
    "soc": "23-2011"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Legal Secretaries and Administrative Assistants",
    "soc": "43-6012"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Compliance Officers",
    "soc": "13-1041"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Computer and Information Systems Managers",
    "soc": "11-3021"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Computer Systems Analysts",
    "soc": "15-1211"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Information Security Analysts",
    "soc": "15-1212"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Software Developers",
    "soc": "15-1252"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Software Quality Assurance Analysts and Testers",
    "soc": "15-1253"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Data Scientists",
    "soc": "15-2051"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Database Administrators",
    "soc": "15-1242"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Database Architects",
    "soc": "15-1243"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Web Developers",
    "soc": "15-1254"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Web and Digital Interface Designers",
    "soc": "15-1255"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Purchasing Managers",
    "soc": "11-3061"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Buyers and Purchasing Agents",
    "soc": "13-1028"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Procurement Clerks",
    "soc": "43-3061"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Logisticians",
    "soc": "13-1081"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Facilities Managers",
    "soc": "11-3013"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Architects, Except Landscape and Naval",
    "soc": "17-1011"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Architectural and Engineering Managers",
    "soc": "11-9041"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Architectural and Civil Drafters",
    "soc": "17-3011"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Civil Engineers",
    "soc": "17-2051"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Environmental Scientists and Specialists, Including Health",
    "soc": "19-2041"
   },
   {
    "cluster": "Professional Services & Corporate HQ",
    "title": "Surveyors",
    "soc": "17-1022"
   }
  ]
 },
 "tcsgPrograms": {
  "health": {
   "source": "TCSG Pathway Explorer: Healthcare Programs",
   "note": "Programs and links from the TCSG healthcare programs list. Distances are straight-line miles from the center of Forsyth County to each college's closest campus.",
   "colleges": [
    {
     "name": "Lanier Technical College",
     "city": "Gainesville",
     "site": "https://www.laniertech.edu/",
     "nearestCampus": "Cumming",
     "miles": 2,
     "programs": [
      {
       "name": "Associate of Science in Nursing Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Practical Nursing Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "AAS in Allied Health Professions Degree Program",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Nurse Aide Fast Track Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Health Care Assistant Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Medical Assisting Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Dental Assisting Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Associate of Science – Dental Hygienist Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Radiologic Technology Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Computed Tomography Specialist Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Physical Therapist Assistant Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "AAS in Allied Health Professions Degree Program – Paramedicine",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "EMS Professions Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Paramedicine Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Advanced Emergency Medical Technician Certificate (AEMT)",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Emergency Medical Technician Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Phlebotomy Technician Fast Track Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Health Information Coding Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Data Analytics Specialist Certificate",
       "url": "https://www.laniertech.edu/programs/"
      }
     ],
     "logo": "img/logos/lanier.png"
    },
    {
     "name": "Gwinnett Technical College",
     "city": "Lawrenceville",
     "site": "https://www.gwinnetttech.edu/",
     "nearestCampus": "Alpharetta",
     "miles": 14,
     "programs": [
      {
       "name": "Bioscience Technology AAS; Good Laboratory Practices Technician certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Cardiovascular Technology AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Dental Assisting diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Diagnostic Medical Sonography AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Echocardiography Technology AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Paramedicine AAS and diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Paramedicine Accelerated certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "EMS Professions diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Emergency Medical Responder certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Radiologic Technology AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Computed Tomography Clinical Specialist certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "MRI Specialist certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Respiratory Care AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Surgical Technology AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Central Processing Technician",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Endoscope Reprocessing Technician certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Practical Nurse certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Nurse Aide Fast Track certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Medical Assisting diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Healthcare Assistant certificate",
       "url": "https://gwinnetttech.edu/programs/"
      }
     ],
     "logo": "img/logos/gwinnett.png",
     "logoBg": "#0a2c74"
    },
    {
     "name": "Chattahoochee Technical College",
     "city": "Marietta",
     "site": "https://www.chattahoocheetech.edu/",
     "nearestCampus": "Canton",
     "miles": 21,
     "programs": [
      {
       "name": "Dental Assisting",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "EMT/AEMT",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Health Care Management",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Mammography",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Medical Assisting",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Certified Nurse Assistant (CNA)",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Nursing",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "LPN to RN Bridge – Nursing",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Occupational Therapy Assistant",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Paramedicine",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Phlebotomy Technician",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Physical Therapist Assistant",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Practical Nursing",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Radiography",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Social Work Assistant",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Surgical Technology",
       "url": "https://www.chattahoocheetech.edu/"
      }
     ],
     "logo": "img/logos/chattahoochee.png"
    },
    {
     "name": "Georgia Piedmont Technical College",
     "city": "Clarkston",
     "site": "https://www.gptc.edu/",
     "nearestCampus": "Clarkston",
     "miles": 30,
     "programs": [
      {
       "name": "Associate of Applied Science in Allied Health Professions",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Contact Lens Technician Technical Certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Health Information Management Coding Diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Health Information Management Technology Associate of Applied Science Degree",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Medical Assisting Diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Medical Laboratory Technology Associate of Applied Science Degree",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Nurse Aide Accelerated Technical Certificate",
       "url": null
      },
      {
       "name": "Nurse Aide Fast Track Technical Certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Optical Laboratory Technician Technical Certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Phlebotomy Technician Technical Certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Practical Nursing Certificate,",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Revenue Cycle Specialist Technical Certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Surgical Technology Associate of Applied Science Degree",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      }
     ],
     "logo": "img/logos/georgia-piedmont.png"
    },
    {
     "name": "Athens Technical College",
     "city": "Athens",
     "site": "https://www.athenstech.edu/",
     "nearestCampus": "Monroe",
     "miles": 38,
     "programs": [
      {
       "name": "Addictions Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Advanced Emergency Medical Technician TCC (AEMT)",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Allied Health Professions Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Computed Tomography Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Coronal Polishing TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Dental Assisting Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Dental Hygiene Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "EMS Professions Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Emergency Medical Technician TCC (EMT)",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/cataloghttps://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Health Information Coding Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Health Information Management Technology Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Healthcare Assistant TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Magnetic Resonance Imaging Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Medical Assisting Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Nursing Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Nursing Bridge Program Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Paramedicine Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Paramedicine Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Phlebotomy Technology Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Physical Therapist Assistant Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Practical Nursing Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Practical Nursing Evening Program",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Practical Nursing TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Pre-Nursing TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Pre-hospital EMS Operations TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Radiologic Technology Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Radiology/EFDA Certificate Dental Assisting TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Surgical Technology Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      }
     ],
     "logo": "img/logos/athens.png"
    },
    {
     "name": "Atlanta Technical College",
     "city": "Atlanta",
     "site": "https://atlantatech.edu/",
     "nearestCampus": "Atlanta",
     "miles": 39,
     "programs": [
      {
       "name": "Central Sterile Supply Processing Technician Advanced TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/central-sterile-supply-processing/central-sterile-supply-processing-technician-advanced-tcc"
      },
      {
       "name": "Advanced Dental Assisting TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/dental-assisting/advanced-dental-assisting"
      },
      {
       "name": "Basic Dental Assisting TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/dental-assisting/basic-dental-assisting-tcc"
      },
      {
       "name": "Dental Assisting Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/dental-assisting/dental-assisting-diploma"
      },
      {
       "name": "Dental Hygiene AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/dental-hygiene/dental-hygiene-aas"
      },
      {
       "name": "Health Information Coding Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/health-information-management-technology/health-information-management-coding-diploma"
      },
      {
       "name": "Health Information Management Technology AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/health-information-management-technology/health-information-management-technology-aas"
      },
      {
       "name": "Health Information Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/health-information-management-technology/health-information-specialist"
      },
      {
       "name": "Health Information Systems TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/health-information-management-technology/health-information-systems-tcc"
      },
      {
       "name": "Patient Account Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/health-information-management-technology/copy-of-patient-account-specialist-tcc"
      },
      {
       "name": "Medical Assisting Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/medical-assisting/medical-assisting-diploma"
      },
      {
       "name": "Associate of Science Degree in Nursing",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/nursing-and-related-programs/associate-of-science-degree-in-nursing"
      },
      {
       "name": "Hemodialysis Patient Care Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/nursing-and-related-programs/hemodialysis-patient-care-specialist-tcc"
      },
      {
       "name": "LPN to RN Bridge",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/nursing-and-related-programs/lpn-to-rn-bridge"
      },
      {
       "name": "Nurse Aide TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/nursing-and-related-programs/nurse-aide-tcc"
      },
      {
       "name": "Paramedicine",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/paramedicine"
      },
      {
       "name": "Pharmacy Assistant Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/pharmacy-technology/pharmacy-assistant-diploma"
      },
      {
       "name": "Pharmacy Assistant TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/pharmacy-technology/basic-pharmacy-technology-tcc"
      },
      {
       "name": "Pharmacy Technology AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/pharmacy-technology/pharmacy-technology-aas"
      },
      {
       "name": "Phlebotomy Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/medical-laboratory-technology/phlebotomy-technician-tcc"
      },
      {
       "name": "Physical Therapist Assistant AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/physical-therapist-assistant/physical-therapist-assistant-aas"
      },
      {
       "name": "Radiologic Technology",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/radiologic-technology/radiologic-technology-aas"
      }
     ],
     "logo": "img/logos/atlanta.png"
    },
    {
     "name": "North Georgia Technical College",
     "city": "Clarkesville",
     "site": "https://www.northgatech.edu/",
     "nearestCampus": "Clarkesville",
     "miles": 43,
     "programs": [
      {
       "name": "Associate of Science in Nursing (ASN) Degree",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Practical Nursing Certificate",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Medical Assisting AAS Degree",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Pharmacy Technology Diploma",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Health Care Science Certificate",
       "url": "https://northgatech.edu/academic-programs/"
      }
     ],
     "logo": "img/logos/north-georgia.png"
    },
    {
     "name": "West Georgia Technical College",
     "city": "Waco",
     "site": "https://www.westgatech.edu/",
     "nearestCampus": "Douglasville",
     "miles": 49,
     "programs": [
      {
       "name": "Registered Nursing ADN Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Nursing LPN to ADN Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Business Healthcare Technology AAS Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Business Healthcare Technology Diploma",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Healthcare Billing and Coding Specialist Certificate",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Coronal Polishing",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Dental Assisting - Advanced",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Dental Hygiene AAS Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Diagnostic Medical Sonography Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "HIMT Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Healthcare Information Technology Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Healthcare Management AAS Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Healthcare Assistant",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Healthcare Professional",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Medical Assisting Diploma",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Medical Coding/Insurance Data Technical Certificate of Credit MC71",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Medical Laboratory Technology AAS Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Phlebotomy Technology Specialist Certificate",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Nurse Aid Accelerated Certificate",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Geriatric Care Asst. Certificate",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Pharmacy Technology AAS Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Associate of Applied Science in Allied Health Professional Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Radiologic Technology AAS Degree (RT23)",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Surgical Technology AAS Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Paramedicine Degree",
       "url": "https://www.westgatech.edu/"
      }
     ],
     "logo": "img/logos/west-georgia.png"
    },
    {
     "name": "Georgia Northwestern Technical College",
     "city": "Rome",
     "site": "https://www.gntc.edu/",
     "nearestCampus": "Calhoun",
     "miles": 51,
     "programs": [
      {
       "name": "CNA (Nurse Aid Accelerated (NAA1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Patient Care Assistant (PC21) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Dental Assisting (DA12) Diploma",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Diagnostic Medical Sonography (DMS3) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Adult Echocardiography (EC33) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Paramedicine (PT13) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "EMS Professions (EP12) Diploma",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Paramedicine (PT12) Diploma",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Advanced Emergency Medical Technician (AEMT) (EMH1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Emergency Medical Responder (EMR) (EB71) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Paramedicine Accelerated (PAF1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Health Information Management Technology (HI13) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Health Information Coding (HI12) Diploma",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Health Information Technician (HI61) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Healthcare Management (HC23) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Healthcare Assistant (HA21) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Healthcare Science (HS21) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Allied Health Professions (AFA3) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Medical Assisting (MA22) Diploma",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Clinical Office Assistant (CA91) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Nursing (NU33) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Phlebotomy Technician (PT21) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Practical Nursing (PN21) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Radiologic Technology (RT23) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Mammography (MA11) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Respiratory Care (RCT3) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Central Sterile Supply Processing Tech (Basic) (CJ91) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Surgical Technology (ST13) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Vascular (VA13) Degree",
       "url": "https://www.gntc.edu/programs/"
      }
     ],
     "logo": "img/logos/georgia-northwestern.png"
    },
    {
     "name": "Southern Crescent Technical College",
     "city": "Griffin",
     "site": "https://www.sctech.edu/",
     "nearestCampus": "McDonough",
     "miles": 54,
     "programs": [
      {
       "name": "Nursing (ASN)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Practical Nursing (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Nurse Aide (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Radiologic Technology (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Radiologic Technologist Assistant (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Computed Tomography Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Magnetic Resonance Imaging Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Cardiovascular Technology (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Electrocardiography Technology (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Respiratory Care (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Paramedicine (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "EMS Professions (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Emergency Medical Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Advanced Emergency Medical Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Emergency Medical Responder (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Surgical Technology (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Central Sterile Supply Processing Tech, Advanced (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Allied Health Professions (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Medical Assisting (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Phlebotomy Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Health Care Assistant (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Advanced Dental Assisting (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Health Care Management (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Medical Office Support Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Medical Information Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      }
     ],
     "logo": "img/logos/southern-crescent.png"
    },
    {
     "name": "Central Georgia Technical College",
     "city": "Warner Robins / Macon",
     "site": "https://www.centralgatech.edu/",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "programs": [
      {
       "name": "Dental Assisting",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Dental Hygiene",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Medical Assisting",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Nursing",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Paramedicine",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Physical Therapist Assistant",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Surgical Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Health Sciences Technical Certificates of Credit",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Biotechnology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Cardiovascular Technology, Associate of Applied Science Degree",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Dental Assisting Diploma",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Hemodialysis Patient Care Specialist TCC",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Medical Assisting Diploma",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Medical Laboratory Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Orthopedic Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Pharmacy Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Polysomnography",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Radiologic Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Surgical Technology Associate Degree",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Health Care Assistant TCCs",
       "url": "https://www.centralgatech.edu/academics"
      }
     ],
     "logo": "img/logos/central-georgia.jpg"
    },
    {
     "name": "Augusta Technical College",
     "city": "Augusta",
     "site": "https://www.augustatech.edu/",
     "nearestCampus": "Thomson",
     "miles": 107,
     "programs": [
      {
       "name": "Associate Degree Nursing",
       "url": null
      },
      {
       "name": "Allied Health Professions, Associate of Applied Science",
       "url": null
      },
      {
       "name": "Practical Nursing, Technical Certificate of Credit",
       "url": null
      },
      {
       "name": "Nurse Aide, Technical Certificate of Credit",
       "url": null
      },
      {
       "name": "Nurse Aide Accelerated, Technical Certificate of Credit",
       "url": null
      },
      {
       "name": "Cardiovascular Technology, Associate of Applied Science Degree",
       "url": null
      },
      {
       "name": "Dental Assisting, Diploma",
       "url": null
      },
      {
       "name": "Diagnostic Medical Sonography, Associate of Applied Science Degree",
       "url": null
      },
      {
       "name": "Echocardiography, Associate of Applied Science Degree",
       "url": null
      },
      {
       "name": "Health Care Assistant, Technical Certificate of Credit",
       "url": null
      },
      {
       "name": "Health Information Management Technology, Associate of Applied Science Degree",
       "url": null
      },
      {
       "name": "LPN to RN Transition to Professional Nursing, Associate Degree Nursing",
       "url": null
      },
      {
       "name": "Medical Assisting, Diploma",
       "url": null
      },
      {
       "name": "Medical Coding, Technical Certificate of Credit",
       "url": null
      },
      {
       "name": "Medical Office Support Specialist, Technical Certificate of Credit",
       "url": null
      },
      {
       "name": "Physicians Practice Management, Technical Certificate of Credit",
       "url": null
      },
      {
       "name": "Occupational Therapy Assistant, Associate of Applied Science Degree",
       "url": null
      },
      {
       "name": "Pharmacy Technology, Diploma",
       "url": null
      },
      {
       "name": "Pharmacy Technology, Technical Certificate of Credit",
       "url": null
      },
      {
       "name": "Radiologic Technology, Associate of Applied Science Degree",
       "url": null
      },
      {
       "name": "Computed Tomography Specialist, Technical Certificate of Credit",
       "url": null
      },
      {
       "name": "Magnetic Resonance Imaging Specialist, Technical Certificate of Credit",
       "url": null
      },
      {
       "name": "Respiratory Care, Associate of Applied Science Degree",
       "url": null
      },
      {
       "name": "Surgical Technology, Associate of Applied Science Degree",
       "url": null
      },
      {
       "name": "Central Sterile Supply Processing Technician Advanced, Technical Certificate of Credit",
       "url": null
      },
      {
       "name": "Vascular Technology, Associate of Applied Science Degree",
       "url": null
      }
     ],
     "logo": "img/logos/augusta.jpg",
     "logoFill": true
    },
    {
     "name": "Oconee Fall Line Technical College",
     "city": "Sandersville / Dublin",
     "site": "https://www.oftc.edu/",
     "nearestCampus": "Sandersville",
     "miles": 114,
     "programs": [
      {
       "name": "Nursing Degree",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Associate of Applied Science Degree in Allied Health Professions",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Associate of Science Degree",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Basic Pharmacy Technology Technical Certificate",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Interdisciplinary Studies – Allied Health Associate of Applied Science Degree",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Nurse Aide Technical Certificate",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Pharmacy Associate of Applied Science Degree",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Pharmacy Diploma",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Practical Nursing Technical Certificate",
       "url": "https://oftc.edu/departments/"
      }
     ],
     "logo": "img/logos/oconee-fall-line.png"
    },
    {
     "name": "Columbus Technical College",
     "city": "Columbus",
     "site": "https://www.columbustech.edu/",
     "nearestCampus": "Columbus",
     "miles": 129,
     "programs": [
      {
       "name": "Advanced Dental Assisting Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Allied Health Professions, Associate of Applied Science",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Dental Assisting Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Central Service Assistant",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Practical Nursing Certificate,",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Surgical Technology, Associate of Applied Science Degree",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Therapeutic Massage Therapy",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Dental Assisting, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Coronal Polishing Certification",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Radiology/EFDA Certification Dental Assisting Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Dental Hygiene, Associate of Applied Science",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Diagnostic Medical Sonography, Associate of Applied Science",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Health Care Assistant Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Healthcare Professional Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Healthcare Science Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Health Science, Associate of Science",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Medical Assisting, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Medical Coding Specialist Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Healthcare Informatics Specialist",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Medical Front Office Assistant Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Acute Care Nurse Aide",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Nurse Aide Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Geriatric Care Assistant",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Nurse Aide Accelerated Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Nurse Aide Fast Track",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Nursing LPN Bridge Option, Associate Degree in Nursing",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Associate Degree in Nursing (RN)",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "PCT Career Launch Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Paramedicine, Associate of Applied Science",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "EMS Profession",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Paramedicine, Diploma,",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Emergency Medical Responder",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Advanced Emergency Medical Technician Certificate (AEMT)",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Emergency Medical Technician Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Paramedicine Accelerated Certificate,",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Pharmacy Technology, Associate of Applied Science,",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Pharmacy Technology, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Pharmacy Technology Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Accelerated Phlebotomy Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Phlebotomy Technician Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Radiologic Technology, Associate of Applied Sciences",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Computed Tomography Specialist Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Mammography Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Residential Care Attendant",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Respiratory Care, Associate of Applied Science Degree,",
       "url": "https://www.columbustech.edu/programsofstudy/"
      }
     ],
     "logo": "img/logos/columbus.png"
    },
    {
     "name": "South Georgia Technical College",
     "city": "Americus",
     "site": "https://www.southgatech.edu/",
     "nearestCampus": "Americus",
     "miles": 149,
     "programs": [
      {
       "name": "Practical Nursing",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Nurse Aide",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Patient Care Assistant (PC21) Certificate",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Health Care Assistant",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Medical Assisting",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Phlebotomy Technician",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Emergency Medical Technician",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Advanced Emergency Medical Technician",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      }
     ],
     "logo": "img/logos/south-georgia.png"
    },
    {
     "name": "Southeastern Technical College",
     "city": "Vidalia",
     "site": "https://www.southeasterntech.edu/",
     "nearestCampus": "Swainsboro",
     "miles": 153,
     "programs": [
      {
       "name": "ASN Traditional Option Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "ASN Bridge Pathway Option Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Practical Nursing Certificate",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Nurse Aide Accelerated",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Allied Health Professions Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Medical Laboratory Technology Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Radiologic Technology AAS Degree (RT23)",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Mammography",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Dental Hygiene Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Medical Assisting Diploma",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Advanced Medical Assisting",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Fundamentals of Medical Assisting",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Accelerated Phlebotomy Technician",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Healthcare Assistant",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Healthcare Professional",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Paramedicine AAS",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Paramedicine Diploma",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Paramedicine Accelerated",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "EMS Professions Diploma",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Emergency Medical Technician",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Advanced EMT",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      }
     ],
     "logo": "img/logos/southeastern.png"
    },
    {
     "name": "Wiregrass Georgia Technical College",
     "city": "Valdosta",
     "site": "https://www.wiregrass.edu/",
     "nearestCampus": "Fitzgerald",
     "miles": 181,
     "programs": [
      {
       "name": "Dental Hygiene, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Dental Assisting, Diploma Diploma",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Medical Assisting, Diploma Diploma",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Medical Laboratory Technology, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Geriatric Care Assistant, TCC",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Nursing, ASN Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Transitions in Nursing, ASN Bridge Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Paramedicine, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "EMS Professions, Diploma Diploma",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Paramedicine, Diploma Diploma",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Pharmacy Technology, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Practical Nursing, Certificate",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Radiologic Technology, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Surgical Technology, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      }
     ],
     "logo": "img/logos/wiregrass.png"
    },
    {
     "name": "Albany Technical College",
     "city": "Albany",
     "site": "https://www.albanytech.edu/",
     "nearestCampus": "Albany",
     "miles": 183,
     "programs": [
      {
       "name": "Dental Assisting",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/healthcare/dental-assisting"
      },
      {
       "name": "EMT/Paramedicine",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/healthcare/paramedicine-emt"
      },
      {
       "name": "Geriatric Care Assistant",
       "url": "https://www.albanytech.edu/college-catalog/2025-2026-college-catalog/programs/geriatric-care-assistant"
      },
      {
       "name": "Health Information Management",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/healthcare/health-information-techno"
      },
      {
       "name": "Healthcare Assistant",
       "url": "https://www.albanytech.edu/college-catalog/current/programs/health-care-assistant"
      },
      {
       "name": "Medical Assisting",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/healthcare/support-services-healthcare"
      },
      {
       "name": "Nurse Aide Accelerated",
       "url": "https://www.albanytech.edu/college-catalog/current/programs/nurse-aide"
      },
      {
       "name": "Nursing - Associate Degree",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/healthcare/nursing"
      },
      {
       "name": "Pharmacy Technology",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/healthcare/pharmacy-technology"
      },
      {
       "name": "Phlebotomy",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/healthcare/phlebotomy"
      },
      {
       "name": "Practical Nursing",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/healthcare/nursing"
      },
      {
       "name": "Pre-Nursing Certificate",
       "url": "https://www.albanytech.edu/college-catalog/2025-2026-college-catalog/programs/pre-nursing"
      },
      {
       "name": "Radiologic Technology",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/healthcare/advanced-medical-imaging"
      },
      {
       "name": "Surgical Technology",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/healthcare/surgical-technology"
      }
     ],
     "logo": "img/logos/albany.png"
    },
    {
     "name": "Ogeechee Technical College",
     "city": "Statesboro",
     "site": "https://www.ogeecheetech.edu/",
     "nearestCampus": "Statesboro",
     "miles": 183,
     "programs": [
      {
       "name": "Nursing Associate of Science (NU93)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Nurse Aide Certificate (CN21)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Health Care Assistant Certificate (Nursing Track) (HA21)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Nurse Aide Accelerated Certificate (NAA1)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Geriatric Care Assistant Certificate (GC51)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Allied Health Professions AAS (AFA3)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Practical Nursing Certificate (PN21)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Medical Assisting Diploma (MA22)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Medical Office Support Specialist Certificate (MF31)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Dental Assisting Diploma (DA12)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Radiologic Technology AAS Degree (RT23)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Diagnostic Medical Sonography AAS Degree (DMS3)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Echocardiography AAS Degree (EC23)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Paramedicine Diploma (PT12)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "EMS Professions Diploma (EP12)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Emergency Medical Responder Certificate (EB71)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Emergency Medical Technician Certificate (ED91)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Advanced Emergency Medical Technician Certificate (EMH1)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Phlebotomy Technician Certificate (PT21)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Health Information Management Technology AAS Degree (HI13)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Veterinary Technology AAS Degree (VT23)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Veterinary Technician Assistant Certificate (VA11)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Veterinary Technology Sonographer Certificate (VT11)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Funeral Service Education AAS Degree (FS23)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      }
     ],
     "logo": "img/logos/ogeechee.png"
    },
    {
     "name": "Coastal Pines Technical College",
     "city": "Waycross",
     "site": "https://www.coastalpines.edu/",
     "nearestCampus": "Hazlehurst",
     "miles": 185,
     "programs": [
      {
       "name": "Business Healthcare Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Medical Assisting",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Neuromuscular Massage Therapy",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Nursing (ASN)",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Paramedicine",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Phlebotomy",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Practical Nursing and Related",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Radiologic Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Respiratory Care",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Surgical Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      }
     ],
     "logo": "img/logos/coastal-pines.png",
     "logoBg": "#1f3e7c"
    },
    {
     "name": "Southern Regional Technical College",
     "city": "Thomasville",
     "site": "https://www.southernregional.edu/",
     "nearestCampus": "Tifton",
     "miles": 195,
     "programs": [
      {
       "name": "Associate of Science in Nursing",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Allied Health Professions",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Practical Nursing, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Nurse Aide, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Nurse Aide Accelerated, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Paramedicine, AAS",
       "url": null
      },
      {
       "name": "EMS Professions, Diploma",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Emergency Medical Technician: EMT, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Advanced Emergency Medical Technician, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Emergency Medical Responder, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Radiologic Technology, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Echocardiography, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Medical Laboratory Technology, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Respiratory Care, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Surgical Technology, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Clinic Assistant (Phlebotomy), TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Accelerated Phlebotomy Technician, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Central Sterile Supply Processing Tech, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Allied Health Professions, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Medical Assisting, Diploma",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Advanced Medical Assisting, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Fundamentals of Medical Assisting, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Health Information Management Technology, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Health Information Coding, Diploma",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Business Healthcare Technology, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Business Healthcare Technology, Diploma",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Medical Billing Clerk, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Medical Front Office Assistant, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Interdisciplinary Studies, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      }
     ],
     "logo": "img/logos/southern-regional.png"
    },
    {
     "name": "Savannah Technical College",
     "city": "Savannah",
     "site": "https://www.savannahtech.edu/",
     "nearestCampus": "Rincon",
     "miles": 214,
     "programs": [
      {
       "name": "Associate of Applied Science in Allied Health Professional AFA3",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Associate of Science Nursing NU83",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Practical Nursing Certificate PN21",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Dental Assisting Diploma DA12",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Dental Hygiene Associate of Science Degree DH23",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Surgical Technology Associate of Applied Science Degree ST13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Medical Assisting Diploma MA22",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Paramedicine Associate of Applied Science Degree PT13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Paramedicine Diploma PT12",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Phlebotomy Technician Technical Certificate of Credit PT21",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Geriatric Care Assistant Technical Certificate of Credit GC11",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Nurse Aid Fast Track Technical Certificate NAF5",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Health Care Science Technical Certificate of Credit HS21",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Medical Coding/Insurance Data Technical Certificate of Credit MC71",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      }
     ],
     "logo": "img/logos/savannah.png"
    }
   ]
  },
  "mfg": {
   "source": "TCSG advanced manufacturing programs list",
   "note": "Program names link to each college's page; where a program had no working college link, it goes to the college's website. Distances are straight-line miles from the center of Forsyth County to each college's closest campus.",
   "colleges": [
    {
     "name": "Lanier Technical College",
     "city": "Gainesville",
     "site": "https://www.laniertech.edu/",
     "nearestCampus": "Cumming",
     "miles": 2,
     "logo": "img/logos/lanier.png",
     "programs": [
      {
       "name": "Automotive Technology Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Mechatronics Technology Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "CNC Technology Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "CNC and Machine Tool Technology Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Precision Machining & Manufacturing Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Welding and Joining Technology Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Gas Metal Arc Welder Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Architectural and Engineering Drawing Technology Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Architectural Systems Drafter Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Electrical Systems Technology Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Commercial Wiring Technician Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Engineering Technology Degree",
       "url": "https://www.laniertech.edu/programs/"
      }
     ]
    },
    {
     "name": "Gwinnett Technical College",
     "city": "Lawrenceville",
     "site": "https://www.gwinnetttech.edu/",
     "nearestCampus": "Alpharetta",
     "miles": 14,
     "logo": "img/logos/gwinnett.png",
     "logoBg": "#0a2c74",
     "programs": [
      {
       "name": "Mechatronics Technology AAS degree, diploma, and certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Rapid Transit Technology diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Engineering Technology AAS degree",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Engineering Technology Basics certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Welding and Joining Technology diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Drafting Technology AAS degree and diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Advanced CAD Technician",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Electrical Systems Technology AAS degree",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Electric Vehicle Charging Station Technician certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Basic Electrician Assistant certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Driverless and Driver Assist Systems certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Hybrid/Electric Vehicle Service Technician certificate",
       "url": "https://gwinnetttech.edu/programs/"
      }
     ]
    },
    {
     "name": "Chattahoochee Technical College",
     "city": "Marietta",
     "site": "https://www.chattahoocheetech.edu/",
     "nearestCampus": "Canton",
     "miles": 21,
     "logo": "img/logos/chattahoochee.png",
     "programs": [
      {
       "name": "Air Conditioning Technology",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Automotive Technology",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Aviation Programs",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Carpentry Technology",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Commercial Truck Driving",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Diesel Technology",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Drafting Technology",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Industrial Maintenance and Electrical Technology",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Precision Machining and Manufacturing",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Welding and Joining Technology",
       "url": "https://www.chattahoocheetech.edu/"
      }
     ]
    },
    {
     "name": "Georgia Piedmont Technical College",
     "city": "Clarkston",
     "site": "https://www.gptc.edu/",
     "nearestCampus": "Clarkston",
     "miles": 30,
     "logo": "img/logos/georgia-piedmont.png",
     "programs": [
      {
       "name": "Mechatronics Technology AAS degree",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Mechatronics Technology diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Mechatronics Technician technical certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Precision Machining and Manufacturing AAS degree",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Precision Machining and Manufacturing diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Precision Manufacturing and Maintenance AAS degree",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Precision Manufacturing and Maintenance for GACATT diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Industrial Systems Technology AAS degree",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Industrial Systems Technology diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Industrial Mechanical Systems diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Electrical Control Systems diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Electronics Technology AAS degree and diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Electronics Fundamentals diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Electrical and Computer Engineering Technology AAS degree",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Computer Engineering Technology technical certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Basic Electronic Assembler technical certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Welding and Joining Technology diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "3D Printing and Rapid Prototyping technical certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "CAD Operator Mechanical technical certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Drafting Technology AAS degree and diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      }
     ]
    },
    {
     "name": "Athens Technical College",
     "city": "Athens",
     "site": "https://www.athenstech.edu/",
     "nearestCampus": "Monroe",
     "miles": 38,
     "logo": "img/logos/athens.png",
     "programs": [
      {
       "name": "Advanced CAD Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Air Conditioning Electrical Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Air Conditioning System Maintenance Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Air Conditioning Technology Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Applied Technical Management Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "AutoCAD User TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Chassis Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Climate Control Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Collision Mechanical Electrical Helper TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Collision Repair Assistant I TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Collision Repair Assistant II TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Collision Repair Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Collision Repair Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Collision Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Electrical/Electronic Systems Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Engine Performance Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Engine Repair Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Fundamentals Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Refinishing Assistant I TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Refinishing Assistant II TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Refinishing Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Technology Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Technology Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Automotive Transmission/Transaxle Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Basic Electrician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Basic Grinding Operations TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Basic Machining Operator TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Basic Machinist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "CAD Operator Mechanical TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "CAD Operator TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "CNC Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Commercial Electrical Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Commercial Truck Driving TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Diesel Electrical/Electronic Systems Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Diesel Engine Service Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Diesel Equipment Technology Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Diesel Truck Maintenance Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Drafter's Assistant TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Drafting Aide TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Drafting Technology Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Drafting Technology Diploma",
       "url": null
      },
      {
       "name": "Electrical Construction Systems Technology Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Electrical Construction Systems Technology Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Engineering Technology Basics TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Engineering Technology and Applied Science",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Gas Metal Arc Welding TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Gas Tungsten Arc Welding TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Heavy Diesel Service Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Industrial Controls Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Industrial Electrician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Industrial Fluid Power Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Industrial Motor Control Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Industrial Systems Technology Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Industrial Systems Technology Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Lathe Operator TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Manufacturing Operations Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Mechatronics Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Mill Operator TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Personal Robotics TCC",
       "url": null
      },
      {
       "name": "Photovoltaic Systems Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Precision Machining and Manufacturing Technology Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Precision Machining and Manufacturing Technology Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Programmable Control Technician I TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Residential Electrical Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Shielded Metal Arc Welding TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Welding Technology Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      }
     ]
    },
    {
     "name": "Atlanta Technical College",
     "city": "Atlanta",
     "site": "https://atlantatech.edu/",
     "nearestCampus": "Atlanta",
     "miles": 39,
     "logo": "img/logos/atlanta.png",
     "programs": [
      {
       "name": "Air Conditioning Electrical Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/air-conditioning-technology/air-conditioning-electrical-technician-tcc"
      },
      {
       "name": "Air Conditioning System Maintenance Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/air-conditioning-technology"
      },
      {
       "name": "Air Conditioning Technician Assistant TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/air-conditioning-technology/air-conditioning-technician-assistant-tcc"
      },
      {
       "name": "Air Conditioning Technology Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/air-conditioning-technology/air-conditioning-technology-diploma"
      },
      {
       "name": "Apartment Maintenance Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/air-conditioning-technology/apartment-maintenance-technician-tcc"
      },
      {
       "name": "Heating and Air Conditioning Installation Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/air-conditioning-technology/heating-and-air-conditioning-installation-technician-tcc"
      },
      {
       "name": "Natural Gas Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/air-conditioning-technology/copy-of-air-conditioning-technician-assistant-tcc"
      },
      {
       "name": "Auto Collision Repair Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/auto-collision-repair/auto-collision-repair-diploma"
      },
      {
       "name": "Automotive Collision Repair Assistant I TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/auto-collision-repair/automotive-collision-repair-assistant-i-tcc"
      },
      {
       "name": "Automotive Collision Repair Assistant II TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/auto-collision-repair/automotive-collision-repair-assistant-ii-tcc"
      },
      {
       "name": "Automation Technology AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/automation-technology/automation-technology"
      },
      {
       "name": "Automation Technology Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/automation-technology/industrial-systems-technology-diploma"
      },
      {
       "name": "Automation Technology Mechatronics TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/automation-technology/automation-technology-mechatronics-tcc"
      },
      {
       "name": "Auto Electrical/Electronic System Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/automotive-technology/auto-electrical-electronic-system-technician-tcc"
      },
      {
       "name": "Automotive Chassis Technician Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/automotive-technology/automotive-chassis-technician-specialist-tcc"
      },
      {
       "name": "Automotive Climate Control Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/automotive-technology/automotive-climate-control-technician-tcc"
      },
      {
       "name": "Automotive Engine Performance Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/automotive-technology/automotive-engine-performance-technician-tcc"
      },
      {
       "name": "Automotive Engine Repair Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/automotive-technology/automotive-engine-repair-technician-tcc"
      },
      {
       "name": "Automotive Technology Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/automotive-technology/automotive-technology-diploma"
      },
      {
       "name": "Automotive Transmission/Transaxle Tech Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/automotive-technology/automotive-transmission-transaxle-tech-specialist-tcc"
      },
      {
       "name": "Aviation Maintenance Technician-Airframe TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/aviation-maintenance-technology/copy-of-copy-of-aviation-maintenance-technician-airframe-tcc"
      },
      {
       "name": "Aviation Maintenance Technician-Power Plant TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/aviation-maintenance-technology/aviation-maintenance-technician-power-plant-tcc"
      },
      {
       "name": "Avionics Bench Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/avionics/avionics-bench-technician-tcc"
      },
      {
       "name": "Avionics Installer Certificate TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/avionics/avionics-installer-certificate-tcc"
      },
      {
       "name": "Avionics Technician Certificate TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/avionics/avionics-technician-certificate-tcc"
      },
      {
       "name": "Carpentry Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/carpentry/carpentry-diploma"
      },
      {
       "name": "Certified Construction Worker TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/carpentry/certified-construction-worker-tcc"
      },
      {
       "name": "Commercial Carpenter TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/carpentry/commercial-carpenter-tcc"
      },
      {
       "name": "Flooring Installation Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/carpentry/copy-of-framing-carpenter-tcc"
      },
      {
       "name": "Framing Carpenter TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/carpentry/framing-carpenter-tcc"
      },
      {
       "name": "NCCER Advanced Carpentry TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/carpentry/nccer-advanced-carpentry-tcc"
      },
      {
       "name": "NCCER Carpentry Fundamentals TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/carpentry/nccer-carpentry-fundamentals-tcc"
      },
      {
       "name": "Civil Engineering Technology AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/civil-engineering-technology/industrial-engineering-technology-aas"
      },
      {
       "name": "Engineering Technology Fundamentals TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/civil-engineering-technology/industrial-mechatronics-tcc"
      },
      {
       "name": "Commercial Truck Driving TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/commercial-truck-driving/commercial-truck-driving-tcc"
      },
      {
       "name": "Construction Management AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/construction-management/copy-of-criminal-justice-technology-aas"
      },
      {
       "name": "Construction Management Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/construction-management/construction-management-diploma"
      },
      {
       "name": "Construction Manager TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/construction-management/construction-manager-tcc"
      },
      {
       "name": "Diesel Electrical and Electronic Systems Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/diesel-equipment-technology/diesel-electrical-and-electronic-systems-technician-tcc"
      },
      {
       "name": "Diesel Engine Service Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/diesel-equipment-technology/diesel-engine-service-technician-tcc"
      },
      {
       "name": "Diesel Equipment Technology Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/diesel-equipment-technology/diesel-equipment-technology-diploma"
      },
      {
       "name": "Diesel Truck Maintenance Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/diesel-equipment-technology/diesel-truck-maintenance-technician-tcc"
      },
      {
       "name": "Logistics Management Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/distribution-materials-management/logistics-management-specialist"
      },
      {
       "name": "Logistics Management Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/distribution-materials-management/logistics-management-technician"
      },
      {
       "name": "Logistics and Supply Chain Management AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/distribution-materials-management/copy-of-logistics-and-supply-chain-management-aas"
      },
      {
       "name": "Logistics and Supply Chain Management Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/distribution-materials-management/logistics-and-supply-chain-management-diploma"
      },
      {
       "name": "Logistics and Supply Chain Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/distribution-materials-management/logistics-and-supply-chain-technician"
      },
      {
       "name": "Procurement AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/distribution-materials-management/procurement-aas"
      },
      {
       "name": "Supply Chain Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/distribution-materials-management/copy-of-copy-of-logistics-and-supply-chain-technician"
      },
      {
       "name": "Commercial Wiring TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/electrical-construction-and-maintenance/commercial-wiring-tcc"
      },
      {
       "name": "Electrical Lineworker TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/electrical-construction-and-maintenance/electrical-lineworker"
      },
      {
       "name": "Electrical Systems Technology Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/electrical-construction-and-maintenance/electrical-systems-technology-diploma"
      },
      {
       "name": "Electrical Utility Technology Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/electrical-construction-and-maintenance/electrical-utility-technology-diploma"
      },
      {
       "name": "Industrial Electrical Controls TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/electrical-construction-and-maintenance/industrial-electrical-controls-tcc"
      },
      {
       "name": "Residential Wiring TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/electrical-construction-and-maintenance/residential-wiring-tcc"
      },
      {
       "name": "Basic Electricity Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/electronics-and-telecommunications/copy-of-basic-electricity-technician-tcc"
      },
      {
       "name": "Basic Electronic Assembler TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/electronics-and-telecommunications/basic-electronic-assembler-tcc"
      },
      {
       "name": "Basic Electronics Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/electronics-and-telecommunications/basic-electronics-technician-tcc"
      },
      {
       "name": "Advanced CAD Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/drafting-and-computer-aided-design/advanced-cad-technician"
      },
      {
       "name": "CAD Operator TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/drafting-and-computer-aided-design/cad-operator-tcc"
      },
      {
       "name": "Drafters Assistant TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/drafting-and-computer-aided-design/drafters-assistant"
      },
      {
       "name": "Drafting Aide TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/drafting-and-computer-aided-design/drafting-aide"
      },
      {
       "name": "Drafting Technology AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/drafting-and-computer-aided-design/drafting-technology-aas"
      },
      {
       "name": "Drafting Technology Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/drafting-and-computer-aided-design/drafting-technology-diploma"
      },
      {
       "name": "Industrial Engineering Technology AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/industrial-engineering-technology/industrial-engineering-technology-aas"
      },
      {
       "name": "Plumbing",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/plumbing"
      },
      {
       "name": "Advanced Shielded Metal Arc Welder TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/welding-and-joining-technology/copy-of-copy-of-welding-blueprint-reading-tcc"
      },
      {
       "name": "Basic Shielded Metal Arc Welder TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/welding-and-joining-technology/basic-shielded-metal-arc-welder-tcc"
      },
      {
       "name": "Flux Cored Arc Welder TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/welding-and-joining-technology/copy-of-copy-of-copy-of-welding-blueprint-reading-tcc"
      },
      {
       "name": "Gas Metal Arc Welder TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/welding-and-joining-technology/copy-of-welding-blueprint-reading-tcc"
      },
      {
       "name": "Welding Blueprint Reading TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/welding-and-joining-technology/welding-blueprint-reading-tcc"
      },
      {
       "name": "Welding and Joining Technology Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/welding-and-joining-technology/welding-and-joining-technology-diploma"
      }
     ]
    },
    {
     "name": "North Georgia Technical College",
     "city": "Clarkesville",
     "site": "https://www.northgatech.edu/",
     "nearestCampus": "Clarkesville",
     "miles": 43,
     "logo": "img/logos/north-georgia.png",
     "programs": [
      {
       "name": "Advanced Manufacturing Degree",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Precision Machining (CNC) Degree",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Welding Diploma",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Electrical Systems Diploma",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Air Conditioning Degree",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Applied Technical Managemen Diploma",
       "url": "https://northgatech.edu/academic-programs/"
      }
     ]
    },
    {
     "name": "West Georgia Technical College",
     "city": "Waco",
     "site": "https://www.westgatech.edu/",
     "nearestCampus": "Douglasville",
     "miles": 49,
     "logo": "img/logos/west-georgia.png",
     "programs": [
      {
       "name": "Precision Machining & Manufacturing Diploma",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "CNC Technology Diploma",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Basic Machine Operator",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Basic Materials Processing (TCC)",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Automation and Robotics Technology Degreeopens",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Precision Manufacturing & Maintenance Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Precision Manufacturing and Maintenance Diploma",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Industrial Instrumentation Technician",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Industrial Electrician",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Programmable Control Technician",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Electrical Maintenance Technician (EM81) Certificate",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Welding & Joining Technology Diploma",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Gas Metal Arc Welder",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Electrical Systems Technology Diploma",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Commercial Wiring",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Residential Wiring Technician",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Plumbing/Pipefitting Technology Diploma",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Residential/Commercial Plumbing Technician",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Engineering Technology AAS Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Engineering Technician",
       "url": "https://www.westgatech.edu/"
      }
     ]
    },
    {
     "name": "Georgia Northwestern Technical College",
     "city": "Rome",
     "site": "https://www.gntc.edu/",
     "nearestCampus": "Calhoun",
     "miles": 51,
     "logo": "img/logos/georgia-northwestern.png",
     "programs": [
      {
       "name": "Applied Technical Management (AS33)",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Architectural and Engineering Drawing Technology (DT13) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "CAD Operator Mechanical (CP61) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Design Tech Assistant (DA31) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Auto Collision Repair (ACR2) Diploma",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Automotive Collision Repair Assistant I (AB51) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Automation Engineering Technology (AET3) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Engineering Technology Basics (EBT1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Automation Technology (IS13) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Electrical Control Systems (EC22) Diploma",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Automation Technology (IST4) Diploma",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Electrical Maintenance Technician (EM81) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Industrial Electrician (IE41)",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Industrial Fluid Power Technician (IF11) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Industrial Motor Controls Technician (IM41) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Mechatronics Specialist (AM11) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Robotic Technician (RT41) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Automotive Technology (AT23) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Automotive Chassis Technician Specialist (ASG1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Automotive Engine Performance Technician (AE51) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Aviation Maintenance Technology (AM43) Associate of Applied Science Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Technical Studies (TS23) Degree",
       "url": "https://www.gntc.edu/programs/"
      }
     ]
    },
    {
     "name": "Southern Crescent Technical College",
     "city": "Griffin",
     "site": "https://www.sctech.edu/",
     "nearestCampus": "McDonough",
     "miles": 54,
     "logo": "img/logos/southern-crescent.png",
     "programs": [
      {
       "name": "Precision Manufacturing and Maintenance (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Precision Manufacturing and Maintenance GACATT (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Manufacturing Maintenance Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Manufacturing Maintenance Fundamentals (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Manufacturing Production Assistant (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Industrial Maintenance Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Basic Materials Processing (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Automation Technology (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Automation Technology (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Mechatronics Technology (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Automation and Robotics Technology (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Robotic Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Programmable Control Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Plastics and Polymer Technology (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Industrial Mechanical Systems (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Industrial Electrician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Industrial Electrical Controls (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Industrial Fluid Power Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Industrial Maintenance Assistant (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "CNC Technology (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Precision Machining and Manufacturing (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "CNC Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "NCCER Welding and Joining Technician (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Electrical Systems Technology (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Civil Engineering Technology (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Applied Technical Management (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Technical Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      }
     ]
    },
    {
     "name": "Central Georgia Technical College",
     "city": "Warner Robins / Macon",
     "site": "https://www.centralgatech.edu/",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "logo": "img/logos/central-georgia.jpg",
     "programs": [
      {
       "name": "Automation Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Electrical Systems Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Electronics Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Engineering Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Mechatronics Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Metrology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Precision Machining and Manufacturing",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Welding and Joining Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "AI Enhanced Robotic Manufacturing Specialist",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Air Conditioning Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Aircraft Structural Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Automotive Collision Repair",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Automotive Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Aviation Maintenance Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Construction Management",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Diesel Equipment Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Metrology (Measurement Science)",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Plumbing",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Precision Machining & Manufacturing Technology",
       "url": "https://www.centralgatech.edu/academics"
      }
     ]
    },
    {
     "name": "Augusta Technical College",
     "city": "Augusta",
     "site": "https://www.augustatech.edu/",
     "nearestCampus": "Thomson",
     "miles": 107,
     "logo": "img/logos/augusta.jpg",
     "logoFill": true,
     "programs": [
      {
       "name": "Air Conditioning Technology, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/air-conditioning-technology-diploma"
      },
      {
       "name": "Air Conditioning Electrical Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/air-conditioning-electrical-technician-technical-certificate-of-credit"
      },
      {
       "name": "Air Conditioning Technician Assistant, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/air-conditioning-technician-assistant-technical-certificate-of-credit"
      },
      {
       "name": "Architectural and Engineering Drafting Technology, Associate of Applied Science Degree",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/architectural-and-engineering-drafting-technology-associate-of-applied-science-degree"
      },
      {
       "name": "Architectural and Engineering Drafting Technology, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/architectural-and-engineering-drafting-technology-diploma"
      },
      {
       "name": "Automation Technology, Associate of Applied Science Degree",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/automation-technology-associate-of-applied-science-degree"
      },
      {
       "name": "Automotive Technology, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/automotive-technology-diploma"
      },
      {
       "name": "Automotive Chassis Technician Specialist, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/automotive-chassis-technician-specialist-technical-certificate-of-credit"
      },
      {
       "name": "Automotive Climate Control Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/automotive-climate-control-technician-technical-certificate-of-credit"
      },
      {
       "name": "Automotive Electrical/Electronic Systems Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/automotive-electrical-electronic-systems-technician-technical-certificate-of-credit"
      },
      {
       "name": "Automotive Engine Performance Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/automotive-engine-performance-technician-technical-certificate-of-credit"
      },
      {
       "name": "Automotive Engine Repair Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/automotive-engine-repair-technician-technical-certificate-of-credit"
      },
      {
       "name": "Automotive Light Duty Diesel Engine, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/automotive-light-duty-engine-tech-technical-certificate-of-credit"
      },
      {
       "name": "Automotive Transmission/Transaxle Technician Specialist, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/automotive-transmission-transaxle-technician-technical-certificate-of-credit"
      },
      {
       "name": "Aviation Maintenance Technology, Associate of Applied Science Degree",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/aviation-maintenance-technology-associate-of-applied-science-degree"
      },
      {
       "name": "Aviation Maintenance Technology, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/aviation-maintenance-technology-diploma"
      },
      {
       "name": "Aviation Maintenance Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/aviation-maintenance-technician-technical-certificate-of-credit"
      },
      {
       "name": "Aviation Maintenance Technician-Airframe, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/aviation-maintenance-technician-airframe-technical-certificate-of-credit"
      },
      {
       "name": "Aviation Maintenance Technician-Powerplant, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/aviation-maintenance-technician-powerplant-technical-certificate-of-credit"
      },
      {
       "name": "Chemical Technology, Associate of Applied Science Degree",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/chemical-technology-associate-of-applied-science-degree"
      },
      {
       "name": "Chemical Analysis Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/chemical-analysis-technician-technical-certificate-of-credit"
      },
      {
       "name": "Chemical Engineering Technology, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/chemical-engineering-technology-technical-certificate-of-credit"
      },
      {
       "name": "Nuclear Science Technology, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/nuclear-science-technology-technical-certificate-of-credit"
      },
      {
       "name": "Science Technology, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/science-technology-technical-certificate-of-credit"
      },
      {
       "name": "Wastewater Quality Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/wastewater-quality-technician-technical-certificate-of-credit"
      },
      {
       "name": "Water Quality Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/water-quality-technician-technical-certificate-of-credit"
      },
      {
       "name": "Certified Construction Worker, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/certified-construction-worker-technical-certificate-of-credit"
      },
      {
       "name": "Dual Enrollment Manufacturing Production Assistant, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/dual-enrollment-manufacturing-production-assistant-technical-certificate-of-credit"
      },
      {
       "name": "Electrical and Computer Engineering Technology, Associate of Applied Science Degree",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/electrical-and-computer-engineering-technology-associate-of-applied-science-degree"
      },
      {
       "name": "Computer Engineering Technology, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/computer-engineering-technology-technical-certificate-of-credit"
      },
      {
       "name": "Electrical Engineering Technology Fundamentals, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/electrical-engineering-technology-fundamentals-technical-certificate-of-credit"
      },
      {
       "name": "Electronics Engineering Technology, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/electronics-engineering-technology-technical-certificate-of-credit"
      },
      {
       "name": "Engineering Technology Basics, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/engineering-technology-basics-technical-certificate-of-credit"
      },
      {
       "name": "Instrumentation and Control Engineering Technology, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/instrumentation-and-control-engineering-technology-technical-certificate-of-credit"
      },
      {
       "name": "Electrical Systems Technology, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/electrical-systems-technology-diploma"
      },
      {
       "name": "Industrial Mechanical Systems, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/industrial-mechanical-systems-diploma"
      },
      {
       "name": "Industrial Construction I, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/industrial-construction-i-technical-certificate-of-credit"
      },
      {
       "name": "Instrumentation and Controls Technician I, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/instrumentation-and-controls-technician-i-technical-certificate-of-credit"
      },
      {
       "name": "Mechanical Engineering Technology, Associate of Applied Science Degree",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/mechanical-engineering-technology-associate-of-applied-science-degree"
      },
      {
       "name": "Mechatronics Technology, Associate of Applied Science Degree",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/mechatronics-technology-associate-of-applied-science-degree"
      },
      {
       "name": "Mechatronics Technology, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/mechatronics-technology-diploma"
      },
      {
       "name": "Electrical Control Systems, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/electrical-control-systems-diploma"
      },
      {
       "name": "NCCER Electrical Systems Construction and Maintenance, Associate of Applied Science Degree",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/nccer-electrical-systems-construction-and-maintenance-associate-of-applied-science-degree"
      },
      {
       "name": "NCCER Electrical Systems Construction and Maintenance, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/nccer-electrical-systems-construction-and-maintenance-diploma"
      },
      {
       "name": "NCCER Basic Electrical Systems Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/nccer-basic-electrical-systems-technician-technical-certificate-of-credit"
      },
      {
       "name": "NCCER Electrical Systems Construction and Maintenance, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/nccer-electrical-systems-construction-and-maintenance-technical-certificate-of-credit"
      },
      {
       "name": "NCCER Intermediate Electrical Systems Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/nccer-intermediate-electrical-systems-technician-technical-certificate-of-credit"
      },
      {
       "name": "NCCER Specialty Electrical Services, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/nccer-specialty-electrical-services-technician-technical-certificate-of-credit"
      },
      {
       "name": "Commercial Wiring, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/commercial-wiring-technical-certificate-of-credit"
      },
      {
       "name": "Electrical Contracting Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/electrical-contracting-technician-technical-certificate-of-credit"
      },
      {
       "name": "Photovoltaic Systems Installation and Repair Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/photovoltaic-systems-installation-and-repair-technician-technical-certificate-of-credit"
      },
      {
       "name": "Residential Wiring Technician, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/residential-wiring-technician-technical-certificate-of-credit"
      },
      {
       "name": "Nuclear Engineering Technology, Associate of Applied Science Degree",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/nuclear-engineering-technology-associate-of-applied-science-degree"
      },
      {
       "name": "Welding and Joining Technology, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/welding-and-joining-technology-diploma"
      },
      {
       "name": "Advanced Pipe Welding, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/advanced-pipe-welding-technical-certificate-of-credit"
      },
      {
       "name": "Advanced Shielded Metal Arc Welder, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/advanced-shielded-metal-arc-welder-technical-certificate-of-credit"
      },
      {
       "name": "Basic Shielded Metal Arc Welder, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/basic-shielded-metal-arc-welder-technical-certificate-of-credit"
      },
      {
       "name": "Gas Metal Arc Welder, Technical Certificate of Credit",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/tr-reddy-school-of-advanced-manufacturing-and-engineering-technology/gas-metal-arc-welder-technical-certificate-of-credit"
      }
     ]
    },
    {
     "name": "Oconee Fall Line Technical College",
     "city": "Sandersville / Dublin",
     "site": "https://www.oftc.edu/",
     "nearestCampus": "Sandersville",
     "miles": 114,
     "logo": "img/logos/oconee-fall-line.png",
     "programs": [
      {
       "name": "Automated Manufacturing Basics Certificate",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Mechatronics Technology Degree",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Advanced General Machinist Certificate",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Welding and Joining Technology Diploma",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Electrical Control Systems Diploma",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Industrial Electrician certificate",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Industrial Motor Control Technician Certificate",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Electronics Technology",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Air Conditioning Technology Diploma",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Repair Specialist",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Technician Assistant Certificate",
       "url": "https://oftc.edu/departments/"
      }
     ]
    },
    {
     "name": "Columbus Technical College",
     "city": "Columbus",
     "site": "https://www.columbustech.edu/",
     "nearestCampus": "Columbus",
     "miles": 129,
     "logo": "img/logos/columbus.png",
     "programs": [
      {
       "name": "Air Conditioning Technology, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Air Conditioning Electrical Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Air Conditioning Repair Specialist",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Air Conditioning Technician Assistant, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Collision Repair, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Collision Repair Assistant I, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Collision Repair Assistant II, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Refinishing Assistant I, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Refinishing Assistant II, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Technology, AAS",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Technology, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Fundamentals, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Auto Basic Maintenance and Detailing Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Automatic Transmission Technician Specialist, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Brake Technician Specialist, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Chassis Technician Specialist, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Climate Control Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Electrical/Electronic Systems Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Engine Performance Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Engine Repair Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Light Duty Diesel Engine Tech",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Manual Transmission and Drivetrain Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Steering and Suspension Technician Specialist, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Transmission/Transaxle Tech Specialist, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Electric Vehicle Professional, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Hybrid Electric Vehicle Repair Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Electrical Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Cabinetmaking, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Cabinetmaking Assembly Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Cabinetmaking Installation Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Carpentry, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Residential Carpentry, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Certified Construction Worker, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Construction Career Launch Blueprint Reading, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Construction Career Launch Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Construction Career Launch Safety Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Framing Carpenter, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Industrial Construction I, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Advanced Carpentry Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "NCCER Carpentry Fundamentals",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Site Layouts/Footings/Foundations, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Civil Engineering Technology Degree",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Commercial Truck Driving",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Diesel Equipment Technology",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Diesel Electrical Electronic Systems Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Diesel Engine Service Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Diesel Truck Maintenance Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Heavy Diesel Service Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Drafting Technology, AAS",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Drafting Technology, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "3D Printing and Rapid Prototyping, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Advanced CAD Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "CAD Operator",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Drafter's Assistant, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Engineering Technology, AAS",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Engineering Technology Fundamentals",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automation Technology, AAS",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automation Technology, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Manufacturing AC Circuits Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Manufacturing DC Circuits",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Manufacturing Electrical Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Manufacturing Fluid Power Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Manufacturing Industrial PLCs",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Manufacturing Pumps and Piping",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Certified Manufacturing, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Certified Production Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Industrial Electrician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Industrial Fluid Power Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Industrial Motor Control Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Programmable Control Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Robotic Technician Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "CNC Technology, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic CNC Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Manufacturing Maintenance Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Manufacturing Production Assistant",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Mechatronics Technology, AAS",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Mechatronics Technology, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Mechatronics Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Mechatronics Specialist",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "NCCER Basic Masonry",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Precision Machining and Manufacturing",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Machinist, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Machining Operator",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Lathe Operator",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Mill Operator",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Welding and Joining Technology, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Advanced Shielded Metal Arc Welder, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Shielded Metal Arc Welder, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Dual Enrollment Basic Shielded Arc Welder, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Dual Enrollment Gas Metal Arc Welder, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Gas Metal Arc Welder, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Gas Tungsten Arc Welder, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Welding Career Launch Blueprint Reading, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      }
     ]
    },
    {
     "name": "South Georgia Technical College",
     "city": "Americus",
     "site": "https://www.southgatech.edu/",
     "nearestCampus": "Americus",
     "miles": 149,
     "logo": "img/logos/south-georgia.png",
     "programs": [
      {
       "name": "Precision Machining and Manufacturing Diploma",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Welding and Joining Technology Diploma",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Drafting Technology Degree",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "CNC Operator",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "CNC Specialist",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Lathe Operator",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Mill Operator",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Industrial Systems Technology",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Industrial Electrical Controls",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Industrial Electrician",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Industrial Fluid Power Technician",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Manufacturing Maintenance Fundamentals",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Electronics Technology",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Electrical Systems Technology Diploma",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      }
     ]
    },
    {
     "name": "Southeastern Technical College",
     "city": "Vidalia",
     "site": "https://www.southeasterntech.edu/",
     "nearestCampus": "Swainsboro",
     "miles": 153,
     "logo": "img/logos/southeastern.png",
     "programs": [
      {
       "name": "Basic CNC Technician",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "CNC Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Basic Machinist, Certificate",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Welding & Joining Technology Diploma",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Advanced Shielded Metal Arc Welder, Certificate",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Gas Metal Arc Welder Certificate",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Industrial Electrical Technology Diploma (IET2)",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Electrical Construction Technology Diploma",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Electrical Contracting Technician Certificate",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Electrical Systems Assistant Certificate",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Commercial Wiring Certificate (CW31)",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Electronics Technology Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Electronics Technology Diploma",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Electronics Fundamentals Diploma",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "General Industry Materials Handling Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      }
     ]
    },
    {
     "name": "Wiregrass Georgia Technical College",
     "city": "Valdosta",
     "site": "https://www.wiregrass.edu/",
     "nearestCampus": "Fitzgerald",
     "miles": 181,
     "logo": "img/logos/wiregrass.png",
     "programs": [
      {
       "name": "Industry 4.0 Technology, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Mechatronics Technology, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Automation Technology, Diploma Diploma",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Automotive Fundamentals, Diploma Diploma",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Automotive Technology, Diploma Diploma",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Electrical and Computer Engineering Technology, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Engineering Technology, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Telecommunications and Security Technology, Diploma Diploma",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Precision Machining and Manufacturing, Diploma Diploma",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Welding and Joining Technology, Diploma Diploma",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      }
     ]
    },
    {
     "name": "Albany Technical College",
     "city": "Albany",
     "site": "https://www.albanytech.edu/",
     "nearestCampus": "Albany",
     "miles": 183,
     "logo": "img/logos/albany.png",
     "programs": [
      {
       "name": "Civil Engineering Technology",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/engineering-electronics/civil-engineering"
      },
      {
       "name": "Electrical and Computer Engineering Technology",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/engineering-electronics/engineering-trades-core"
      },
      {
       "name": "Electronics Technology",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/engineering-electronics/electronics-technology"
      },
      {
       "name": "Engineering Graphics",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/engineering-electronics/engineering-graphics-draf"
      },
      {
       "name": "Automation and Robotics Technology",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/engineering-electronics/mechatronics"
      }
     ]
    },
    {
     "name": "Ogeechee Technical College",
     "city": "Statesboro",
     "site": "https://www.ogeecheetech.edu/",
     "nearestCampus": "Statesboro",
     "miles": 183,
     "logo": "img/logos/ogeechee.png",
     "programs": [
      {
       "name": "Industrial Operations Technology Diploma (IS32)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Industrial Operations Technology - Electrical/Mechanical Certificate (IA91)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Industrial Operations Technology - PLC Certificate (IC91)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Industrial Operations Technology - Robotics Certificate (IE91)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Electrical Systems Technology Diploma (ES12)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Industrial Electrical Technology Diploma (IET2)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Basic Electrical Technician Certificate (BE11)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Commercial Electrical Construction Technology Diploma (CEC2)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Commercial Wiring Certificate (CW31)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Photovoltaic Systems Installation and Repair Technician Certificate (PS11)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Programmable Control Technician I Certificate (PC81)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Basic Shielded Metal Arc Welder Certificate (FS31)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Gas Metal Arc Welder Certificate (GM31)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Gas Tungsten Arc Welder Certificate (GTA1)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      }
     ]
    },
    {
     "name": "Coastal Pines Technical College",
     "city": "Waycross",
     "site": "https://www.coastalpines.edu/",
     "nearestCampus": "Hazlehurst",
     "miles": 185,
     "logo": "img/logos/coastal-pines.png",
     "logoBg": "#1f3e7c",
     "programs": [
      {
       "name": "Air Conditioning Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Automotive Collision",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Automotive Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Avionics Maintenance Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Commercial Truck Driving",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Construction",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Diesel Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Drafting",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Electrical Construction and Maintenance",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Electronics Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Electronics-Computer Engineering Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Engineering Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Industrial Systems",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Machine Tool",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Marine Engine Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Railroad Industry",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Welding and Joining Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      }
     ]
    },
    {
     "name": "Southern Regional Technical College",
     "city": "Thomasville",
     "site": "https://www.southernregional.edu/",
     "nearestCampus": "Tifton",
     "miles": 195,
     "logo": "img/logos/southern-regional.png",
     "programs": [
      {
       "name": "Manufacturing Engineering Technology, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Manufacturing Engineering Technology, Diploma",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Manufacturing Engineering Technology Assistant I",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Precision Machining and Manufacturing, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Precision Machining and Manufacturing, Diploma",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "CNC Specialist, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Basic Machinist, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Basic Machining Operator, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Lathe Operator, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Mill Operator, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Automation Technology, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Automation Technology, Diploma",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Industrial Electrician, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Industrial Fluid Power Technician, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Industrial Motor Control Technician, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Programmable Control Technician, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      }
     ]
    },
    {
     "name": "Savannah Technical College",
     "city": "Savannah",
     "site": "https://www.savannahtech.edu/",
     "nearestCampus": "Rincon",
     "miles": 214,
     "logo": "img/logos/savannah.png",
     "programs": [
      {
       "name": "Industrial Automation Technology of Applied Science Degree IAT3",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Applied Robotics and Manufacturing Degree AR13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Industrial Electrical Assistant Technical Certificate of Credit IE21",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Basic CNC Technician Technical Certificate of Credit BC21",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "CNC Technology Diploma CT12",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Precision Machining and Manufacturing Diploma MTT2",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Precision Manufacturing Associate of Applied Science Degree MS13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Welding and Joining Diploma WAJ2",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Gas Tungsten Arc Welder Technical Certificate of Credit GTA1",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Electrical/Computer Engineering Technology Associate of Applied Science Degree EE13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Electrical Technology Diploma ET12",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Electric Vehicle Charging Station Technician Certificate of Credit EVC1",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Surveying Field Technician Technical Certificate of Credit SFT1 Coming in 2027",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Technical Specialist Technical Certificate of Credit TC31",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      }
     ]
    }
   ]
  },
  "bio": {
   "source": "TCSG bio & life sciences programs list",
   "note": "Program names link to each college's page; where a program had no working college link, it goes to the college's website. Distances are straight-line miles from the center of Forsyth County to each college's closest campus.",
   "colleges": [
    {
     "name": "Gwinnett Technical College",
     "city": "Lawrenceville",
     "site": "https://www.gwinnetttech.edu/",
     "nearestCampus": "Alpharetta",
     "miles": 14,
     "logo": "img/logos/gwinnett.png",
     "logoBg": "#0a2c74",
     "programs": [
      {
       "name": "Bioscience Technology, AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Good Laboratory Practices Technician, Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      }
     ]
    },
    {
     "name": "Chattahoochee Technical College",
     "city": "Marietta",
     "site": "https://www.chattahoocheetech.edu/",
     "nearestCampus": "Canton",
     "miles": 21,
     "logo": "img/logos/chattahoochee.png",
     "programs": [
      {
       "name": "Medical Laboratory Technology",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Laboratory Clinic Assistant",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Environmental Science",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Brewing and Fermentation Production Technology",
       "url": "https://www.chattahoocheetech.edu/"
      }
     ]
    },
    {
     "name": "Athens Technical College",
     "city": "Athens",
     "site": "https://www.athenstech.edu/",
     "nearestCampus": "Monroe",
     "miles": 38,
     "logo": "img/logos/athens.png",
     "programs": [
      {
       "name": "Precision Agriculture",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Stormwater and Erosion Control Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Veterinary Technician Assistant TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Veterinary Technology Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Agricultural Science",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Agricultural Systems and Mechanics",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Animal Science TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Biological Sciences Laboratory Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Bioscience Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Environmental Chemistry Laboratory Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Ornamental Horticultural Production TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Poultry Production and Processing",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      }
     ]
    },
    {
     "name": "Atlanta Technical College",
     "city": "Atlanta",
     "site": "https://atlantatech.edu/",
     "nearestCampus": "Atlanta",
     "miles": 39,
     "logo": "img/logos/atlanta.png",
     "programs": [
      {
       "name": "Environmental Horticulture Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/copy-of-horticulture/environmental-horticulture-technician-tcc"
      },
      {
       "name": "Horticulture AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/copy-of-horticulture/horticulture-aas"
      },
      {
       "name": "Horticulture Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/copy-of-horticulture/horticulture-diploma"
      },
      {
       "name": "Sustainable Urban Agriculture Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/copy-of-horticulture/sustainable-urban-agriculture-technician-tcc"
      },
      {
       "name": "Bioscience Environmental Laboratory Technologist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/bioscience/bioscience-environmental-laboratory-technologist-tcc"
      },
      {
       "name": "Bioscience Regulatory Assurance Technologist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/bioscience/bioscience-regulatory-assurance-technologist-tcc"
      },
      {
       "name": "Bioscience Technology AAS Degree",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/bioscience/bioscience-technology-aas-degree"
      },
      {
       "name": "Forensics TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/criminal-justice-technology/forensics-tcc"
      }
     ]
    },
    {
     "name": "Georgia Northwestern Technical College",
     "city": "Rome",
     "site": "https://www.gntc.edu/",
     "nearestCampus": "Calhoun",
     "miles": 51,
     "logo": "img/logos/georgia-northwestern.png",
     "programs": [
      {
       "name": "Chemical Laboratory Technician Assistant I",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Chemical Technology Laboratory Technician certificate",
       "url": "https://www.gntc.edu/programs/"
      }
     ]
    },
    {
     "name": "Southern Crescent Technical College",
     "city": "Griffin",
     "site": "https://www.sctech.edu/",
     "nearestCampus": "McDonough",
     "miles": 54,
     "logo": "img/logos/southern-crescent.png",
     "programs": [
      {
       "name": "Horticulture (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Garden Center Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Sustainable Urban Agriculture Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Landscape Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      }
     ]
    },
    {
     "name": "Central Georgia Technical College",
     "city": "Warner Robins / Macon",
     "site": "https://www.centralgatech.edu/",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "logo": "img/logos/central-georgia.jpg",
     "programs": [
      {
       "name": "Biotechnology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Medical Laboratory Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Pharmacy Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Cardiovascular Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Hemodialysis Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Orthopedic Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Polysomnographic Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Radiologic Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Biotechnology Laboratory Assistant",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Dental Hygiene",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Nursing",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Physical Therapist Assistant",
       "url": "https://www.centralgatech.edu/academics"
      }
     ]
    },
    {
     "name": "Columbus Technical College",
     "city": "Columbus",
     "site": "https://www.columbustech.edu/",
     "nearestCampus": "Columbus",
     "miles": 129,
     "logo": "img/logos/columbus.png",
     "programs": [
      {
       "name": "Biology, Associate of Science, AFS3",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Biological Laboratory Technician, BL21",
       "url": "https://www.columbustech.edu/programsofstudy/"
      }
     ]
    },
    {
     "name": "Southeastern Technical College",
     "city": "Vidalia",
     "site": "https://www.southeasterntech.edu/",
     "nearestCampus": "Swainsboro",
     "miles": 153,
     "logo": "img/logos/southeastern.png",
     "programs": [
      {
       "name": "Medical Laboratory Technology Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      }
     ]
    },
    {
     "name": "Ogeechee Technical College",
     "city": "Statesboro",
     "site": "https://www.ogeecheetech.edu/",
     "nearestCampus": "Statesboro",
     "miles": 183,
     "logo": "img/logos/ogeechee.png",
     "programs": [
      {
       "name": "Veterinary Technology AAS Degree (VT23)*",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Veterinary Technology Sonographer Certificate (VT11)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Fish and Wildlife Management AAS Degree (GAF3)*",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Conservation Law Enforcement AAS Degree (CL13)*",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Agribusiness AAS Degree (AG13)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      }
     ]
    },
    {
     "name": "Coastal Pines Technical College",
     "city": "Waycross",
     "site": "https://www.coastalpines.edu/",
     "nearestCampus": "Hazlehurst",
     "miles": 185,
     "logo": "img/logos/coastal-pines.png",
     "logoBg": "#1f3e7c",
     "programs": [
      {
       "name": "Forestry",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Horticulture",
       "url": "https://catalog.coastalpines.edu/classes"
      }
     ]
    }
   ]
  },
  "tech": {
   "source": "TCSG technology & IT programs list",
   "note": "Program names link to each college's page; where a program had no working college link, it goes to the college's website. Distances are straight-line miles from the center of Forsyth County to each college's closest campus.",
   "colleges": [
    {
     "name": "Lanier Technical College",
     "city": "Gainesville",
     "site": "https://www.laniertech.edu/",
     "nearestCampus": "Cumming",
     "miles": 2,
     "logo": "img/logos/lanier.png",
     "programs": [
      {
       "name": "Computer Programming Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Computer Support Specialist Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Cybersecurity Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Web Site Design/Development Degree Program",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Networking Specialist Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Design and Media Production Technology Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Advertising Layout Specialist Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Design and Media Production Specialist Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Digital Illustration Specialist Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Graphic Design & Prepress Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Photographer Certificate",
       "url": "https://www.laniertech.edu/programs/"
      }
     ]
    },
    {
     "name": "Gwinnett Technical College",
     "city": "Lawrenceville",
     "site": "https://www.gwinnetttech.edu/",
     "nearestCampus": "Alpharetta",
     "miles": 14,
     "logo": "img/logos/gwinnett.png",
     "logoBg": "#0a2c74",
     "programs": [
      {
       "name": "Cybersecurity AAS and diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Cyber Crime Specialist certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Networking Specialist AAS and diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Data Center Specialist",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Computer Programming AAS and diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Java Programmer certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "iOS App Development in Swift certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Game Development AAS and diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Game Developer certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Website Design/Development AAS and diploma",
       "url": "https://gwinnetttech.edu/programs/"
      }
     ]
    },
    {
     "name": "Chattahoochee Technical College",
     "city": "Marietta",
     "site": "https://www.chattahoocheetech.edu/",
     "nearestCampus": "Canton",
     "miles": 21,
     "logo": "img/logos/chattahoochee.png",
     "programs": [
      {
       "name": "CIS: Computer Programming",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "CIS: Networking",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "CIST: Cybersecurity",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "CIST: UX Design",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Electrical/Computer Engineering Technology",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Design and Media Production Technology",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Film and Video Production Technology",
       "url": "https://www.chattahoocheetech.edu/"
      }
     ]
    },
    {
     "name": "Georgia Piedmont Technical College",
     "city": "Clarkston",
     "site": "https://www.gptc.edu/",
     "nearestCampus": "Clarkston",
     "miles": 30,
     "logo": "img/logos/georgia-piedmont.png",
     "programs": [
      {
       "name": "Cybersecurity AAS degree and diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Cyber Forensics Technology AAS degree",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Cybersecurity Fundamentals technical certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all%5C"
      },
      {
       "name": "Networking Specialist AAS degree and diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Computer Programming AAS degree and diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Game Development AAS degree and diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Web Site Design-Development AAS degree and diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Web Site Designer technical certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Database Specialist AAS degree and diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Oracle Database Administrator technical certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "AWS Cloud Solutions Specialist technical certificate",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Computer Support Specialist AAS degree and diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      },
      {
       "name": "Business Technology AAS degree and diploma",
       "url": "https://www.gptc.edu/college-catalog/current/programs/type/all"
      }
     ]
    },
    {
     "name": "Athens Technical College",
     "city": "Athens",
     "site": "https://www.athenstech.edu/",
     "nearestCampus": "Monroe",
     "miles": 38,
     "logo": "img/logos/athens.png",
     "programs": [
      {
       "name": "CompTIA A+ Certification Preparation TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "CompTIA A+ Certified Technician Preparation TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Computer Support Specialist Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Computer Support Specialist Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Cybersecurity Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Emerging Technologies Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Help Desk Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Microsoft Excel Application Professional TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Microsoft Excel Application Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Microsoft Network Administrator TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Microsoft Office Application Professional TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Microsoft Word Application Professional TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Mobile Programming Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Mobile Security Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Networking Specialist Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Networking Specialist Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "PC Repair and Network Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Video Game Design Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      }
     ]
    },
    {
     "name": "Atlanta Technical College",
     "city": "Atlanta",
     "site": "https://atlantatech.edu/",
     "nearestCampus": "Atlanta",
     "miles": 39,
     "logo": "img/logos/atlanta.png",
     "programs": [
      {
       "name": "Microsoft Application Professional Excel TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-technology/microsoft-application-professional-excel-tcc"
      },
      {
       "name": "Microsoft Office Application Professional TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-technology/microsoft-office-application-professional-tcc"
      },
      {
       "name": "Microsoft Word Application Professional TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-technology/microsoft-word-application-professional-tcc"
      },
      {
       "name": "AWS Cloud Solutions Specialist",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/aws-cloud-solutions-specialist"
      },
      {
       "name": "Advanced CompTIA A+ Certified Technician Preparation TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/copy-of-comptia-certification-prep"
      },
      {
       "name": "C# Programmer TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/c-programmer-tcc"
      },
      {
       "name": "C++ Programmer TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/copy-of-c-programmer-tcc"
      },
      {
       "name": "Cisco Network Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/cisco-network-specialist"
      },
      {
       "name": "CompTIA A+ Certified Preparation TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/comptia-certification-prep"
      },
      {
       "name": "Computer Hardware Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/computer-hardware-specialist"
      },
      {
       "name": "Computer Hardware and Network Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/computer-hardware-and-network-technician-tcc"
      },
      {
       "name": "Computer Programming AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/computer-programming-aas"
      },
      {
       "name": "Computer Programming Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/computer-programming-diploma"
      },
      {
       "name": "Cybersecurity AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/cybersecurity-aas"
      },
      {
       "name": "Cybersecurity Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/cybersecurity-diploma"
      },
      {
       "name": "Cybersecurity Fundamentals TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/cybersecurity-tcc"
      },
      {
       "name": "Cybersecurity TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/copy-of-cybersecurity-tcc"
      },
      {
       "name": "Database Administrator TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/database-administrator-tcc"
      },
      {
       "name": "Database Specialist AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/database-specialist-aas"
      },
      {
       "name": "Database Specialist Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/database-specialist-diploma"
      },
      {
       "name": "Foundations of Computer Programming TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/foundations-of-computer-programing-tcc"
      },
      {
       "name": "Help Desk Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/help-desk-specialist-tcc"
      },
      {
       "name": "Home and Small Business Networking TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/home-and-small-business-networking"
      },
      {
       "name": "Information Technology Fundamentals TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/information-technology-fundamentals"
      },
      {
       "name": "Java Programmer TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/java-programmer-tcc"
      },
      {
       "name": "Linux/Unix System Administrator TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/linux-unix-system-administrator-tcc"
      },
      {
       "name": "Microsoft Network Administrator TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/microsoft-network-administrator-tcc"
      },
      {
       "name": "Network Support Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/network-support-specialist"
      },
      {
       "name": "Network Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/network-technician"
      },
      {
       "name": "Networking Specialist AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/networking-specialist-aas"
      },
      {
       "name": "Networking Specialist Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/networking-specialist-diploma"
      },
      {
       "name": "PC Repair and Network Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/computer-information-systems/pc-repair-and-network-technician-tcc"
      },
      {
       "name": "Advertising Layout Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/design-and-media-production-technology-film-photography-and-design/advertising-layout-specialist-tcc"
      },
      {
       "name": "Animation Technology TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/design-and-media-production-technology-film-photography-and-design/animation-technology-tcc"
      },
      {
       "name": "Camera Assistant TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/design-and-media-production-technology-film-photography-and-design/camera-assistant-tcc"
      },
      {
       "name": "Design and Media Production Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/design-and-media-production-technology-film-photography-and-design/design-and-media-production-specialist-tcc"
      },
      {
       "name": "Design and Media Production Technology AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/design-and-media-production-technology-film-photography-and-design/design-and-media-production-technology-aas"
      },
      {
       "name": "Design and Media Production Technology Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/design-and-media-production-technology-film-photography-and-design/design-and-media-production-technology-diploma"
      },
      {
       "name": "Digital Illustration Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/design-and-media-production-technology-film-photography-and-design/digital-illustration-specialist-tcc"
      },
      {
       "name": "Graphic Design and Prepress Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/design-and-media-production-technology-film-photography-and-design/graphic-design-and-prepress-technician-tcc"
      },
      {
       "name": "Motion Graphics Assistant TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/design-and-media-production-technology-film-photography-and-design/motion-graphics-assistant-tcc"
      },
      {
       "name": "Video and Film Editor TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/design-and-media-production-technology-film-photography-and-design/video-and-film-editing-tcc"
      },
      {
       "name": "Photography",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/photography"
      }
     ]
    },
    {
     "name": "North Georgia Technical College",
     "city": "Clarkesville",
     "site": "https://www.northgatech.edu/",
     "nearestCampus": "Clarkesville",
     "miles": 43,
     "logo": "img/logos/north-georgia.png",
     "programs": [
      {
       "name": "Cybersecurity Certificate",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Networking Specialist",
       "url": "https://northgatech.edu/academic-programs/"
      }
     ]
    },
    {
     "name": "West Georgia Technical College",
     "city": "Waco",
     "site": "https://www.westgatech.edu/",
     "nearestCampus": "Douglasville",
     "miles": 49,
     "logo": "img/logos/west-georgia.png",
     "programs": [
      {
       "name": "Computer Programming AAS Degree and Diploma",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Computer Support Specialist Diploma CS14",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Cybersecurity AAS Degree and Diploma",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Cyber Crime Specialist",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Cybersecurity Certificate",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Networking Specialist AAS Degree and Diploma",
       "url": "https://www.westgatech.edu/"
      }
     ]
    },
    {
     "name": "Georgia Northwestern Technical College",
     "city": "Rome",
     "site": "https://www.gntc.edu/",
     "nearestCampus": "Calhoun",
     "miles": 51,
     "logo": "img/logos/georgia-northwestern.png",
     "programs": [
      {
       "name": "Technical Studies (TS23) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Architectural and Engineering Drawing Technology (DT13) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Automation Engineering Technology (AET3) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Automation Technology (IS13) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Electrical Maintenance Technician (EM81) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Automotive Technology (AT23) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Aviation Maintenance Technology (AM43) Associate of Applied Science Degree",
       "url": "https://www.gntc.edu/programs/"
      }
     ]
    },
    {
     "name": "Southern Crescent Technical College",
     "city": "Griffin",
     "site": "https://www.sctech.edu/",
     "nearestCampus": "McDonough",
     "miles": 54,
     "logo": "img/logos/southern-crescent.png",
     "programs": [
      {
       "name": "Cybersecurity (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Networking Specialist (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Computer Hardware and Network Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Computer Programming (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Mobile App Developer (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Web Application Development (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Web Site Design/Development (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "https://www.sctech.edu/",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Social Media Developer (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Database Specialist (Diploma)",
       "url": "https://www.sctech.edu/"
      }
     ]
    },
    {
     "name": "Central Georgia Technical College",
     "city": "Warner Robins / Macon",
     "site": "https://www.centralgatech.edu/",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "logo": "img/logos/central-georgia.jpg",
     "programs": [
      {
       "name": "Computer Programming",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Computer Support Specialist",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Cybersecurity",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Information Technology Professional",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Networking Specialist",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Website Design/Development",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Information Technology Technical Certificates of Credit",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Design and Media Production (tech-adjacent, digital media/production tools)",
       "url": "https://www.centralgatech.edu/academics"
      }
     ]
    },
    {
     "name": "Augusta Technical College",
     "city": "Augusta",
     "site": "https://www.augustatech.edu/",
     "nearestCampus": "Thomson",
     "miles": 107,
     "logo": "img/logos/augusta.jpg",
     "logoFill": true,
     "programs": [
      {
       "name": "Accounting Cybersecurity, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/accounting-cybersecurity-associate-of-applied-science-degree"
      },
      {
       "name": "Cloud Computing and Solutions, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/cloud-computing-and-solutions-associate-of-applied-science-degree"
      },
      {
       "name": "Computer Programming, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/computer-programming-associate-of-applied-science-degree"
      },
      {
       "name": "Computer Programming, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/computer-programming-diploma"
      },
      {
       "name": "C++ Programmer, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/cprogrammer-technical-certificate-of-credit"
      },
      {
       "name": "C# Programmer, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/c-programmer-technical-certificate-of-credit"
      },
      {
       "name": "Data Analytics with AI Integration, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/data-analytics-with-al-integration-technical-certificate-of-credit"
      },
      {
       "name": "iOS App Development in Swift, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/ios-app-development-in-swift-technical-certificate-of-credit"
      },
      {
       "name": "Java Programmer, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/java-programmer-technical-certificate-of-credit"
      },
      {
       "name": "Junior Web Developer, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/junior-web-developer-technical-certificate-of-credit"
      },
      {
       "name": "PHP Programmer, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/php-programmer-technical-certificate-of-credit"
      },
      {
       "name": "Computer Support Specialist, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/computer-support-specialist-associate-of-applied-science-degree"
      },
      {
       "name": "Computer Support Specialist, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/computer-support-specialist-diploma"
      },
      {
       "name": "Help Desk Specialist, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/help-desk-specialist-technical-certificate-of-credit"
      },
      {
       "name": "PC Repair and Network Technician, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/pc-repair-and-network-technician-technical-certificate-of-credit"
      },
      {
       "name": "Cybersecurity, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/cybersecurity-associate-of-applied-science-degree"
      },
      {
       "name": "A+ Certification and Microsoft Client, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/a-certification-and-microsoft-client-technical-certificate-of-credit"
      },
      {
       "name": "Cisco Certified Cyber Ops Associate, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/cisco-certified-cyber-ops-associate"
      },
      {
       "name": "Cyber Crime Specialist, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/cyber-crime-specialist-technical-certificate-of-credit"
      },
      {
       "name": "Design and Media Production Technology, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/design-and-media-production-technology-associate-of-applied-science-degree"
      },
      {
       "name": "Design and Media Production Technology, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/design-and-media-production-technology-diploma"
      },
      {
       "name": "Advertising Layout Specialist, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/advertising-layout-specialist-technical-certificate-of-credit"
      },
      {
       "name": "Animated Short Film Production, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/animated-short-film-production"
      },
      {
       "name": "Design and Media Production Specialist, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/design-and-media-production-specialist-technical-certificate-of-credit"
      },
      {
       "name": "Digital Illustration Specialist, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/digital-illustration-specialist-technical-certificate-of-credit"
      },
      {
       "name": "Graphic Design and Prepress Technician, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/graphic-design-and-prepress-technician-technical-certificate-of-credit"
      },
      {
       "name": "Motion Graphics Assistant, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/motion-graphics-assistant-technical-certificate-of-credit"
      },
      {
       "name": "Photographer, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/photographer-technical-certificate-of-credit"
      },
      {
       "name": "Specialty Printing, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/specialty-printing-technical-certificate-of-credit"
      },
      {
       "name": "Networking Specialist, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/networking-specialist-associate-of-applied-science-degree"
      },
      {
       "name": "Networking Specialist, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/networking-specialist-diploma"
      },
      {
       "name": "Cisco Network Specialist, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/cisco-network-specialist-technical-certificate-of-credit"
      },
      {
       "name": "Microsoft Office Applications Professional, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/microsoft-office-applications-professional-technical-certificate-of-credit"
      }
     ]
    },
    {
     "name": "Oconee Fall Line Technical College",
     "city": "Sandersville / Dublin",
     "site": "https://www.oftc.edu/",
     "nearestCampus": "Sandersville",
     "miles": 114,
     "logo": "img/logos/oconee-fall-line.png",
     "programs": [
      {
       "name": "Advanced Cybersecurity Fundamentals certificate",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Networking Specialist",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Computer Support Specialist",
       "url": "https://oftc.edu/departments/"
      }
     ]
    },
    {
     "name": "Columbus Technical College",
     "city": "Columbus",
     "site": "https://www.columbustech.edu/",
     "nearestCampus": "Columbus",
     "miles": 129,
     "logo": "img/logos/columbus.png",
     "programs": [
      {
       "name": "Manufacturing Maintenance Technician TCC",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Auto Basic Maintenance and Detailing Technician TCC (ABM1)",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Electrical/Electronic Systems Technician TCC",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Engine Performance Technician TCC",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Business and Customer Service Technology TCC",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Business Technology Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Information Technology Professional Degree",
       "url": "https://www.columbustech.edu/programsofstudy/"
      }
     ]
    },
    {
     "name": "South Georgia Technical College",
     "city": "Americus",
     "site": "https://www.southgatech.edu/",
     "nearestCampus": "Americus",
     "miles": 149,
     "logo": "img/logos/south-georgia.png",
     "programs": [
      {
       "name": "Networking Specialist Degree",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Computer Support Specialist Degree",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Microsoft Network Administrator TCC",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Network Support Specialist TCC",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      }
     ]
    },
    {
     "name": "Southeastern Technical College",
     "city": "Vidalia",
     "site": "https://www.southeasterntech.edu/",
     "nearestCampus": "Swainsboro",
     "miles": 153,
     "logo": "img/logos/southeastern.png",
     "programs": [
      {
       "name": "Cybersecurity Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Cyber Crime Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Information Technology Professional Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Cisco Network Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Microsoft Network Administrator TCC",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "CompTIA A+ Certified Preparation",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      }
     ]
    },
    {
     "name": "Wiregrass Georgia Technical College",
     "city": "Valdosta",
     "site": "https://www.wiregrass.edu/",
     "nearestCampus": "Fitzgerald",
     "miles": 181,
     "logo": "img/logos/wiregrass.png",
     "programs": [
      {
       "name": "Computer Programming, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Computer Support Specialist, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Cybersecurity, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Design and Media Production Technology, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Design and Media Production Specialist, TCC",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Game Development, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Networking Specialist, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      }
     ]
    },
    {
     "name": "Albany Technical College",
     "city": "Albany",
     "site": "https://www.albanytech.edu/",
     "nearestCampus": "Albany",
     "miles": 183,
     "logo": "img/logos/albany.png",
     "programs": [
      {
       "name": "Computer Programming",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/information-technology/computer-programing"
      },
      {
       "name": "Computer Support Specialist",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/information-technology/support-services-cis"
      },
      {
       "name": "Cybersecurity",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/information-technology/cybersecurity"
      },
      {
       "name": "Design & Media Production Technology",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/public-services/design-and-media-producti"
      },
      {
       "name": "Networking Specialist",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/information-technology/networking"
      },
      {
       "name": "Information Technology Professional",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/information-technology/computer-information-syst"
      },
      {
       "name": "Video Game Design",
       "url": "https://www.albanytech.edu/college-catalog/current/programs/video-game-design-special"
      }
     ]
    },
    {
     "name": "Ogeechee Technical College",
     "city": "Statesboro",
     "site": "https://www.ogeecheetech.edu/",
     "nearestCampus": "Statesboro",
     "miles": 183,
     "logo": "img/logos/ogeechee.png",
     "programs": [
      {
       "name": "Information Technology Professional AAS Degree (ITP3)*",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "CompTIA A+ Certified Preparation Certificate (CA61)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Computer Security Specialist Technical Certificate (CS11)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Cyber Crime Specialist Certificate (CCR1)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Network Technician Certificate (NT41)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "iOS App Development in Swift Certificate (IAD1)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Cybersecurity Associate of Applied Science (AAS) Degree (CY13)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      }
     ]
    },
    {
     "name": "Coastal Pines Technical College",
     "city": "Waycross",
     "site": "https://www.coastalpines.edu/",
     "nearestCampus": "Hazlehurst",
     "miles": 185,
     "logo": "img/logos/coastal-pines.png",
     "logoBg": "#1f3e7c",
     "programs": [
      {
       "name": "Business Technology",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Cyber & Related",
       "url": "https://catalog.coastalpines.edu/classes"
      }
     ]
    },
    {
     "name": "Southern Regional Technical College",
     "city": "Thomasville",
     "site": "https://www.southernregional.edu/",
     "nearestCampus": "Tifton",
     "miles": 195,
     "logo": "img/logos/southern-regional.png",
     "programs": [
      {
       "name": "Cybersecurity, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Computer Support Specialist, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Networking Specialist, Diploma",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Cisco Network Specialist",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Microsoft Network Administrator TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Network Technician",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "PC Repair and Network Technician",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "iOS App Development in Swift",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      }
     ]
    },
    {
     "name": "Savannah Technical College",
     "city": "Savannah",
     "site": "https://www.savannahtech.edu/",
     "nearestCampus": "Rincon",
     "miles": 214,
     "logo": "img/logos/savannah.png",
     "programs": [
      {
       "name": "Computer Support Specialist Associate of Applied Science Degree CS23",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Cyber Forensics Technology Associate of Applied Science Degree CFT3",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Cybersecurity Associate of Applied Science Degree CY13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Information Technology Associate of Science Degree AF43",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Networking Specialist Associate of Applied Science Degree NS13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Computer Support Specialist Diploma CS14",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      }
     ]
    }
   ]
  },
  "pro": {
   "source": "TCSG professional services & HQ programs list",
   "note": "Program names link to each college's page; where a program had no working college link, it goes to the college's website. Distances are straight-line miles from the center of Forsyth County to each college's closest campus.",
   "colleges": [
    {
     "name": "Lanier Technical College",
     "city": "Gainesville",
     "site": "https://www.laniertech.edu/",
     "nearestCampus": "Cumming",
     "miles": 2,
     "logo": "img/logos/lanier.png",
     "programs": [
      {
       "name": "Accounting Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Business Management Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Supervisor/Management Specialist Certificate (SS31)",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Business Technology Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Executive Administrative Assistant Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Project Management Assistant Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Social Media Specialist Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Criminal Justice Technology Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Criminal Justice Specialist Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Emergency Management Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Fire Science Technology Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Fire & Emergency Services Occupation Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Firefighter/EMSP Diploma",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Interiors Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Early Childhood Care and Education Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Hair Designer Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Master Cosmetology Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Salon and Spa Support Specialist Certificate",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Culinary Arts Degree",
       "url": "https://www.laniertech.edu/programs/"
      },
      {
       "name": "Esthetician Certificate",
       "url": "https://www.laniertech.edu/programs/"
      }
     ]
    },
    {
     "name": "Gwinnett Technical College",
     "city": "Lawrenceville",
     "site": "https://www.gwinnetttech.edu/",
     "nearestCampus": "Alpharetta",
     "miles": 14,
     "logo": "img/logos/gwinnett.png",
     "logoBg": "#0a2c74",
     "programs": [
      {
       "name": "Accounting Technology, AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Accounting Diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Computerized Accounting Specialist Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Office Accounting Specialist Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Payroll Accounting Specialist Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Tax Preparation Specialist Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Business Management General Mgt. Human Resource Mgt. Logistics Mgt. and Operations Mgt., AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Business Management Diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Human Resource Management Specialist Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Logistics Management Specialist Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Management and Leadership Specialist Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Small Business Owner Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Business Technology, AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Human Resources Administrative Assistant Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Executive Administrative Assistant Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Project Management Assistant Certificate",
       "url": null
      },
      {
       "name": "Microsoft Office Applications Professional Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Culinary Arts Diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Baking and Pastry Specialist Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Prep Cook Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "GFA Film & Television Production",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "GFA Film & Television Post-Production",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Hotel Restaurant and Tourism Management, AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Event Coordinator Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Food and Beverage Director Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Travel Agency Operations Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "A.S. General Business",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Marketing Management: Entrepreneurship Professional Selling Social Media Marketing Sports Marketing, AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Call Center Insurance Marketing Representative Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Entrepreneurship Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Marketing Specialist Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Social Media Marketing Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Sports Management Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Small Business Marketing Manager Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Early Childhood Care and Education Diploma",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Child Development Specialist Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Early Childhood Care and Education Basics Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Advanced Child Development Specialist",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Barbering for Cosmetologists, Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Cosmetology for Licensure, Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Salon and Spa Support Specialist Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "A. S. Criminal Justice",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Criminal Justice Fundamentals Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Criminal Justice Technology, AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Advanced Criminal Justice Specialist Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Environmental Horticulture, AAS",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Floral Designer Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Landscape Installation Technician Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      },
      {
       "name": "Sustainable Urban Agriculture Technician Certificate",
       "url": "https://gwinnetttech.edu/programs/"
      }
     ]
    },
    {
     "name": "Chattahoochee Technical College",
     "city": "Marietta",
     "site": "https://www.chattahoocheetech.edu/",
     "nearestCampus": "Canton",
     "miles": 21,
     "logo": "img/logos/chattahoochee.png",
     "programs": [
      {
       "name": "Accounting",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Business Management",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Business Technology",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Criminal Justice Technology",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Marketing Management",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Paralegal Studies",
       "url": "https://www.chattahoocheetech.edu/"
      },
      {
       "name": "Supply Chain Management and Logistics",
       "url": "https://www.chattahoocheetech.edu/"
      }
     ]
    },
    {
     "name": "Georgia Piedmont Technical College",
     "city": "Clarkston",
     "site": "https://www.gptc.edu/",
     "nearestCampus": "Clarkston",
     "miles": 30,
     "logo": "img/logos/georgia-piedmont.png",
     "programs": [
      {
       "name": "3D Modeling and Rendering Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Cosmetology Diploma",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Cosmetology Instructor Training Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Advanced Carpentry Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Advanced Shielded Metal Arc Welder Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Air Conditioning Technology Diploma",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Animation Technology Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Apartment Maintenance Techncian TCC Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Auto Electrical/Electronic Systems Technician Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Automotive Climate Control Technician Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Automotive Fundamentals Diploma",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Carpentry Technology Diploma",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Commercial Refrigeration Associate of Applied Science Degree",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Computer Engineering Technology Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Crime Scene Investigation Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Criminal Justice Fundamentals Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Criminal Justice Technology Diploma",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Design and Media Production Technology Associate of Applied Science Degree",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Design and Media Production Technology Diploma",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Drafter’s Assistant Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Drafting Technology Associate of Applied Science Degree",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Electrical and Computer Engineering Technology Associate of Applied Science Degree",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Electrical Lineworker Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Film Production: Administrative Assistant I Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Forest Technician Assistant Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Industrial Systems Technology Associate of Applied Science Degree",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Logistics and Supply Chain Management Associate of Applied Science Degree",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Logistics Management Specialist Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Mechatronics Technology Diploma",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Mobile Electronics Technician Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Motion Graphics Assistant Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Natural Gas Technician",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Network Specialist Technical Certificate",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Precision Machining and Manufacturing Diploma",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      },
      {
       "name": "Recording Arts Technology Associate of Applied Science Degree",
       "url": "https://www.gptc.edu/?utm_source=google&utm_campaign=&utm_medium=cpc&utm_content=&utm_term=georgia%20piedmont&gad_source=1&gad_campaignid=24031195439&gbraid=0AAAAACU--fwt2oBlkY92aBB-RECsGDpje&gclid=CjwKCAjwtp7VBhBjEiwAJfpV-0DLn1PZu_RbHPEeoh_aqKUMcw44z7oB1CfGD1wKHJd0ssHzv_0_FxoCJgAQAvD_BwE"
      }
     ]
    },
    {
     "name": "Athens Technical College",
     "city": "Athens",
     "site": "https://www.athenstech.edu/",
     "nearestCampus": "Monroe",
     "miles": 38,
     "logo": "img/logos/athens.png",
     "programs": [
      {
       "name": "Accounting Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Baking and Pastry Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Barber II TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Barbering Assistant TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Barbering Fundamentals TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Barbering for Cosmetologists TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Catering Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Child Development Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Computerized Accounting Specialist",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Conservation Law Enforcement Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Consumer Economics Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Cosmetology for Licensure TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Criminal Justice Fundamentals TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Criminal Justice Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Criminal Justice Technology Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Criminal Justice Technology Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Culinary Arts Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Culinary Arts Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Culinary Nutrition Assistant TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Domestic and Family Violence TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "E-Commerce Marketer TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Early Childhood Care and Education Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Early Childhood Care and Education Basics TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Early Childhood Care and Education Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Entrepreneurship TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Esthetician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Event Coordinator TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Food Production Worker I TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Food and Beverage Director TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Front Office Manager TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Hair Designer TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Hospitality Customer Service Provider TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Hospitality Industry Human Resources Assistant TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Hospitality Operations Associate TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Hotel Management Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Hotel, Restaurant, and Tourism Management Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Hotel, Restaurant, and Tourism Management Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Human Resource Management Specialist",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Interior Design Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Interior Design Color Consultant TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Interior Design Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Interior Design Sales Consultant TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Interiors Specifier TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Interiors Technology TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Kitchen and Bath Designer TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Management and Leadership TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Marketing Management Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Marketing Management Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Master Barber TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Office Accounting Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Paralegal Studies Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Paralegal Studies Post Baccalaureate TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Payroll Accounting Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Prep Cook TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Regulatory Compliance Technician TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Restaurant Manager TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Retail Merchandise Manager TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Salon and Spa Support Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Small Business Marketing Manager TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Social Media Marketing TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Social Work Assistant Associate Degree",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Social Work Assistant Diploma",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Technical Specialist TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      },
      {
       "name": "Travel and Tourism Associate TCC",
       "url": "https://athenstech.smartcatalogiq.com/2026-2027-catalog-with-current-changes/catalog"
      }
     ]
    },
    {
     "name": "Atlanta Technical College",
     "city": "Atlanta",
     "site": "https://atlantatech.edu/",
     "nearestCampus": "Atlanta",
     "miles": 39,
     "logo": "img/logos/atlanta.png",
     "programs": [
      {
       "name": "Accounting",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/accounting"
      },
      {
       "name": "Barber II TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/barbering/barber-ii-tcc"
      },
      {
       "name": "Barbering Assistant TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/barbering/copy-of-copy-of-barbering-for-cosmetologists-tcc"
      },
      {
       "name": "Barbering Instructor Training TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/barbering/copy-of-barbering-for-cosmetologists-tcc"
      },
      {
       "name": "Barbering for Cosmetologists TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/barbering/barbering-for-cosmetologists-tcc"
      },
      {
       "name": "Master Barber TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/barbering/master-barber-tcc"
      },
      {
       "name": "Business Management AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-management/business-management-aas"
      },
      {
       "name": "Business Management Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-management/business-management-diploma"
      },
      {
       "name": "Human Resource Management Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-management/human-resource-management-specialist-tcc"
      },
      {
       "name": "Organization Leadership Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-management/organization-leadership-specialist"
      },
      {
       "name": "Service Supervision Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-management/service-supervision-specialist"
      },
      {
       "name": "Administrative Support Assistant TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-technology/administrative-support-assistant-tcc"
      },
      {
       "name": "Assistant Office Manager TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-technology/assistant-office-manager-tcc"
      },
      {
       "name": "Business Analytics TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-technology/business-analytics-tcc"
      },
      {
       "name": "Business Technology AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-technology/business-technology-aas"
      },
      {
       "name": "Business Technology Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-technology/business-technology-diploma"
      },
      {
       "name": "Executive Administrative Assistant TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-technology/executive-administrative-assistant-tcc"
      },
      {
       "name": "Human Resources Administrative Assistant TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-technology/human-resources-administrative-assistant-tcc"
      },
      {
       "name": "Social Media Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/business-technology/social-media-specialist-tcc"
      },
      {
       "name": "Cosmetology Instructor Training TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/cosmetology/copy-of-shampoo-technician-tcc"
      },
      {
       "name": "Cosmetology for Licensure TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/cosmetology/cosmetology-for-licensure-tcc"
      },
      {
       "name": "Esthetician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/cosmetology/esthetician-tcc"
      },
      {
       "name": "Hair Designer TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/cosmetology/hair-designer-tcc"
      },
      {
       "name": "Nail Technician TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/cosmetology/nail-technician-tcc"
      },
      {
       "name": "Salon and Spa Support Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/cosmetology/salon-and-spa-support-specialist-tcc"
      },
      {
       "name": "Criminal Investigation Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/criminal-justice-technology/criminal-investigation-specialist-tcc"
      },
      {
       "name": "Criminal Justice Fundamentals TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/criminal-justice-technology/criminal-justice-fundamentals"
      },
      {
       "name": "Criminal Justice Technology AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/criminal-justice-technology/criminal-justice-technology-aas"
      },
      {
       "name": "Criminal Justice Technology Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/criminal-justice-technology/criminal-justice-technology-diploma"
      },
      {
       "name": "Criminal Justice Technology Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/criminal-justice-technology/criminal-justice-technology-specialist-tcc"
      },
      {
       "name": "Homeland Security TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/criminal-justice-technology/homeland-security-tcc"
      },
      {
       "name": "Culinary Arts AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/culinary-arts/culinary-arts-aas"
      },
      {
       "name": "Culinary Arts Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/culinary-arts/culinary-arts-diploma"
      },
      {
       "name": "Culinary Nutrition Assistant TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/culinary-arts/culinary-nutrition-assistant-tcc"
      },
      {
       "name": "Food Production Worker I TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/culinary-arts/food-production-worker-i-tcc"
      },
      {
       "name": "Prep Cook TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/culinary-arts/prep-cook-tcc"
      },
      {
       "name": "Early Childhood Care and Education AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/early-childhood-care-and-education/early-childhood-care-and-education-aas"
      },
      {
       "name": "Early Childhood Care and Education Basics TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/early-childhood-care-and-education/early-childhood-care-and-education-basics"
      },
      {
       "name": "Early Childhood Care and Education Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/early-childhood-care-and-education/early-childhood-care-and-education-diploma"
      },
      {
       "name": "Early Childhood Exceptionalities TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/early-childhood-care-and-education/early-childhood-exceptionalities-tcc"
      },
      {
       "name": "Early Childhood Program Administration TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/early-childhood-care-and-education/early-childhood-program-administration-tcc"
      },
      {
       "name": "Infant/Toddler Child Care Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/early-childhood-care-and-education/infant-toddler-child-care-specialist-tcc"
      },
      {
       "name": "Fire Science Technology",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/fire-science-technology"
      },
      {
       "name": "Event Coordinator TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/hotel-restaurant-tourism-management/event-coordinator-tcc"
      },
      {
       "name": "Food and Beverage Director TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/hotel-restaurant-tourism-management/food-and-beverage-director-tcc"
      },
      {
       "name": "Front Office Manager TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/hotel-restaurant-tourism-management/front-office-manager-tcc"
      },
      {
       "name": "Hospitality Industry Human Resources Assistant TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/hotel-restaurant-tourism-management/copy-of-travel-agency-operations-specialist-tcc"
      },
      {
       "name": "Hotel Management Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/hotel-restaurant-tourism-management/hotel-management-specialist-tcc"
      },
      {
       "name": "Hotel/Restaurant/Tourism Management AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/hotel-restaurant-tourism-management/hotel-restaurant-tourism-management-aas"
      },
      {
       "name": "Hotel/Restaurant/Tourism Management Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/hotel-restaurant-tourism-management/hotel-restaurant-tourism-management-diploma"
      },
      {
       "name": "Restaurant Manager TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/hotel-restaurant-tourism-management/restaurant-manager-tcc"
      },
      {
       "name": "Travel Agency Operations Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/hotel-restaurant-tourism-management/travel-agency-operations-specialist-tcc"
      },
      {
       "name": "Certified Customer Service Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/marketing-management/certified-customer-service-specialist-tcc"
      },
      {
       "name": "Entrepreneurship TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/marketing-management/entrepreneurship-tcc"
      },
      {
       "name": "Marketing Management AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/marketing-management/marketing-management-aas"
      },
      {
       "name": "Marketing Management Diploma",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/marketing-management/marketing-management-diploma"
      },
      {
       "name": "Marketing Specialist TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/marketing-management/marketing-specialist-tcc"
      },
      {
       "name": "Sales Professional TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/marketing-management/sales-professional"
      },
      {
       "name": "Small Business Marketing Manager TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/marketing-management/small-business-marketing-manager-tcc"
      },
      {
       "name": "Small Business Ownership TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/marketing-management/small-business-ownership"
      },
      {
       "name": "Sports Management TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/marketing-management/copy-of-entrepreneurship-tcc"
      },
      {
       "name": "Paralegal Studies AAS",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/legal-studies/legal-studies-aas"
      },
      {
       "name": "Paralegal Studies Professional TCC",
       "url": "https://atlantatech.smartcatalogiq.com/en/2026-2027/college-catalog/programs-of-study/legal-studies/legal-studies-professional-tcc"
      }
     ]
    },
    {
     "name": "North Georgia Technical College",
     "city": "Clarkesville",
     "site": "https://www.northgatech.edu/",
     "nearestCampus": "Clarkesville",
     "miles": 43,
     "logo": "img/logos/north-georgia.png",
     "programs": [
      {
       "name": "Accounting and Business Degree",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Criminal Justice Degree",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Social Work Assistant (SW23) Degree",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Early Childhood Degree",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Funeral Service Degree",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Culinary Diploma",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Cosmetology Certificate",
       "url": "https://northgatech.edu/academic-programs/"
      },
      {
       "name": "Photography Certificate",
       "url": "https://northgatech.edu/academic-programs/"
      }
     ]
    },
    {
     "name": "West Georgia Technical College",
     "city": "Waco",
     "site": "https://www.westgatech.edu/",
     "nearestCampus": "Douglasville",
     "miles": 49,
     "logo": "img/logos/west-georgia.png",
     "programs": [
      {
       "name": "AS in General Studies - Criminal Justice Specializationopens",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Criminal Justice Technology AAS Degree (CJT3)",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Criminal Justice Diploma",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Fire Science Technology AAS Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Culinary Arts AAS Degree (CA43)",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Baking and Pastry Specialist",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Master Cosmetology",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Esthetician Certificate",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Hair Designer Certificate",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Hotel, Restaurant, Tourism Management AAS Degree",
       "url": "https://www.westgatech.edu/"
      },
      {
       "name": "Event Coordinator",
       "url": "https://www.westgatech.edu/"
      }
     ]
    },
    {
     "name": "Georgia Northwestern Technical College",
     "city": "Rome",
     "site": "https://www.gntc.edu/",
     "nearestCampus": "Calhoun",
     "miles": 51,
     "logo": "img/logos/georgia-northwestern.png",
     "programs": [
      {
       "name": "Accounting (AC13) DegreeC",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Payroll Accounting Specialist (PA61) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Tax Preparation Specialist (TPS1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Applied Technical Management (AS33)",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Business Management (MD13) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Computer Support Specialist (CS23) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Cybersecurity (IS23) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Networking Specialist (NS13) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Website Design/Development (IS53) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Computer Support Specialist (CS14) Diploma",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "CISCO Network Specialist (CN71) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Computer Forensics and Security Specialist (CF51) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Human Resource Management Specialist (HRM1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Operations Management Specialist (OM11) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Small Business Management Specialist (SB41) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Supervisor/Management Specialist (SS31) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Master Cosmetology (CGL1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Hair Designer (HD21) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Nail Technician (NT11) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Salon and Spa Support Specialist (ST11) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Business Healthcare Technology (BHT3) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Healthcare Billing and Coding Specialist (HBC1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Healthcare Informatics Specialist (HIS1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Healthcare Practice Manager (HPM1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Healthcare Reimbursement and Compliance Specialist (HRA1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Medical Coding (MC41) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Human Resources Administrative Assistant (HR11) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Project Management Assistant (PM71) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Social Media Specialist (SMS1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Marketing (MM13) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Certified Customer Service Specialist (CC81) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Entrepreneurship (EN11) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Marketing Specialist (MS21) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Supply Chain Management and Logistics (SC33) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Logistics Management Specialist (LM21) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Technical Management Specialist (TMS1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Technical Specialist (TC31) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Criminal Justice Technology (CJT3) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Crime Scene Investigation (CB71) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Criminal Justice Specialist (CJ21) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Culinary Arts (CA43) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Food Production Worker I (FPW1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Prep Cook (PC51) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Early Childhood Care and Education (EC13) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Child Development Specialist (CD61) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "School Age and Youth Care (SA21) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Infant/Toddler Child Care Specialist (IC31) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Fire Science Technology (FS13) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Fire Officer I (FF31) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Fire Officer II (FF51) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Advanced Law Enforcement (AL31) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Social Work Assistant (SW23) Degree",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Addictions Specialist (AS41) Certificate",
       "url": "https://www.gntc.edu/programs/"
      },
      {
       "name": "Domestic and Family Violence Specialist (DVP1) Certificate",
       "url": "https://www.gntc.edu/programs/"
      }
     ]
    },
    {
     "name": "Southern Crescent Technical College",
     "city": "Griffin",
     "site": "https://www.sctech.edu/",
     "nearestCampus": "McDonough",
     "miles": 54,
     "logo": "img/logos/southern-crescent.png",
     "programs": [
      {
       "name": "Accounting (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Accounting Fundamentals (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Computerized Accounting Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Office Accounting Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Payroll Accounting Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Tax Preparation Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Business Management (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Business Technology (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Administrative Support Assistant (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Microsoft Office Applications Professional (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Human Resource Management Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Organizational Leadership Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Supervisory/Management Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Entrepreneur Management (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Small Business Management Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Small Business Owner (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Logistics and Supply Chain Management (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Logistics Management Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Logistics Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Paralegal Studies (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Paralegal Studies Post-Baccalaureate Certificate (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Legal Administrative Assistant (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Criminal Justice Technology (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Criminal Justice Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Legal Issues for Criminal Justice (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Forensic Science Technology (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Fire and Emergency Services Occupation (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Fire Science Technology (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Fire Service Professional (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Firefighter I (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Firefighter II (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Fire Officer I (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Fire Officer II (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Early Childhood Care/Education (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Early Childhood Program Administration (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Film Technology (AAS)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Film Production, Hair and Make-up Technician (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Film Production, Electrical/Lighting Technician I (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Film Production, On-Set Production Assistant I (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Culinary Arts (Diploma)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Catering Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Prep Cook (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Master Cosmetology (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Hair Designer (TCC)",
       "url": "https://www.sctech.edu/"
      },
      {
       "name": "Salon and Spa Support Specialist (TCC)",
       "url": "https://www.sctech.edu/"
      }
     ]
    },
    {
     "name": "Central Georgia Technical College",
     "city": "Warner Robins / Macon",
     "site": "https://www.centralgatech.edu/",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "logo": "img/logos/central-georgia.jpg",
     "programs": [
      {
       "name": "AAS - Applied Technical Management",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Accounting",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Banking and Finance",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Business Healthcare Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Business Management",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Business Technology",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Logistics Management",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Marketing Management",
       "url": "https://www.centralgatech.edu/academics"
      },
      {
       "name": "Sports and Fitness Management",
       "url": "https://www.centralgatech.edu/academics"
      }
     ]
    },
    {
     "name": "Augusta Technical College",
     "city": "Augusta",
     "site": "https://www.augustatech.edu/",
     "nearestCampus": "Thomson",
     "miles": 107,
     "logo": "img/logos/augusta.jpg",
     "logoFill": true,
     "programs": [
      {
       "name": "Accounting, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/accounting-associate-of-applied-science-degree"
      },
      {
       "name": "Accounting, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/accounting-diploma"
      },
      {
       "name": "Computerized Accounting Specialist, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/computerized-accounting-specialist-technical-certificate-of-credit"
      },
      {
       "name": "Payroll Accounting Specialist, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/payroll-accounting-specialist-technical-certificate-of-credit"
      },
      {
       "name": "Applied Technical Management, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/applied-technical-management-associate-of-applied-science-degree"
      },
      {
       "name": "Business Administration, AS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/business-administration-associate-of-science-degree"
      },
      {
       "name": "Business Healthcare Technology, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/business-healthcare-technology-associate-of-applied-science-degree"
      },
      {
       "name": "Business Healthcare Technology, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/business-healthcare-technology-diploma"
      },
      {
       "name": "Healthcare Billing and Reimbursement Assistant, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/healthcare-billing-and-reimbursement-assistant-technical-certificate-of-credit"
      },
      {
       "name": "Healthcare Office Assistant, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/healthcare-office-assistant-technical-certificate-of-credit"
      },
      {
       "name": "Business Management, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/business-management-associate-of-applied-science-degree"
      },
      {
       "name": "Business Management, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/business-management-diploma"
      },
      {
       "name": "Supervisor/Management Specialist, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/supervisor-management-specialist-technical-certificate-of-credit"
      },
      {
       "name": "Business Technology, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/business-technology-associate-of-applied-science-degree"
      },
      {
       "name": "Business Technology, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/business-technology-diploma"
      },
      {
       "name": "Administrative Support Assistant, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/administrative-support-assistant-technical-certificate-of-credit"
      },
      {
       "name": "Assistant Office Manager, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/assistant-office-manager-technical-certificate-of-credit"
      },
      {
       "name": "Executive Administrative Assistant, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/executive-administrative-assistant-technical-certificate-of-credit"
      },
      {
       "name": "Human Resources Administrative Assistant, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/human-resources-administrative-assistant-technical-certificate-of-credit"
      },
      {
       "name": "Project Management Assistant, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/project-management-assistant-technical-certificate-of-credit"
      },
      {
       "name": "Social Media Specialist, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/social-media-specialist-technical-certificate-of-credit"
      },
      {
       "name": "Marketing Management, AAS",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/marketing-management-associate-of-applied-science-degree"
      },
      {
       "name": "Marketing Management, Diploma",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/marketing-management-diploma"
      },
      {
       "name": "Entrepreneurship, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/entrepreneurship-technical-certificate-of-credit"
      },
      {
       "name": "Social Media Marketing, TCC",
       "url": "https://augustatech.smartcatalogiq.com/en/2024-2025/2024-2025-academic-catalog/programs-of-study/school-of-business-cyber-and-design/social-media-marketing-technical-certificate-of-credit"
      }
     ]
    },
    {
     "name": "Oconee Fall Line Technical College",
     "city": "Sandersville / Dublin",
     "site": "https://www.oftc.edu/",
     "nearestCampus": "Sandersville",
     "miles": 114,
     "logo": "img/logos/oconee-fall-line.png",
     "programs": [
      {
       "name": "Accounting AAS Degree",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Business Management",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Administrative Support Assistant Certificate",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Criminal Justice Technology",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Associate of Science in Education",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Construction Management",
       "url": "https://oftc.edu/departments/"
      },
      {
       "name": "Cosmetology",
       "url": "https://oftc.edu/departments/"
      }
     ]
    },
    {
     "name": "Columbus Technical College",
     "city": "Columbus",
     "site": "https://www.columbustech.edu/",
     "nearestCampus": "Columbus",
     "miles": 129,
     "logo": "img/logos/columbus.png",
     "programs": [
      {
       "name": "Air Conditioning Technology, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Air Conditioning Electrical Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automovtive Technology",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Fundamentals",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Auto Basic Maintenance and Detailing Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Automatic Transmission Technician Specialist",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Brake Technician Specialist",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automotive Electrical/Electronic Systems Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Electric Vehicle Professional",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Hybrid Electric Vehicle Repair Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Barbering Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Electrical Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Carpentry",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Certified Construction Worker",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Construction Career Launch Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Industrial Construction I",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Site Layouts/Footings/Foundations, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Civil Engineering Technology Degree",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Cosmetology, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Culinary Arts, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Culinary Nutrition Assistant",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Culinary Baking and Pastry Arts Degree",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Baking and Pastry Specialist",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Diesel Equipment Technology",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Diesel Electrical Electronic Systems Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Heavy Diesel Service Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Advanced CAD Technician",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Engineering Technology, Associate of Applied Science",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Automation Technology, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Basic Manufacturing AC Circuits Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Industrial Electrician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Industrial Motor Control Technician, Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Robotic Technician Certificate",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Precision Machining and Manufacturing",
       "url": "https://www.columbustech.edu/programsofstudy/"
      },
      {
       "name": "Welding and Joining Technology, Diploma",
       "url": "https://www.columbustech.edu/programsofstudy/"
      }
     ]
    },
    {
     "name": "South Georgia Technical College",
     "city": "Americus",
     "site": "https://www.southgatech.edu/",
     "nearestCampus": "Americus",
     "miles": 149,
     "logo": "img/logos/south-georgia.png",
     "programs": [
      {
       "name": "Accounting Degree",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Computerized Accounting Specialist",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Office Accounting Specialist",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Payroll Accounting Specialist",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Business Technology Degree",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Business Technology Diploma",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Administrative Support Assistant",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Data Entry Clerk",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Supervisor/Management Specialist",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Certified Customer Service Specialist (CC81) Certificate",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Microsoft Office Application Professional",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Marketing Management Degree",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Marketing Specialist",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Small Business Marketing Manager Certificate",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Sales Professional",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Retail Merchandise Manager",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Criminal Justice Tech Degree",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Crime Scene Fundamentals Certificate (CZ31)",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Basic Law Enforcement",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Fire Science Technology",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Firefighter I",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Firefighter II",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Early Childhood Care & Education Degree",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Child Development Specialist",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Culinary Arts Degree",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Catering Specialist",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Food and Beverage Director Certificate",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Food Production Worker",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Restaurant Operations Specialist",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Sports and Fitness Management Degree",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Cosmetology Instructor Training Technical Certificate",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      },
      {
       "name": "Nail Technician",
       "url": "https://www.southgatech.edu/college-catalog/current/departments"
      }
     ]
    },
    {
     "name": "Southeastern Technical College",
     "city": "Vidalia",
     "site": "https://www.southeasterntech.edu/",
     "nearestCampus": "Swainsboro",
     "miles": 153,
     "logo": "img/logos/southeastern.png",
     "programs": [
      {
       "name": "Accounting Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Accounting Fundamentals",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Accounting Clerk Assistant",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Computerized Accounting Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Office Accounting Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Payroll Accounting Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Business Management Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Business Technology Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Business Technology Diploma",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Administrative Support Assistant",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Human Resource Management Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Management & Leadership Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Supervisor/Management Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Service Sector Management Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Small Business Management Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Small Business Development Basics",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Healthcare Management Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Business Healthcare Technology Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Healthcare Billing & Reimbursement Assistant",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Healthcare Office Assistant",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Criminal Justice Technology Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Early Childhood Care & Education Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Associate of Science in Education Degree",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      },
      {
       "name": "Master Cosmetology, Hair Designer, Salon & Spa Support Specialist",
       "url": "https://catalog.southeasterntech.edu/college-catalog/current/programs"
      }
     ]
    },
    {
     "name": "Wiregrass Georgia Technical College",
     "city": "Valdosta",
     "site": "https://www.wiregrass.edu/",
     "nearestCampus": "Fitzgerald",
     "miles": 181,
     "logo": "img/logos/wiregrass.png",
     "programs": [
      {
       "name": "Hair Designer, TCC",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Criminal Justice Technology, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Criminal Justice, AS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Culinary Arts, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Early Childhood Care/Education, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Advanced Child Development Specialist, TCC",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Education, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Esthetician, TCC",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Accounting, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "General Business, AS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Business Management, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      },
      {
       "name": "Business Technology, AAS Degree",
       "url": "https://www.wiregrass.edu/course-catalog/current/programs"
      }
     ]
    },
    {
     "name": "Albany Technical College",
     "city": "Albany",
     "site": "https://www.albanytech.edu/",
     "nearestCampus": "Albany",
     "miles": 183,
     "logo": "img/logos/albany.png",
     "programs": [
      {
       "name": "Accounting",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/business/accounting"
      },
      {
       "name": "Business Healthcare Technology",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/business/technology"
      },
      {
       "name": "Business Logistics Management",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/logistics-operations/logistics"
      },
      {
       "name": "Business Management",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/business/business-management"
      },
      {
       "name": "Ecommerce",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/business/e-commerce"
      },
      {
       "name": "Hotel/Restaurant/Tourism Management",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/business/hospitality-management"
      },
      {
       "name": "Marketing Management",
       "url": "https://www.albanytech.edu/college-catalog/current/colleges/business/marketing-management"
      },
      {
       "name": "Quality Assurance Six Sigma Green & Black Belt",
       "url": "https://www.albanytech.edu/continuing-education/lean-six-sigma"
      }
     ]
    },
    {
     "name": "Ogeechee Technical College",
     "city": "Statesboro",
     "site": "https://www.ogeecheetech.edu/",
     "nearestCampus": "Statesboro",
     "miles": 183,
     "logo": "img/logos/ogeechee.png",
     "programs": [
      {
       "name": "Accounting Diploma (AC12)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Accounting AAS Degree (AC13)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Computerized Accounting Specialist Certificate (CAY1)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Office Accounting Specialist Certificate (OA31)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Payroll Accounting Specialist Certificate (PA61)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Business Management Diploma (MD12)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Business Management AAS Degree (MD13)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Human Resource Management Specialist Certificate (HRM1)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Management and Leadership Specialist Certificate (MAL1)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Supervisor/Management Specialist Certificate (SS31)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Business Technology AAS Degree (BT23)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Business Healthcare Technology Diploma (BTH2)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Administrative Support Assistant Certificate (AS81)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Healthcare Billing and Reimbursement Assistant Certificate(HBA1)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Logistics Management AS Degree (LM13)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Criminal Justice Technology AAS Degree (CJT3)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Crime Scene Fundamentals Certificate (CZ31)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Criminal Justice Specialist Certificate (CJ21)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Early Childhood Care and Education AAS Degree (EC13)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Early Childhood Care and Education Basics Certificate (EC31)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Culinary Arts AAS Degree (CA43)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Baking & Pastry Specialist Certificate (BA51)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Culinary Nutrition Assistant Certificate (CNB1)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Master Cosmetology (CGL1)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "GFA Film & Television Production (GF21)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "GFA Film & Television Post Production (GF31)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Construction Management Technology AAS Degree (CMT3)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      },
      {
       "name": "Agribusiness AAS Degree (AG13)",
       "url": "https://www.ogeecheetech.edu/academics/academic-programs"
      }
     ]
    },
    {
     "name": "Coastal Pines Technical College",
     "city": "Waycross",
     "site": "https://www.coastalpines.edu/",
     "nearestCampus": "Hazlehurst",
     "miles": 185,
     "logo": "img/logos/coastal-pines.png",
     "logoBg": "#1f3e7c",
     "programs": [
      {
       "name": "Accounting",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Criminal Justice",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Early Childhood Care Education",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Education",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "General Business",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Legal Studies",
       "url": "https://catalog.coastalpines.edu/classes"
      },
      {
       "name": "Marketing",
       "url": "https://catalog.coastalpines.edu/classes"
      }
     ]
    },
    {
     "name": "Southern Regional Technical College",
     "city": "Thomasville",
     "site": "https://www.southernregional.edu/",
     "nearestCampus": "Tifton",
     "miles": 195,
     "logo": "img/logos/southern-regional.png",
     "programs": [
      {
       "name": "Early Childhood Care and Education, Diploma",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Early Childhood Care and Education Basics, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Child Development Specialist, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Advanced Child Development Specialist, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Early Childhood Exceptionalities, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Criminal Justice, AS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Criminal Justice Technology, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Crime Scene Investigation Technology, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Criminal Justice Specialist, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Introduction to Criminal Justice, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Crime Scene Fundamentals, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Cyber Crime Specialist, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Basic Jail/Detention Officer, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Master Cosmetology, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Hair Designer, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Salon and Spa Support Specialist, TCC",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      },
      {
       "name": "Land, Forest, Wildlife Management, AAS",
       "url": "https://southernregional.edu/college-catalog/current/programs"
      }
     ]
    },
    {
     "name": "Savannah Technical College",
     "city": "Savannah",
     "site": "https://www.savannahtech.edu/",
     "nearestCampus": "Rincon",
     "miles": 214,
     "logo": "img/logos/savannah.png",
     "programs": [
      {
       "name": "Accounting Associate of Applied Science Degree AC13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Accounting Diploma AC12",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Business Management Associate of Applied Science Degree MD13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Management and Leadership Specialist Technical Certificate of Credit MAL1",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Business Technology Associate of Applied Science Degree BA23",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Medical Front Office Assistant Technical Certificate of Credit MF21",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Marketing Management Associate of Applied Science Degree MM13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Logistics and Supply Chain Management Associate of Applied Science Degree LAS3",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Hotel, Restaurant and Tourism Management Associate of Applied Science Degree HM13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Legal Studies Associate of Applied Science Degree PS13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Criminal Justice Associate of Science Degree CJ13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Criminal Justice Technology Diploma CJT2",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Basic Law Enforcement Technical Certificate of Credit Bl11",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Early Childhood Care/Education Associate of Applied Science Degree EC13",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Film and TV Production Scenic Technician I Technical Certificate of Credit F121",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      },
      {
       "name": "Certified Customer Service Technical Certificate of Credit CC81",
       "url": "https://www.savannahtech.edu/academics/all-programs/"
      }
     ]
    }
   ]
  }
 },
 "usgPrograms": {
  "health": {
   "source": "Georgia college and university healthcare programs list",
   "note": "Program names are links to each school's website; check there for current details. Distances are straight-line miles from the center of Forsyth County to each school's closest campus.",
   "groups": {
    "usg": "University System of Georgia",
    "private": "Private colleges & universities in Georgia"
   },
   "colleges": [
    {
     "name": "University of North Georgia",
     "programs": [
      {
       "name": "Clinical Health Sciences Pathway",
       "url": null
      },
      {
       "name": "Family Nurse Practitioner (MSN)",
       "url": null
      },
      {
       "name": "Family Nurse Practitioner Post-Master’s Certificate",
       "url": null
      },
      {
       "name": "Health Informatics and Administration (B.S.)",
       "url": null
      },
      {
       "name": "Health Informatics and Administration Pathway",
       "url": null
      },
      {
       "name": "Kinesiology (M.S.)",
       "url": null
      },
      {
       "name": "Kinesiology Major with a Health & Fitness Concentration (B.S.)",
       "url": null
      },
      {
       "name": "Kinesiology Pathway",
       "url": null
      },
      {
       "name": "Nursing (BSN)",
       "url": null
      },
      {
       "name": "Nursing Education (MSN)",
       "url": null
      },
      {
       "name": "Nursing Education Post-Master’s Certificate",
       "url": null
      },
      {
       "name": "Nursing Practice (DNP)",
       "url": null
      },
      {
       "name": "Physical Therapy (DPT)",
       "url": null
      },
      {
       "name": "Applied Gerontology (NEX)",
       "url": null
      },
      {
       "name": "Gerontology Graduate Certificate",
       "url": null
      },
      {
       "name": "Neuroscience Minor",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://ung.edu",
     "nearestCampus": "Cumming",
     "miles": 2,
     "logo": "img/logos/ung.png",
     "logoFill": true
    },
    {
     "name": "Georgia State University",
     "programs": [
      {
       "name": "Exercise Science (B.S.)",
       "url": null
      },
      {
       "name": "Gerontology (B.I.S.)",
       "url": null
      },
      {
       "name": "Health Informatics (B.I.S.)",
       "url": null
      },
      {
       "name": "Health Sciences: Rehabilitation Sciences (B.I.S.)",
       "url": null
      },
      {
       "name": "Nursing (B.S.N.)",
       "url": null
      },
      {
       "name": "Nursing (LPN to BSN)",
       "url": null
      },
      {
       "name": "Nursing (RN to BSN)",
       "url": null
      },
      {
       "name": "Nutrition (B.S.)",
       "url": null
      },
      {
       "name": "Public Health — Health Policy and Behavioral Sciences (B.S.)",
       "url": null
      },
      {
       "name": "Public Health — Population Health Sciences (B.S.)",
       "url": null
      },
      {
       "name": "Respiratory Therapy (B.S.)",
       "url": null
      },
      {
       "name": "Speech, Language, and Hearing Sciences (B.I.S.)",
       "url": null
      },
      {
       "name": "Audiology Assistant (Certificate)",
       "url": null
      },
      {
       "name": "Gerontology (Certificate)",
       "url": null
      },
      {
       "name": "Personal Training and Entrepreneurship (Certificate)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.gsu.edu",
     "nearestCampus": "Alpharetta",
     "miles": 14,
     "short": "GSU",
     "logo": "img/logos/georgia-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_State_University_Logo.svg"
    },
    {
     "name": "Georgia Gwinnett College",
     "programs": [
      {
       "name": "Nursing (B.S.)",
       "url": null
      },
      {
       "name": "Health Science (B.S.)",
       "url": null
      },
      {
       "name": "Exercise Science (B.S.; Minor)",
       "url": null
      },
      {
       "name": "Nutrition (Minor)",
       "url": null
      },
      {
       "name": "Human Services (B.S.)",
       "url": null
      },
      {
       "name": "Psychology (B.S.)",
       "url": null
      },
      {
       "name": "Social Work (Minor)",
       "url": null
      },
      {
       "name": "Gerontology (Certificate)",
       "url": null
      },
      {
       "name": "Clinical Laboratory Science",
       "url": null
      },
      {
       "name": "Pharmacy",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.ggc.edu",
     "nearestCampus": "Lawrenceville",
     "miles": 18,
     "logo": "img/logos/georgia-gwinnett-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Georgia_Gwinnett_College_logo.png"
    },
    {
     "name": "Kennesaw State University",
     "programs": [
      {
       "name": "Nursing (BS)",
       "url": null
      },
      {
       "name": "Public Health (BS)",
       "url": null
      },
      {
       "name": "Integrated Health Science (BS)",
       "url": null
      },
      {
       "name": "Exercise Science (BS)",
       "url": null
      },
      {
       "name": "Health and Physical Activity Leadership (BS)",
       "url": null
      },
      {
       "name": "Psychology (BS)",
       "url": null
      },
      {
       "name": "Nursing – Family Nurse Practitioner (MSN)",
       "url": null
      },
      {
       "name": "Nursing – Leadership (MSN)",
       "url": null
      },
      {
       "name": "Healthcare Management and Informatics (MS)",
       "url": null
      },
      {
       "name": "Prosthetics and Orthotics (MS)",
       "url": null
      },
      {
       "name": "Exercise Science (MS)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.kennesaw.edu",
     "nearestCampus": "Kennesaw",
     "miles": 29,
     "logo": "img/logos/kennesaw-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Kennesaw_State_University.svg"
    },
    {
     "name": "Georgia Highlands College",
     "programs": [
      {
       "name": "Nursing (Traditional B.S.N.)",
       "url": null
      },
      {
       "name": "Nursing (RN to B.S.N. Completion)",
       "url": null
      },
      {
       "name": "Dental Hygiene (RDH, A.S.)",
       "url": null
      },
      {
       "name": "Dental Hygiene (RDH to BSDH Completion, B.S.)",
       "url": null
      },
      {
       "name": "Health Science (B.S.H.S.)",
       "url": null
      },
      {
       "name": "Healthcare Management (B.B.A.)",
       "url": null
      },
      {
       "name": "Health Professions Pathway (A.S.)",
       "url": null
      },
      {
       "name": "Exercise Science Pathway (A.S.)",
       "url": null
      },
      {
       "name": "Psychology Pathway (A.A.)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.highlands.edu",
     "nearestCampus": "Marietta",
     "miles": 29,
     "logo": "img/logos/georgia-highlands-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Highlands_College_wordmark.png"
    },
    {
     "name": "Georgia Institute of Technology",
     "programs": [
      {
       "name": "Applied Physiology (PhD)",
       "url": null
      },
      {
       "name": "Health and Medical Sciences (Minor)",
       "url": null
      },
      {
       "name": "Health Policy and Economics (Minor)",
       "url": null
      },
      {
       "name": "Health Systems (MS)",
       "url": null
      },
      {
       "name": "Health, Medicine, and Society (Minor)",
       "url": null
      },
      {
       "name": "Medical Physics (MS)",
       "url": null
      },
      {
       "name": "Nuclear Engineering (MS) · Nuclear Engineering (PhD)",
       "url": null
      },
      {
       "name": "Physiology (Minor)",
       "url": null
      },
      {
       "name": "Science of Mental Health and Well-Being (Minor)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.gatech.edu",
     "nearestCampus": "Atlanta",
     "miles": 35,
     "short": "GT",
     "logo": "img/logos/georgia-institute-of-technology.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Tech_logo_2021.svg"
    },
    {
     "name": "Atlanta Metropolitan State College",
     "programs": [
      {
       "name": "Organizational Leadership, Health Care Administration (B.S., eMajor)",
       "url": null
      },
      {
       "name": "Health Sciences Transfer (A.S. Pathway)",
       "url": null
      },
      {
       "name": "Phlebotomy (Certificate)",
       "url": null
      },
      {
       "name": "Psychology (A.S. Pathway)",
       "url": null
      },
      {
       "name": "Social Work (A.S. Pathway)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.atlm.edu",
     "nearestCampus": "Atlanta",
     "miles": 39,
     "logo": "img/logos/atlanta-metropolitan.png"
    },
    {
     "name": "Clayton State University",
     "programs": [
      {
       "name": "Dental Hygiene (BS)",
       "url": null
      },
      {
       "name": "RDH-BSDH Completion",
       "url": null
      },
      {
       "name": "Double Bachelor’s Degrees in Dental Hygiene and Health Care Management",
       "url": null
      },
      {
       "name": "Nursing (BSN)",
       "url": null
      },
      {
       "name": "Nursing (MSN)",
       "url": null
      },
      {
       "name": "RN-BSN Completion",
       "url": null
      },
      {
       "name": "Double Bachelor Degrees in Nursing and Health Care Management",
       "url": null
      },
      {
       "name": "Family Nurse Practitioner (Certificate)",
       "url": null
      },
      {
       "name": "Health Care Management (BS)",
       "url": null
      },
      {
       "name": "Health Care Management (Minor)",
       "url": null
      },
      {
       "name": "Health Administration (MHA)",
       "url": null
      },
      {
       "name": "Health and Fitness Management (BS)",
       "url": null
      },
      {
       "name": "Health and Fitness Management (Minor)",
       "url": null
      },
      {
       "name": "Health Sciences (BS)",
       "url": null
      },
      {
       "name": "Interdisciplinary Studies, Pre-Pharmacy Concentration (AS)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.clayton.edu",
     "nearestCampus": "Morrow",
     "miles": 46,
     "short": "CLSU",
     "logo": "img/logos/clayton-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Clayton_state_university_textlogo.png"
    },
    {
     "name": "University of Georgia",
     "programs": [
      {
       "name": "Psychology",
       "url": null
      },
      {
       "name": "Neuroscience",
       "url": null
      },
      {
       "name": "Biology",
       "url": null
      },
      {
       "name": "Biochemistry and Molecular Biology",
       "url": null
      },
      {
       "name": "Cellular Biology",
       "url": null
      },
      {
       "name": "Genetics",
       "url": null
      },
      {
       "name": "Microbiology",
       "url": null
      },
      {
       "name": "Applied Biotechnology",
       "url": null
      },
      {
       "name": "Plant Pathology",
       "url": null
      },
      {
       "name": "Veterinary Medicine",
       "url": null
      },
      {
       "name": "Biomedical Sciences",
       "url": null
      },
      {
       "name": "Veterinary Medical Sciences",
       "url": null
      },
      {
       "name": "Avian Health and Medicine",
       "url": null
      },
      {
       "name": "Food Animal Medicine",
       "url": null
      },
      {
       "name": "Toxicology",
       "url": null
      },
      {
       "name": "Public Health",
       "url": null
      },
      {
       "name": "Epidemiology",
       "url": null
      },
      {
       "name": "Health Policy and Management",
       "url": null
      },
      {
       "name": "Health Promotion and Behavior",
       "url": null
      },
      {
       "name": "Environmental Health Science",
       "url": null
      },
      {
       "name": "Biomedical Physiology",
       "url": null
      },
      {
       "name": "Communication Sciences and Disorders",
       "url": null
      },
      {
       "name": "Dietetics",
       "url": null
      },
      {
       "name": "Nutritional Sciences",
       "url": null
      },
      {
       "name": "Exercise and Sport Science",
       "url": null
      },
      {
       "name": "Health and Physical Education, B.S.Ed.",
       "url": null
      },
      {
       "name": "Kinesiology",
       "url": null
      },
      {
       "name": "Health Promotion",
       "url": null
      },
      {
       "name": "Pharmaceutical Sciences",
       "url": null
      },
      {
       "name": "Pharmacy",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.uga.edu",
     "nearestCampus": "Athens",
     "miles": 47,
     "short": "UGA",
     "logo": "img/logos/university-of-georgia.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:University_of_Georgia_logo.svg"
    },
    {
     "name": "Dalton State College",
     "programs": [
      {
       "name": "Nursing (BSN)",
       "url": null
      },
      {
       "name": "Nursing (RN-BSN, Online)",
       "url": null
      },
      {
       "name": "Licensed Practical Nursing (Certificate)",
       "url": null
      },
      {
       "name": "Radiologic Technology (AAS)",
       "url": null
      },
      {
       "name": "Respiratory Therapy (AAS)",
       "url": null
      },
      {
       "name": "Respiratory Therapy (BS, Online)",
       "url": null
      },
      {
       "name": "Medical Laboratory Technology (AAS)",
       "url": null
      },
      {
       "name": "Phlebotomy (Mini-Certificate)",
       "url": null
      },
      {
       "name": "Biology (BS), Pre-Health Sciences concentration",
       "url": null
      },
      {
       "name": "Chemistry (BS), Pre-Health Sciences concentration",
       "url": null
      },
      {
       "name": "Health & Wellness (BS)",
       "url": null
      },
      {
       "name": "Health & Wellness (Minor)",
       "url": null
      },
      {
       "name": "Organizational Leadership (BS), Health Care Administration concentration (Online)",
       "url": null
      },
      {
       "name": "Psychology (BS)",
       "url": null
      },
      {
       "name": "Psychology (Minor)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.daltonstate.edu",
     "nearestCampus": "Dalton",
     "miles": 60,
     "logo": "img/logos/dalton-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Dalton_State_College_logo.png"
    },
    {
     "name": "University of West Georgia",
     "programs": [
      {
       "name": "Nursing — Pre-Licensure BSN, Carrollton",
       "url": null
      },
      {
       "name": "Health & Community Wellness",
       "url": null
      },
      {
       "name": "Health & Community Wellness — Athletic Training Track",
       "url": null
      },
      {
       "name": "Health & Community Wellness — Occupational Therapy Track",
       "url": null
      },
      {
       "name": "Health & Community Wellness — Physical Therapy Track",
       "url": null
      },
      {
       "name": "Social & Behavioral Health",
       "url": null
      },
      {
       "name": "Speech-Language Pathology",
       "url": null
      },
      {
       "name": "Biology — Biomedical Sciences Concentration",
       "url": null
      },
      {
       "name": "Chemistry — Pharmacy Focus",
       "url": null
      },
      {
       "name": "Anthropology — Cross-Cultural Health & Spirituality",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.westga.edu",
     "nearestCampus": "Newnan",
     "miles": 70,
     "logo": "img/logos/university-of-west-georgia.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:UWG_Shield_Logo.png"
    },
    {
     "name": "Gordon State College",
     "programs": [
      {
       "name": "Nursing (B.S.)",
       "url": null
      },
      {
       "name": "Health Sciences (B.S.)",
       "url": null
      },
      {
       "name": "Respiratory Therapy (B.S.)",
       "url": null
      },
      {
       "name": "Human Services (B.S.)",
       "url": null
      },
      {
       "name": "Psychology (A.A.)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.gordonstate.edu",
     "nearestCampus": "Barnesville",
     "miles": 81,
     "logo": "img/logos/gordon-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Gordanstatelogo.svg"
    },
    {
     "name": "Georgia College & State University",
     "programs": [
      {
       "name": "Nursing (B.S.N.)",
       "url": null
      },
      {
       "name": "Exercise Science (B.S.)",
       "url": null
      },
      {
       "name": "Public Health (B.S.; Minor)",
       "url": null
      },
      {
       "name": "Music Therapy (B.M.T.)",
       "url": null
      },
      {
       "name": "Psychology (B.S.)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.gcsu.edu",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "logo": "img/logos/georgia-college-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_College_Seal_(Updated).png"
    },
    {
     "name": "Middle Georgia State University",
     "programs": [
      {
       "name": "Health Science (A.S.)",
       "url": null
      },
      {
       "name": "Health Science (B.S.)",
       "url": null
      },
      {
       "name": "Health Services Administration (B.S.), Clinical/Practice Management, Long Term Care Administration, Pre-Professional Management, and Public Health Management concentrations",
       "url": null
      },
      {
       "name": "Nursing (A.S.N.)",
       "url": null
      },
      {
       "name": "Nursing (B.S.N.)",
       "url": null
      },
      {
       "name": "Nursing (RN to BSN Completion)",
       "url": null
      },
      {
       "name": "Occupational Therapy Assistant (A.S.)",
       "url": null
      },
      {
       "name": "Rehabilitation Science (B.S.)",
       "url": null
      },
      {
       "name": "Respiratory Therapy (B.S., Entry Level)",
       "url": null
      },
      {
       "name": "Respiratory Therapy (B.S., Bridge/Completion)",
       "url": null
      },
      {
       "name": "Psychology (B.S.)",
       "url": null
      },
      {
       "name": "Social Work (B.S.W.)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.mga.edu",
     "nearestCampus": "Macon",
     "miles": 100,
     "short": "MGA",
     "logo": "img/logos/middle-georgia-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Middle_Georgia_State_University_logo.png"
    },
    {
     "name": "Fort Valley State University",
     "programs": [
      {
       "name": "Allied Health",
       "url": null
      },
      {
       "name": "Clinical Mental Health Counseling (Master of Science)",
       "url": null
      },
      {
       "name": "Clinical Rehabilitation Counseling (Master of Science, Online)",
       "url": null
      },
      {
       "name": "Gerontology (Minor)",
       "url": null
      },
      {
       "name": "Health Administration (Online)",
       "url": null
      },
      {
       "name": "Master of Public Health",
       "url": null
      },
      {
       "name": "Nursing",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.fvsu.edu",
     "nearestCampus": "Fort Valley",
     "miles": 117,
     "logo": "img/logos/fort-valley-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Fortvalley_state_univ_logo.png"
    },
    {
     "name": "Columbus State University",
     "programs": [
      {
       "name": "Exercise Science (B.S.)",
       "url": null
      },
      {
       "name": "Health Care (Adv. Cert.)",
       "url": null
      },
      {
       "name": "Health Science (B.S.; Minor)",
       "url": null
      },
      {
       "name": "Kinesiology (B.S.; M.S.)",
       "url": null
      },
      {
       "name": "Mental Health Counseling (M.S.)",
       "url": null
      },
      {
       "name": "Nursing (B.S.N.; R.N. to B.S.N.; M.S.N.)",
       "url": null
      },
      {
       "name": "Public Health (M.P.H.)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.columbusstate.edu",
     "nearestCampus": "Columbus",
     "miles": 128,
     "short": "CSU",
     "logo": "img/logos/columbus-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Columbus_st_univ_simplelogo.png"
    },
    {
     "name": "Augusta University",
     "programs": [
      {
       "name": "Clinical Laboratory Sciences (BS; MHS)",
       "url": null
      },
      {
       "name": "Dental Hygiene (BS)",
       "url": null
      },
      {
       "name": "Health Information Administration (BS)",
       "url": null
      },
      {
       "name": "Health Services (BS)",
       "url": null
      },
      {
       "name": "Kinesiology (BS; MS)",
       "url": null
      },
      {
       "name": "Nuclear Medicine Technology (BS)",
       "url": null
      },
      {
       "name": "Nursing (BS; PhD)",
       "url": null
      },
      {
       "name": "Nursing Practice (DNP)",
       "url": null
      },
      {
       "name": "Acute Care, Family, Pediatric, and Physical and Mental Health Nurse Practitioner (Certificates)",
       "url": null
      },
      {
       "name": "Public Health (BS; Certificate; MPH)",
       "url": null
      },
      {
       "name": "Radiation Therapy (BS)",
       "url": null
      },
      {
       "name": "Respiratory Therapy (BS)",
       "url": null
      },
      {
       "name": "Epidemiology (MS)",
       "url": null
      },
      {
       "name": "Occupational Therapy (MHS)",
       "url": null
      },
      {
       "name": "Speech-Language Pathology (MHS)",
       "url": null
      },
      {
       "name": "Physician Assistant (MPA)",
       "url": null
      },
      {
       "name": "Physical Therapy (DPT)",
       "url": null
      },
      {
       "name": "Dentistry (DMD)",
       "url": null
      },
      {
       "name": "Medicine (MD)",
       "url": null
      },
      {
       "name": "Applied Health Sciences (PhD)",
       "url": null
      },
      {
       "name": "Biostatistics (PhD)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.augusta.edu",
     "nearestCampus": "Augusta",
     "miles": 133,
     "logo": "img/logos/augusta-university.png"
    },
    {
     "name": "Georgia Southwestern State University",
     "programs": [
      {
       "name": "Nursing (A.S.N.)",
       "url": null
      },
      {
       "name": "Nursing (B.S.N.)",
       "url": null
      },
      {
       "name": "Nursing (2nd Degree B.S.N.)",
       "url": null
      },
      {
       "name": "Nursing (LPN to B.S.N.)",
       "url": null
      },
      {
       "name": "Nursing (RN to B.S.N.)",
       "url": null
      },
      {
       "name": "Exercise Science (B.S.), Occupational Therapy, Physician’s Assistant, and Physical Therapy concentrations",
       "url": null
      },
      {
       "name": "Long-Term Care Management (B.S.)",
       "url": null
      },
      {
       "name": "Psychology (B.S.)",
       "url": null
      },
      {
       "name": "Sociology (B.S.), Social Work concentration",
       "url": null
      },
      {
       "name": "Pre-Athletic Training",
       "url": null
      },
      {
       "name": "Pre-Dentistry",
       "url": null
      },
      {
       "name": "Pre-Medicine",
       "url": null
      },
      {
       "name": "Pre-Occupational Therapy",
       "url": null
      },
      {
       "name": "Pre-Optometry",
       "url": null
      },
      {
       "name": "Pre-Pharmacy",
       "url": null
      },
      {
       "name": "Pre-Physical Therapy",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.gsw.edu",
     "nearestCampus": "Americus",
     "miles": 150,
     "short": "GSW",
     "logo": "img/logos/georgia-southwestern-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:GASouthwesternU_seal.png"
    },
    {
     "name": "Georgia Southern University",
     "programs": [
      {
       "name": "Nursing",
       "url": null
      },
      {
       "name": "Nursing Accelerated",
       "url": null
      },
      {
       "name": "Nursing RN-BSN - Online",
       "url": null
      },
      {
       "name": "Nursing Practice",
       "url": null
      },
      {
       "name": "Post-BSN to DNP",
       "url": null
      },
      {
       "name": "Post-MSN Acute Care Adult/Gerontology Nurse Practitioner",
       "url": null
      },
      {
       "name": "Post-MSN Family Nurse Practitioner",
       "url": null
      },
      {
       "name": "Post-MSN Primary Care Adult/Gerontology Nurse Practitioner",
       "url": null
      },
      {
       "name": "Post-MSN Psychiatric Mental Health Nurse Practitioner",
       "url": null
      },
      {
       "name": "Physical Therapy",
       "url": null
      },
      {
       "name": "Athletic Training",
       "url": null
      },
      {
       "name": "Respiratory Therapy",
       "url": null
      },
      {
       "name": "Radiologic Sciences",
       "url": null
      },
      {
       "name": "Clinical Specialist in Advanced Imaging Certificate",
       "url": null
      },
      {
       "name": "Medical Laboratory Science",
       "url": null
      },
      {
       "name": "Health Sciences",
       "url": null
      },
      {
       "name": "Master of Health Administration",
       "url": null
      },
      {
       "name": "Communication Sciences and Disorders",
       "url": null
      },
      {
       "name": "Public Health",
       "url": null
      },
      {
       "name": "Clinical Psychology",
       "url": null
      },
      {
       "name": "Exercise Science",
       "url": null
      },
      {
       "name": "Kinesiology",
       "url": null
      },
      {
       "name": "Nutrition and Food Science",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.georgiasouthern.edu",
     "nearestCampus": "Swainsboro",
     "miles": 152,
     "short": "GS",
     "logo": "img/logos/georgia-southern-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Georgia_Southern_University_logo.svg"
    },
    {
     "name": "Albany State University",
     "programs": [
      {
       "name": "Nursing (MSN) — Family Nurse Practitioner",
       "url": null
      },
      {
       "name": "Nursing (MSN) — Nurse Educator",
       "url": null
      },
      {
       "name": "Nursing (MSN) — Nursing Informatics",
       "url": null
      },
      {
       "name": "Athletic Training (Masters)",
       "url": null
      },
      {
       "name": "Healthcare Leadership (Graduate Certificate)",
       "url": null
      },
      {
       "name": "Health Services Management (Graduate Certificate)",
       "url": null
      },
      {
       "name": "Nursing (BSN)",
       "url": null
      },
      {
       "name": "Nursing (RN to BSN)",
       "url": null
      },
      {
       "name": "Health and Human Performance",
       "url": null
      },
      {
       "name": "Health Sciences",
       "url": null
      },
      {
       "name": "Dental Hygiene",
       "url": null
      },
      {
       "name": "Diagnostic Medical Sonography",
       "url": null
      },
      {
       "name": "Health Information Technology",
       "url": null
      },
      {
       "name": "Histologic Technician",
       "url": null
      },
      {
       "name": "Medical Laboratory Technology",
       "url": null
      },
      {
       "name": "Nursing (ASN)",
       "url": null
      },
      {
       "name": "Physical Therapist Assistant",
       "url": null
      },
      {
       "name": "Radiologic Science",
       "url": null
      },
      {
       "name": "Respiratory Therapy",
       "url": null
      },
      {
       "name": "Computed Tomography (Certificate)",
       "url": null
      },
      {
       "name": "Histologic Technician (Certificate)",
       "url": null
      },
      {
       "name": "Medical Coding (Certificate)",
       "url": null
      },
      {
       "name": "Phlebotomy Technician (Certificate)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.asurams.edu",
     "nearestCampus": "Albany",
     "miles": 184,
     "logo": "img/logos/albany-state.png"
    },
    {
     "name": "Abraham Baldwin Agricultural College",
     "programs": [
      {
       "name": "Nursing (AS; RN to BSN)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.abac.edu",
     "nearestCampus": "Tifton",
     "miles": 193,
     "logo": "img/logos/abac.png"
    },
    {
     "name": "South Georgia State College",
     "programs": [
      {
       "name": "Nursing (A.S.)",
       "url": null
      },
      {
       "name": "Allied Health (A.S.)",
       "url": null
      },
      {
       "name": "Health and Human Performance (A.S.)",
       "url": null
      },
      {
       "name": "Psychology (A.A.)",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.sgsc.edu",
     "nearestCampus": "Douglas",
     "miles": 202,
     "logo": "img/logos/south-georgia-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:SouthGeorgiaStateCollegeLogo.png"
    },
    {
     "name": "Valdosta State University",
     "programs": [
      {
       "name": "Nursing, B.S.N.",
       "url": null
      },
      {
       "name": "Health Sciences, B.S.",
       "url": null
      },
      {
       "name": "Exercise Physiology, B.S.E.P.",
       "url": null
      },
      {
       "name": "Dental Hygiene, A.A.S.",
       "url": null
      },
      {
       "name": "Communication Disorders, B.S.Ed.",
       "url": null
      },
      {
       "name": "Psychology, B.A.",
       "url": null
      },
      {
       "name": "Biology, B.A.",
       "url": null
      },
      {
       "name": "Chemistry, B.S.",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.valdosta.edu",
     "nearestCampus": "Valdosta",
     "miles": 238,
     "logo": "img/logos/valdosta-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Valdosta_university_logo.png"
    },
    {
     "name": "College of Coastal Georgia",
     "programs": [
      {
       "name": "Nursing (AS; BS)",
       "url": null
      },
      {
       "name": "Radiologic Science (AS)",
       "url": null
      },
      {
       "name": "Health Sciences (BS), Exercise Science and Health Promotion concentrations",
       "url": null
      },
      {
       "name": "Psychology (BS), Human Services and Psychological Science concentrations",
       "url": null
      },
      {
       "name": "General Business (BBA), Health Care Administration concentration",
       "url": null
      },
      {
       "name": "Workforce Management and Leadership (BS), Healthcare Information Management concentration",
       "url": null
      },
      {
       "name": "Interdisciplinary Studies (BS), Health concentration",
       "url": null
      }
     ],
     "group": "usg",
     "site": "https://www.ccga.edu",
     "nearestCampus": "Brunswick",
     "miles": 260,
     "short": "CCGA",
     "logo": "img/logos/college-of-coastal-georgia.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:College_of_Coastal_Georgia_(seal).png"
    },
    {
     "name": "Brenau University",
     "programs": [
      {
       "name": "Accelerated Bachelor of Science in Nursing",
       "url": null
      },
      {
       "name": "Adult-Gerontology Acute Care Nurse Practitioner Post-Master’s Certificate",
       "url": null
      },
      {
       "name": "ASN-to-BSN",
       "url": null
      },
      {
       "name": "Bachelor of Business Administration in Healthcare Management",
       "url": null
      },
      {
       "name": "Bachelor of Science in Exercise Science",
       "url": null
      },
      {
       "name": "Bachelor of Science in Health Science",
       "url": null
      },
      {
       "name": "Bachelor of Science in Health Science with Pre-Occupational Therapy Concentration",
       "url": null
      },
      {
       "name": "Bachelor of Science in Nursing",
       "url": null
      },
      {
       "name": "Bachelor of Science in Psychology",
       "url": null
      },
      {
       "name": "Bachelor of Science in Psychology with Pre-Occupational Therapy Concentration",
       "url": null
      },
      {
       "name": "Dance/Movement Therapy Graduate Certificate Program",
       "url": null
      },
      {
       "name": "Doctor of Clinical Psychology",
       "url": null
      },
      {
       "name": "Doctor of Nursing Practice – Advanced Practice Nurse",
       "url": null
      },
      {
       "name": "Doctor of Nursing Practice – Leadership & Management",
       "url": null
      },
      {
       "name": "Doctor of Physical Therapy",
       "url": null
      },
      {
       "name": "Family Nurse Practitioner Post-Master’s Certificate",
       "url": null
      },
      {
       "name": "Graduate Health Care Management Certificate",
       "url": null
      },
      {
       "name": "Master of Science in Clinical Counseling Psychology",
       "url": null
      },
      {
       "name": "Master of Science in Nursing – Direct Entry",
       "url": null
      },
      {
       "name": "Master of Science in Nursing – Family Nurse Practitioner",
       "url": null
      },
      {
       "name": "Master of Science in Nursing – Nursing Leadership and Management",
       "url": null
      },
      {
       "name": "Master of Science in Occupational Therapy",
       "url": null
      },
      {
       "name": "Master of Science in Physician Assistant Studies",
       "url": null
      },
      {
       "name": "Police Mental Health Collaborative Certificate",
       "url": null
      },
      {
       "name": "Post Baccalaureate Physical Therapy Preparatory Program",
       "url": null
      },
      {
       "name": "Post Baccalaureate Pre-Medical Program",
       "url": null
      },
      {
       "name": "Post Baccalaureate Pre-Nursing",
       "url": null
      },
      {
       "name": "Post Baccalaureate Pre-Occupational Therapy Program",
       "url": null
      },
      {
       "name": "Post Baccalaureate Pre-Physician Assistant Preparatory Program",
       "url": null
      },
      {
       "name": "Psychiatric Mental Health Nurse Practitioner Post-Master’s Certificate",
       "url": null
      }
     ],
     "group": "private",
     "site": "https://www.brenau.edu/",
     "nearestCampus": "Gainesville",
     "miles": 18,
     "logo": "img/logos/brenau-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Brenau_University_logo.png"
    },
    {
     "name": "Oglethorpe University",
     "programs": [
      {
       "name": "Allied Health",
       "url": null
      },
      {
       "name": "Public Health",
       "url": null
      },
      {
       "name": "Psychology",
       "url": null
      },
      {
       "name": "Medical & Scientific Illustration",
       "url": null
      },
      {
       "name": "Pre-Dentistry, Pre-Medical, Pre-Nursing, Pre-Pharmacy, and Pre-Physical Therapy Studies",
       "url": null
      }
     ],
     "group": "private",
     "site": "https://oglethorpe.edu/",
     "nearestCampus": "Brookhaven",
     "miles": 27,
     "logo": "img/logos/oglethorpe-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Oglethorpe_University_logo.png"
    },
    {
     "name": "Emory University",
     "programs": [
      {
       "name": "Human Health (Major)",
       "url": null
      },
      {
       "name": "Global Health, Culture, and Society (Minor)",
       "url": null
      },
      {
       "name": "Health Innovation",
       "url": null
      },
      {
       "name": "Predictive Health (Minor)",
       "url": null
      },
      {
       "name": "Nutrition Science (Minor)",
       "url": null
      },
      {
       "name": "Psychology (Major)",
       "url": null
      }
     ],
     "group": "private",
     "site": "https://www.emory.edu/",
     "nearestCampus": "Atlanta",
     "miles": 32,
     "logo": "img/logos/emory-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Emory_U_Logo.svg"
    },
    {
     "name": "Agnes Scott College",
     "programs": [
      {
       "name": "Nursing (Dual Degree, Major)",
       "url": null
      },
      {
       "name": "Early Acceptance Clinical Nurse Leader (CNL) Program",
       "url": null
      },
      {
       "name": "Public Health (Major; Minor)",
       "url": null
      },
      {
       "name": "Psychology (Major; Minor)",
       "url": null
      },
      {
       "name": "Pre-Health (Pre-professional Track)",
       "url": null
      }
     ],
     "group": "private",
     "site": "https://www.agnesscott.edu/",
     "nearestCampus": "Decatur",
     "miles": 33,
     "logo": "img/logos/agnes-scott-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Agnes_Scott_College_wordmark.svg"
    },
    {
     "name": "Truett McConnell University",
     "programs": [
      {
       "name": "Nursing",
       "url": null
      },
      {
       "name": "Psychology",
       "url": null
      }
     ],
     "group": "private",
     "site": "https://truett.edu/",
     "nearestCampus": "Cleveland",
     "miles": 33,
     "logo": "img/logos/truett-mcconnell-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Truett_McConnell_University_logo.svg"
    },
    {
     "name": "Piedmont University",
     "programs": [
      {
       "name": "Applied Health Sciences (PhD)",
       "url": null
      },
      {
       "name": "Art Therapy",
       "url": null
      },
      {
       "name": "Communication Sciences and Disorders",
       "url": null
      },
      {
       "name": "Exercise & Sport Science",
       "url": null
      },
      {
       "name": "Health Care Administration",
       "url": null
      },
      {
       "name": "Nursing",
       "url": null
      },
      {
       "name": "Psychology",
       "url": null
      }
     ],
     "group": "private",
     "site": "https://www.piedmont.edu/",
     "nearestCampus": "Demorest",
     "miles": 40,
     "logo": "img/logos/piedmont-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Piedmont_University_2021_Logo.png"
    },
    {
     "name": "University of Toccoa Falls",
     "programs": [
      {
       "name": "Nursing",
       "url": null
      },
      {
       "name": "Pre-Nursing Plan (Online)",
       "url": null
      },
      {
       "name": "Public Health",
       "url": null
      },
      {
       "name": "Biology: Public Health (Online)",
       "url": null
      },
      {
       "name": "Exercise Science (Online)",
       "url": null
      },
      {
       "name": "Counseling Psychology",
       "url": null
      },
      {
       "name": "Social Work",
       "url": null
      },
      {
       "name": "Sport Psychology",
       "url": null
      }
     ],
     "group": "private",
     "site": "https://tfc.edu/",
     "nearestCampus": "Toccoa Falls",
     "miles": 50,
     "logo": "img/logos/university-of-toccoa-falls.png"
    },
    {
     "name": "Young Harris College",
     "programs": [
      {
       "name": "Kinesiology & Sport (BS)",
       "url": null
      },
      {
       "name": "Psychology (BS), Human Services and Psychological Science concentrations",
       "url": null
      }
     ],
     "group": "private",
     "site": "https://www.yhc.edu/",
     "nearestCampus": "Young Harris",
     "miles": 51,
     "logo": "img/logos/young-harris-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Young_harris_college_logo.png"
    },
    {
     "name": "Berry College",
     "programs": [
      {
       "name": "Nursing",
       "url": null
      },
      {
       "name": "Exercise Science",
       "url": null
      },
      {
       "name": "Applied Behavior Analysis",
       "url": null
      },
      {
       "name": "One Health",
       "url": null
      },
      {
       "name": "Psychology",
       "url": null
      },
      {
       "name": "Pre-Medical Studies / Allied Health",
       "url": null
      },
      {
       "name": "Pre-Dentistry",
       "url": null
      },
      {
       "name": "Pre-Pharmacy",
       "url": null
      },
      {
       "name": "Pre-Physical Therapy",
       "url": null
      }
     ],
     "group": "private",
     "site": "https://www.berry.edu/",
     "nearestCampus": "Mount Berry",
     "miles": 61,
     "logo": "img/logos/berry-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:BerryCollegeLogo.svg"
    },
    {
     "name": "Mercer University",
     "programs": [
      {
       "name": "Adult-Gerontology Acute Care Nurse Practitioner, M.S.N.",
       "url": null
      },
      {
       "name": "Adult-Gerontology Primary Care Nurse Practitioner, M.S.N.",
       "url": null
      },
      {
       "name": "Family Nurse Practitioner, M.S.N.",
       "url": null
      },
      {
       "name": "Psychiatric-Mental Health Nurse Practitioner, M.S.N.",
       "url": null
      },
      {
       "name": "Doctor of Nursing Practice (D.N.P.)",
       "url": null
      },
      {
       "name": "Nursing, Ph.D.",
       "url": null
      },
      {
       "name": "Nursing, B.S.N. — Prelicensure",
       "url": null
      },
      {
       "name": "Nursing, B.S.N. — RN-BSN Completion",
       "url": null
      },
      {
       "name": "Nursing, B.S.N. — Second Degree Accelerated",
       "url": null
      },
      {
       "name": "Doctor of Medicine (M.D.)",
       "url": null
      },
      {
       "name": "Doctor of Pharmacy (Pharm.D.)",
       "url": null
      },
      {
       "name": "Doctor of Pharmacy/Master of Public Health",
       "url": null
      },
      {
       "name": "Pharm.D./Master of Science in Health Informatics",
       "url": null
      },
      {
       "name": "Doctor of Physical Therapy (DPT)",
       "url": null
      },
      {
       "name": "Doctor of Physical Therapy/MPH",
       "url": null
      },
      {
       "name": "Doctor of Occupational Therapy (OTD)",
       "url": null
      },
      {
       "name": "Doctor of Psychology (PsyD)",
       "url": null
      },
      {
       "name": "Physician Assistant (MMSc)",
       "url": null
      },
      {
       "name": "Master of Medical Science/Master of Public Health",
       "url": null
      },
      {
       "name": "Master of Athletic Training (MAT)",
       "url": null
      },
      {
       "name": "Doctor of Public Health (DrPH) — Diverse Populations and Health Equity",
       "url": null
      },
      {
       "name": "Kinesiology, B.S.",
       "url": null
      },
      {
       "name": "Clinical Mental Health Counseling, M.S.",
       "url": null
      },
      {
       "name": "Clinical Rehabilitation Counseling, M.S.",
       "url": null
      },
      {
       "name": "Family Therapy, M.F.T.",
       "url": null
      },
      {
       "name": "Health Informatics, M.S.",
       "url": null
      },
      {
       "name": "Health Informatics Graduate Certificate",
       "url": null
      },
      {
       "name": "Healthcare Management and Analytics Graduate Certificate",
       "url": null
      },
      {
       "name": "Healthcare Leadership, B.S.",
       "url": null
      },
      {
       "name": "Global Health Studies, B.A.",
       "url": null
      },
      {
       "name": "Health and Physical Education, B.S.Ed.",
       "url": null
      },
      {
       "name": "Pre-Anesthesiologist Assistant Studies",
       "url": null
      },
      {
       "name": "Pre-Optometry",
       "url": null
      },
      {
       "name": "Pre-Podiatry",
       "url": null
      },
      {
       "name": "Pre-ABSN",
       "url": null
      },
      {
       "name": "Pre-Athletic Training",
       "url": null
      },
      {
       "name": "Pre-Dentistry",
       "url": null
      },
      {
       "name": "Pre-Nursing",
       "url": null
      },
      {
       "name": "Pre-Occupational Therapy",
       "url": null
      },
      {
       "name": "Pre-Pharmacy",
       "url": null
      },
      {
       "name": "Pre-Physical Therapy",
       "url": null
      },
      {
       "name": "Pre-Physician Assistant Studies",
       "url": null
      }
     ],
     "group": "private",
     "site": "https://www.mercer.edu/",
     "nearestCampus": "Macon",
     "miles": 100,
     "logo": "img/logos/mercer-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Mercer_University_logo.png"
    }
   ]
  },
  "mfg": {
   "source": "Georgia college and university advanced manufacturing programs list",
   "note": "Program names are links to each school's website; check there for current details. Distances are straight-line miles from the center of Forsyth County to each school's closest campus.",
   "groups": {
    "usg": "University System of Georgia",
    "private": "Private colleges & universities in Georgia",
    "other": "Other Georgia colleges"
   },
   "colleges": [
    {
     "name": "University of North Georgia",
     "programs": [
      {
       "name": "Chemical Engineering Dual Degree (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Digital Design & Fabrication Certificate",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Digital Design & Fabrication Minor",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Engineering Pathway",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Engineering Technology Pathway",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Mathematics and Engineering Dual Degree (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Physics/Engineering Dual Degree (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Physics (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Physics with Computational Physics Concentration (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Physics with Astrophysics Concentration (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Chemistry (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Chemistry Major with a Chemical Physics Concentration (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Environmental, Earth & World Studies, and Spatial Science & Engineering Pathway",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Physical Therapy (DPT)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Agriculture Pathway",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Agriculture-Poultry Science Pathway",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Poultry Science Business Certificate",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Agriculture Education (BSEd)",
       "url": "https://ung.edu/degrees/index.php"
      }
     ],
     "group": "usg",
     "site": "https://ung.edu",
     "nearestCampus": "Cumming",
     "miles": 2,
     "logo": "img/logos/ung.png",
     "logoFill": true
    },
    {
     "name": "Georgia State University",
     "programs": [
      {
       "name": "Engineering Pathway (A.S.)",
       "url": "https://admissions.gsu.edu/program/engineering-as/?utm_source=gsu-intelligence-search&utm_medium=search-only-embed&utm_campaign=ug-admissions&utm_content=result"
      }
     ],
     "group": "usg",
     "site": "https://www.gsu.edu",
     "nearestCampus": "Alpharetta",
     "miles": 14,
     "short": "GSU",
     "logo": "img/logos/georgia-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_State_University_Logo.svg"
    },
    {
     "name": "Georgia Gwinnett College",
     "programs": [
      {
       "name": "Regents' Engineering Pathway (REPP, Pre-Engineering)",
       "url": "https://www.ggc.edu/academics/regents-engineering-pathway"
      },
      {
       "name": "Intelligent Robotics Systems",
       "url": "https://www.ggc.edu/academics/intelligent-robotics-systems-ksu"
      },
      {
       "name": "Supply Chain Analytics",
       "url": "https://www.ggc.edu/academics/supply-chain-analytics-csu"
      },
      {
       "name": "Physics (Minor)",
       "url": "https://catalog.ggc.edu/preview_program.php?catoid=55&poid=2402&_gl=1*1v39u3k*_ga*MTI3NTY4MDg1OC4xNzkwOTU4NjQw*_ga_E559LJ4MFH*czE3OTI3ODU2NDkkbzIkZzEkdDE3OTI3ODYxODkkajU0JGwwJGgw&_ga=2.206555924.646473437.1792785650-1275680858.1790958640"
      }
     ],
     "group": "usg",
     "site": "https://www.ggc.edu",
     "nearestCampus": "Lawrenceville",
     "miles": 18,
     "logo": "img/logos/georgia-gwinnett-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Georgia_Gwinnett_College_logo.png"
    },
    {
     "name": "Kennesaw State University",
     "programs": [
      {
       "name": "Aerospace Engineering (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/aerospace-engineering.php"
      },
      {
       "name": "Electrical Engineering (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/electrical-engineering.php"
      },
      {
       "name": "Electrical Engineering Technology (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/electrical-engineering-technology.php"
      },
      {
       "name": "Industrial and Systems Engineering (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/industrial-systems-engineering.php"
      },
      {
       "name": "Mechanical Engineering (BS)",
       "url": "https://www.kennesaw.edu/spceet/academics/mechanical-engineering"
      },
      {
       "name": "Mechanical Engineering Technology (BS)",
       "url": "https://kennesaw.edu/degrees-programs/bachelor-degrees/mechanical-engineering-technology.php"
      },
      {
       "name": "Mechatronics Engineering (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/mechatronics-engineering.php"
      },
      {
       "name": "Chemistry (BS)",
       "url": "https://www.kennesaw.edu/bachelor-degrees/chemistry"
      },
      {
       "name": "Physics (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/physics.php"
      },
      {
       "name": "Electrical and Computer Engineering (MS)",
       "url": "https://kennesaw.edu/degrees-programs/master-degrees/electrical-computer-engineering.php"
      },
      {
       "name": "Systems Engineering (MS)",
       "url": "https://campus.kennesaw.edu/colleges-departments/spceet/degrees-programs/graduate/ms-systems-engineering/index.php"
      },
      {
       "name": "Chemical Sciences (MS)",
       "url": "https://www.kennesaw.edu/master-degrees/chemical-sciences/"
      },
      {
       "name": "Intelligent Robotic Systems (MS)",
       "url": "https://www.kennesaw.edu/master-degrees/robotics"
      }
     ],
     "group": "usg",
     "site": "https://www.kennesaw.edu",
     "nearestCampus": "Kennesaw",
     "miles": 29,
     "logo": "img/logos/kennesaw-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Kennesaw_State_University.svg"
    },
    {
     "name": "Georgia Highlands College",
     "programs": [
      {
       "name": "Building Information Modeling Management (B.S.)",
       "url": "https://www.highlands.edu/academic-programs/bachelor-science-building-information-modeling-management"
      },
      {
       "name": "Engineering Pathway (A.S.)",
       "url": "https://www.highlands.edu/areas-of-study/pre-engineering-program/"
      },
      {
       "name": "Logistics and Supply Chain Management (B.B.A.)",
       "url": "https://www.highlands.edu/areas-of-study/logistics-and-supply-chain-management/"
      }
     ],
     "group": "usg",
     "site": "https://www.highlands.edu",
     "nearestCampus": "Marietta",
     "miles": 29,
     "logo": "img/logos/georgia-highlands-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Highlands_College_wordmark.png"
    },
    {
     "name": "Georgia Institute of Technology",
     "programs": [
      {
       "name": "Aerospace Engineering (BS) · Aerospace Engineering (MS) · Aerospace Engineering (PhD)",
       "url": "https://catalog.gatech.edu/programs/aerospace-engineering-bs/"
      },
      {
       "name": "Applied Systems Engineering (Professional Master’s, PMASE)",
       "url": "https://pe.gatech.edu/degrees/pmase"
      },
      {
       "name": "Chemical and Biomolecular Engineering (BS)",
       "url": "https://catalog.gatech.edu/colleges/coe/chemical-biomolecular-engineering/ugrad"
      },
      {
       "name": "Chemical Engineering (MS and PhD)",
       "url": "https://grad.gatech.edu/degree-programs/chemical-and-biomolecular-engineering"
      },
      {
       "name": "Electrical Engineering (BS)",
       "url": "https://catalog.gatech.edu/programs/electrical-engineering-bs/"
      },
      {
       "name": "Electrical and Computer Engineering (MS) · Electrical and Computer Engineering (PhD)",
       "url": "https://catalog.gatech.edu/programs/electrical-computer-engineering-ms/"
      },
      {
       "name": "Energy Systems (Minor)",
       "url": "https://www.ae.gatech.edu/energy-systems-minor"
      },
      {
       "name": "Engineering Science and Mechanics (MS) · Engineering Science and Mechanics (PhD)",
       "url": "https://catalog.gatech.edu/programs/engineering-science-mechanics-ms/"
      },
      {
       "name": "Industrial Design (BSID and MID)",
       "url": "https://id.gatech.edu/academics"
      },
      {
       "name": "Industrial Engineering (MS)",
       "url": "https://www.gatech.edu/academics/degrees/masters/industrial-engineering-ms"
      },
      {
       "name": "Materials Science and Engineering (BS) · Materials Science and Engineering (MS) · Materials Science and Engineering (PhD)",
       "url": "https://catalog.gatech.edu/programs/materials-science-bs/"
      },
      {
       "name": "Mechanical Engineering (BS) · Mechanical Engineering (MS) · Mechanical Engineering (PhD)",
       "url": "https://www.me.gatech.edu/undergraduate-program"
      },
      {
       "name": "Nuclear and Radiological Engineering (BS)",
       "url": "https://catalog.gatech.edu/programs/nuclear-radiological-bs"
      },
      {
       "name": "Nuclear Engineering (MS) · Nuclear Engineering (PhD)",
       "url": "https://catalog.gatech.edu/programs/nuclear-engineering-ms/"
      },
      {
       "name": "Robotics (MS) · Robotics (PhD)",
       "url": "https://catalog.gatech.edu/programs/robotics-ms/"
      }
     ],
     "group": "usg",
     "site": "https://www.gatech.edu",
     "nearestCampus": "Atlanta",
     "miles": 35,
     "short": "GT",
     "logo": "img/logos/georgia-institute-of-technology.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Tech_logo_2021.svg"
    },
    {
     "name": "Atlanta Metropolitan State College",
     "programs": [
      {
       "name": "Engineering Transfer (A.S. Pathway)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Business Management (Certificate)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      }
     ],
     "group": "usg",
     "site": "https://www.atlm.edu",
     "nearestCampus": "Atlanta",
     "miles": 39,
     "logo": "img/logos/atlanta-metropolitan.png"
    },
    {
     "name": "Clayton State University",
     "programs": [
      {
       "name": "Supply Chain Management (BBA)",
       "url": "https://catalog.clayton.edu/academic-catalog/graduate-studies/supply-chain-management-post-masters-certificate/"
      },
      {
       "name": "BBA in Marketing with MSSCA",
       "url": "https://catalog.clayton.edu/academic-catalog/business/management-marketing-supply-chain/marketing-bba/"
      },
      {
       "name": "Master of Science in Supply Chain Analytics",
       "url": "https://catalog.clayton.edu/academic-catalog/graduate-studies/supply-chain-analytics-ms/"
      },
      {
       "name": "Chemistry + Chemical Engineering Dual Program",
       "url": "https://catalog.clayton.edu/academic-catalog/arts-sciences/chemistry-physics/chemistry-chemical-engineering-dual-program/"
      },
      {
       "name": "Engineering Dual Degree Options",
       "url": "https://catalog.clayton.edu/academic-catalog/information-mathematical-sciences/pathways-engineering/dual-degree-options/"
      },
      {
       "name": "Interdisciplinary Studies, Pre-Engineering Concentration (AS)",
       "url": "https://catalog.clayton.edu/academic-catalog/arts-sciences/interdisciplinary-studies/interdisciplinary-studies-as/"
      }
     ],
     "group": "usg",
     "site": "https://www.clayton.edu",
     "nearestCampus": "Morrow",
     "miles": 46,
     "short": "CLSU",
     "logo": "img/logos/clayton-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Clayton_state_university_textlogo.png"
    },
    {
     "name": "University of Georgia",
     "programs": [
      {
       "name": "Chemistry",
       "url": "https://chem.franklin.uga.edu/majors-degrees/content/chemistry-bs"
      },
      {
       "name": "Physics",
       "url": "https://phys.franklin.uga.edu/majors-degrees/content/physics-bs"
      },
      {
       "name": "Mathematics",
       "url": "https://math.franklin.uga.edu/majors-degrees/content/mathematics-bs"
      },
      {
       "name": "Statistics",
       "url": "https://stat.franklin.uga.edu/majors-degrees/content/statistics-bs"
      },
      {
       "name": "Applied Mathematical Science",
       "url": "https://math.franklin.uga.edu/master-applied-mathematical-sciences-mams"
      },
      {
       "name": "Landscape Architecture",
       "url": "https://ced.uga.edu/programs/undergraduate/about/"
      },
      {
       "name": "Furnishings and Interiors",
       "url": "https://www.fcs.uga.edu/tmi/furnishings-and-interiors"
      },
      {
       "name": "Fashion Merchandising — Product Development and Design",
       "url": "https://www.fcs.uga.edu/tmi/product-development-and-design"
      },
      {
       "name": "Food Science",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/food-science.html"
      },
      {
       "name": "Horticulture",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/horticulture.html"
      },
      {
       "name": "Turfgrass Management",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/turfgrass-management.html"
      },
      {
       "name": "Agricultural and Applied Economics",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/agricultural-applied-economics.html"
      },
      {
       "name": "Agriscience and Environmental Systems",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/agriscience-environmental-systems.html"
      },
      {
       "name": "Environmental Resource Science",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/environmental-resource-science.html"
      },
      {
       "name": "Water and Soil Resources",
       "url": "https://career.uga.edu/wcidwami/water_and_soil_resources"
      },
      {
       "name": "Biochemical Engineering",
       "url": "https://engineering.uga.edu/degree/bs-biochemical-engineering/"
      },
      {
       "name": "Biological Engineering",
       "url": "https://engineering.uga.edu/degree/bs-biological-engineering/"
      },
      {
       "name": "Civil Engineering",
       "url": "https://engineering.uga.edu/degree/bs-civil-engineering/"
      },
      {
       "name": "Computer Systems Engineering",
       "url": "https://engineering.uga.edu/degree/bs-computer-systems-engineering/"
      },
      {
       "name": "Electrical and Electronics Engineering",
       "url": "https://engineering.uga.edu/degree/bs-electrical-electronics-engineering/"
      },
      {
       "name": "Environmental Engineering",
       "url": "https://engineering.uga.edu/degree/bs-environmental-engineering/"
      },
      {
       "name": "Mechanical Engineering",
       "url": "https://engineering.uga.edu/degree/bs-mechanical-engineering/"
      }
     ],
     "group": "usg",
     "site": "https://www.uga.edu",
     "nearestCampus": "Athens",
     "miles": 47,
     "short": "UGA",
     "logo": "img/logos/university-of-georgia.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:University_of_Georgia_logo.svg"
    },
    {
     "name": "Dalton State College",
     "programs": [
      {
       "name": "Engineering Technology (BAS)",
       "url": "https://www.daltonstate.edu/program/engineering-technology-bas/"
      },
      {
       "name": "Chemistry (BS), Industrial Chemistry concentration",
       "url": "https://www.daltonstate.edu/program/chemistry-bs/"
      },
      {
       "name": "General Studies (AS), Physics/Pre-Engineering Pathway (REPP)",
       "url": "https://www.daltonstate.edu/program/general-studies-as-physics-pre-engineering-pathway-repp/"
      },
      {
       "name": "Management (BBA)",
       "url": "https://www.daltonstate.edu/program/management-bba/"
      },
      {
       "name": "Logistics & Supply Chain Management (Minor)",
       "url": "https://www.daltonstate.edu/program/logistics-minor/"
      }
     ],
     "group": "usg",
     "site": "https://www.daltonstate.edu",
     "nearestCampus": "Dalton",
     "miles": 60,
     "logo": "img/logos/dalton-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Dalton_State_College_logo.png"
    },
    {
     "name": "University of West Georgia",
     "programs": [
      {
       "name": "Supply Chain Management (Nexus Degree)",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=764"
      },
      {
       "name": "Mathematics — Applied Statistics and Data Analytics Track",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=798"
      },
      {
       "name": "Physics/Engineering Dual Degree",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=262"
      },
      {
       "name": "Chemistry — ACS Track (B.S.)",
       "url": "https://www.westga.edu/directories/program_details.php?program_id=230"
      },
      {
       "name": "Computing (B.S.)",
       "url": "https://www.westga.edu/academics/cmcs/computing-and-math/computing/bs-computing.php"
      },
      {
       "name": "Data Intelligence & Business Analytics (B.B.A.)",
       "url": "https://www.westga.edu/academics/business/economics/intelligence-business-analytics-degree.php"
      },
      {
       "name": "Mathematics (B.S.)",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=36"
      },
      {
       "name": "Physics (B.S.)",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=37"
      },
      {
       "name": "Supply Chain Management (B.B.A.)",
       "url": "https://www.westga.edu/academics/business/management/supply-chain-management.php"
      },
      {
       "name": "Management Information Systems (B.B.A.)",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=20"
      },
      {
       "name": "Economics (B.B.A. / B.S.)",
       "url": "https://www2.westga.edu/academics/business/economics/academic_programs.php"
      }
     ],
     "group": "usg",
     "site": "https://www.westga.edu",
     "nearestCampus": "Newnan",
     "miles": 70,
     "logo": "img/logos/university-of-west-georgia.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:UWG_Shield_Logo.png"
    },
    {
     "name": "Gordon State College",
     "programs": [
      {
       "name": "Engineering (A.S.)",
       "url": "https://www.gordonstate.edu/academics/majors-and-programs/associate-of-science/engineering/index.html"
      }
     ],
     "group": "usg",
     "site": "https://www.gordonstate.edu",
     "nearestCampus": "Barnesville",
     "miles": 81,
     "logo": "img/logos/gordon-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Gordanstatelogo.svg"
    },
    {
     "name": "Georgia College & State University",
     "programs": [
      {
       "name": "Chemistry (B.S.), Industrial Chemistry concentration",
       "url": "https://www.gcsu.edu/artsandsciences/chemphysmath/chemistry-bs"
      },
      {
       "name": "Physics (B.S.; Minor)",
       "url": "https://www.gcsu.edu/artsandsciences/chemphysmath/physics-bs"
      },
      {
       "name": "Management (B.B.A.; Minor; Minor for non-business majors)",
       "url": "https://www.gcsu.edu/business/mml/bba-management"
      },
      {
       "name": "Logistics (Minor)",
       "url": "https://www.gcsu.edu/business/mml/logistics-minor"
      },
      {
       "name": "Accounting (B.B.A.)",
       "url": "https://www.gcsu.edu/business/accounting/bba-accounting"
      },
      {
       "name": "Economics (B.S.; Minor)",
       "url": "https://www.gcsu.edu/business/economics/minor-economics"
      }
     ],
     "group": "usg",
     "site": "https://www.gcsu.edu",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "logo": "img/logos/georgia-college-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_College_Seal_(Updated).png"
    },
    {
     "name": "Middle Georgia State University",
     "programs": [
      {
       "name": "Aircraft Structural Technology (A.A.S.)",
       "url": "https://mga.smartcatalogiq.com/en/2026-2027/undergraduate-catalog/programs/school-of-aviation/department-of-aviation-maintenance-and-structural-technology/aircraft-structural-technology-a-a-s/"
      },
      {
       "name": "Aviation Maintenance Technology (A.A.S.)",
       "url": "https://mga.smartcatalogiq.com/en/2026-2027/undergraduate-catalog/programs/school-of-aviation/department-of-aviation-maintenance-and-structural-technology/aviation-maintenance-technology-a-a-s-a-m-t/"
      },
      {
       "name": "Aviation Science and Management (B.S.), Management concentration",
       "url": "https://www.mga.edu/programs/aviation-science-management-bs.php"
      },
      {
       "name": "Technical Management (B.A.S.), Aviation Management concentration",
       "url": "https://mga.smartcatalogiq.com/en/2026-2027/undergraduate-catalog/programs/school-of-aviation/department-of-aviation-science-and-management/technical-management-bas-formerly-business-management/"
      },
      {
       "name": "Engineering Studies (Transfer Pathway)",
       "url": "https://mga.smartcatalogiq.com/en/2026-2027/undergraduate-catalog/programs/school-of-computing/department-of-natural-sciences/engineering-studies"
      },
      {
       "name": "Business Administration (B.S.), Management and Supply Chain and Logistics Management concentrations",
       "url": "https://www.mga.edu/programs/business-administration-bs.php"
      }
     ],
     "group": "usg",
     "site": "https://www.mga.edu",
     "nearestCampus": "Macon",
     "miles": 100,
     "short": "MGA",
     "logo": "img/logos/middle-georgia-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Middle_Georgia_State_University_logo.png"
    },
    {
     "name": "Fort Valley State University",
     "programs": [
      {
       "name": "Agriculture Engineering Technology",
       "url": "https://www.fvsu.edu/academics/agricultural-engineering-technology-degree"
      },
      {
       "name": "Electronics Engineering Technology",
       "url": "https://www.fvsu.edu/academics/electronic-engineering-technology-degree"
      },
      {
       "name": "Nuclear Science Engineering (Minor)",
       "url": "https://www.fvsu.edu/academics/nuclear-science-engineering-minor-program"
      },
      {
       "name": "Supply Chain and Logistics Management (Bachelors)",
       "url": "https://www.fvsu.edu/academics/supply-chain-logistics-management"
      }
     ],
     "group": "usg",
     "site": "https://www.fvsu.edu",
     "nearestCampus": "Fort Valley",
     "miles": 117,
     "logo": "img/logos/fort-valley-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Fortvalley_state_univ_logo.png"
    },
    {
     "name": "Columbus State University",
     "programs": [
      {
       "name": "Robotics (Cert.; B.S.; B.S. + M.S.; M.S.; Minor)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/robotics-engineering-bs-and-ms.php"
      },
      {
       "name": "Engineering (Minor)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/electrical-engineering-minor.php"
      }
     ],
     "group": "usg",
     "site": "https://www.columbusstate.edu",
     "nearestCampus": "Columbus",
     "miles": 128,
     "short": "CSU",
     "logo": "img/logos/columbus-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Columbus_st_univ_simplelogo.png"
    },
    {
     "name": "Augusta University",
     "programs": [
      {
       "name": "Biomedical Systems Engineering (BS)",
       "url": "https://www.augusta.edu/programs/biomedical-systems-engineering-bs.php"
      }
     ],
     "group": "usg",
     "site": "https://www.augusta.edu",
     "nearestCampus": "Augusta",
     "miles": 133,
     "logo": "img/logos/augusta-university.png"
    },
    {
     "name": "Georgia Southwestern State University",
     "programs": [
      {
       "name": "Regents’ Engineering Pathway (REPP, Pre-Engineering)",
       "url": "https://www.gsw.edu/arts-and-sciences/chemistry-geology-physics/repp"
      },
      {
       "name": "Mathematics (B.S.), Computational Science & Engineering concentration",
       "url": "https://www.gsw.edu/arts-and-sciences/mathematics/math"
      },
      {
       "name": "Chemistry (B.S.), Professional concentration",
       "url": "https://www.gsw.edu/arts-and-sciences/chemistry-geology-physics/chemistry"
      },
      {
       "name": "Management (B.B.A.)",
       "url": "https://www.gsw.edu/college-of-business-and-computing/management"
      }
     ],
     "group": "usg",
     "site": "https://www.gsw.edu",
     "nearestCampus": "Americus",
     "miles": 150,
     "short": "GSW",
     "logo": "img/logos/georgia-southwestern-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:GASouthwesternU_seal.png"
    },
    {
     "name": "Georgia Southern University",
     "programs": [
      {
       "name": "Manufacturing Engineering",
       "url": "https://www.georgiasouthern.edu/degrees/bs-in-manufacturing-engineering"
      },
      {
       "name": "Mechanical Engineering",
       "url": "https://www.georgiasouthern.edu/degrees/bs-in-mechanical-engineering"
      },
      {
       "name": "Electrical Engineering",
       "url": "https://www.georgiasouthern.edu/degrees/bs-electrical-engineering"
      },
      {
       "name": "Electrical and Computer Engineering",
       "url": "https://www.georgiasouthern.edu/degrees/masters-in-electrical-and-computer-engineering"
      },
      {
       "name": "Materials Science",
       "url": "https://www.georgiasouthern.edu/degrees/phd-in-materials-science"
      },
      {
       "name": "Engineering",
       "url": "https://www.georgiasouthern.edu/degrees/bs-in-civil-engineering"
      },
      {
       "name": "Applied Physical Science",
       "url": "https://www.georgiasouthern.edu/degrees/masters-in-applied-physical-science"
      },
      {
       "name": "Supply Chain Management",
       "url": "https://www.georgiasouthern.edu/degrees/bba-supply-chain-management"
      },
      {
       "name": "Logistics and Supply Chain Management",
       "url": "https://www.georgiasouthern.edu/degrees/masters-in-logistics-and-supply-chain-management"
      },
      {
       "name": "Operations and Supply Chain Management",
       "url": "https://www.georgiasouthern.edu/degrees/graduate-certificate-in-operations-supply-management-online"
      },
      {
       "name": "Logistics and Transportation",
       "url": "https://www.georgiasouthern.edu/degrees/graduate-certificate-in-logistics-transportation-online"
      }
     ],
     "group": "usg",
     "site": "https://www.georgiasouthern.edu",
     "nearestCampus": "Swainsboro",
     "miles": 152,
     "short": "GS",
     "logo": "img/logos/georgia-southern-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Georgia_Southern_University_logo.svg"
    },
    {
     "name": "Albany State University",
     "programs": [
      {
       "name": "Supply Chain and Logistics Management (Bachelor’s)",
       "url": "https://catalog.asurams.edu/undergraduate/professional-studies/business/bs-supply-chain-logistics-management/"
      },
      {
       "name": "Six Sigma Quality Management (Graduate Certificate)",
       "url": "https://www.asurams.edu/academic-affairs/college-of-business-education-professional-studies/business-division/postbaccalaureat.php"
      },
      {
       "name": "Supply Chain Analytics (Graduate Certificate)",
       "url": "https://www.asurams.edu/academic-affairs/college-of-business-education-professional-studies/business-division/postbaccalaureat.php"
      }
     ],
     "group": "usg",
     "site": "https://www.asurams.edu",
     "nearestCampus": "Albany",
     "miles": 184,
     "logo": "img/logos/albany-state.png"
    },
    {
     "name": "Abraham Baldwin Agricultural College",
     "programs": [
      {
       "name": "Agricultural Technology Management (BS; Minor)",
       "url": "https://www.abac.edu/programs/school-agriculture-natural-resources/minor-agricultural-technology-management.html"
      },
      {
       "name": "Turfgrass Equipment Technician (Certificate)",
       "url": "https://www.abac.edu/programs/school-agriculture-natural-resources/certificate-turfgrass-equipment-technician.html"
      }
     ],
     "group": "usg",
     "site": "https://www.abac.edu",
     "nearestCampus": "Tifton",
     "miles": 193,
     "logo": "img/logos/abac.png"
    },
    {
     "name": "South Georgia State College",
     "programs": [
      {
       "name": "Logistics (A.S.)",
       "url": "https://www.sgsc.edu/academics/logistics"
      },
      {
       "name": "Physics (A.S.)",
       "url": "https://www.sgsc.edu/academics/physics"
      }
     ],
     "group": "usg",
     "site": "https://www.sgsc.edu",
     "nearestCampus": "Douglas",
     "miles": 202,
     "logo": "img/logos/south-georgia-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:SouthGeorgiaStateCollegeLogo.png"
    },
    {
     "name": "Savannah State University",
     "programs": [
      {
       "name": "Electrical Engineering Technology",
       "url": "https://savannahstate.edu/programs/electrical-engineering-technology/"
      },
      {
       "name": "Mechanical Engineering Technology",
       "url": "https://savannahstate.edu/programs/mechanical-engineering/"
      },
      {
       "name": "Technology",
       "url": "https://savannahstate.edu/programs/technology/"
      },
      {
       "name": "Chemistry (also supports life sciences)",
       "url": "https://savannahstate.edu/programs/chemistry/"
      },
      {
       "name": "Mathematics",
       "url": "https://savannahstate.edu/programs/mathematics/"
      }
     ],
     "group": "usg",
     "site": "https://www.savannahstate.edu",
     "nearestCampus": "Savannah",
     "miles": 234,
     "logo": "img/logos/savannah-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Savannah_state_univ_logo.png"
    },
    {
     "name": "Valdosta State University",
     "programs": [
      {
       "name": "Engineering Technology, B.S.",
       "url": "https://www.valdosta.edu/programs/bs-engineering-technology/"
      },
      {
       "name": "Engineering Studies, A.S.",
       "url": "https://www.valdosta.edu/programs/engineering-studies-transfer-programs/"
      },
      {
       "name": "Chemistry, B.S.",
       "url": "https://www.valdosta.edu/programs/bs-chemistry-acs/"
      },
      {
       "name": "Workforce Education and Development, B.S.Ed.",
       "url": "https://www.valdosta.edu/coe/aced/degree-programs/"
      },
      {
       "name": "Office Administration and Technology, B.S.",
       "url": "https://www.valdosta.edu/programs/b-s-degree-with-a-major-in-office-administration-and-technology/"
      },
      {
       "name": "Data Science, B.S.",
       "url": "https://www.valdosta.edu/programs/data-science-bsa/"
      }
     ],
     "group": "usg",
     "site": "https://www.valdosta.edu",
     "nearestCampus": "Valdosta",
     "miles": 238,
     "logo": "img/logos/valdosta-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Valdosta_university_logo.png"
    },
    {
     "name": "College of Coastal Georgia",
     "programs": [
      {
       "name": "General Business (BBA), Management concentration",
       "url": "https://www.ccga.edu/academics/business/generalbusiness/"
      },
      {
       "name": "Workforce Management and Leadership (BS), Technical and Industrial concentration",
       "url": "https://www.ccga.edu/academics/business/workforcemanagement-and-leadership/"
      }
     ],
     "group": "usg",
     "site": "https://www.ccga.edu",
     "nearestCampus": "Brunswick",
     "miles": 260,
     "short": "CCGA",
     "logo": "img/logos/college-of-coastal-georgia.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:College_of_Coastal_Georgia_(seal).png"
    },
    {
     "name": "Brenau University",
     "programs": [
      {
       "name": "Bachelor of Business Administration in Logistics & Supply Chain Management",
       "url": "https://www.brenau.edu/programs/bba-logistics-supply-chain-management/"
      }
     ],
     "group": "private",
     "site": "https://www.brenau.edu/",
     "nearestCampus": "Gainesville",
     "miles": 18,
     "logo": "img/logos/brenau-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Brenau_University_logo.png"
    },
    {
     "name": "Reinhardt University",
     "programs": [
      {
       "name": "Supply Chain Management",
       "url": "https://www.reinhardt.edu/?p=7738"
      }
     ],
     "group": "private",
     "site": "https://www.reinhardt.edu/",
     "nearestCampus": "Waleska",
     "miles": 25,
     "logo": "img/logos/reinhardt-university.png"
    },
    {
     "name": "Oglethorpe University",
     "programs": [
      {
       "name": "Engineering (Dual Degree)",
       "url": "https://oglethorpe.edu/academics/programs/engineering/"
      },
      {
       "name": "Physics",
       "url": "https://oglethorpe.edu/academics/programs/physics/"
      }
     ],
     "group": "private",
     "site": "https://oglethorpe.edu/",
     "nearestCampus": "Brookhaven",
     "miles": 27,
     "logo": "img/logos/oglethorpe-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Oglethorpe_University_logo.png"
    },
    {
     "name": "Emory University",
     "programs": [
      {
       "name": "Engineering",
       "url": "https://oue.college.emory.edu/dual-degree/engineering/index.html"
      },
      {
       "name": "Engineering Sciences",
       "url": "https://physics.emory.edu/undergrad/index.html"
      },
      {
       "name": "Physics (Major; Minor)",
       "url": "https://physics.emory.edu/undergrad/index.html"
      },
      {
       "name": "Physics and Astronomy (Major)",
       "url": "https://physics.emory.edu/undergrad/astronomy/index.html"
      },
      {
       "name": "Astronomy (Minor)",
       "url": "https://apply.emory.edu/academics/degrees-programs/astronomy"
      },
      {
       "name": "Architectural Studies (Minor)",
       "url": "https://apply.emory.edu/academics/degrees-programs/architectural-studies"
      }
     ],
     "group": "private",
     "site": "https://www.emory.edu/",
     "nearestCampus": "Atlanta",
     "miles": 32,
     "logo": "img/logos/emory-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Emory_U_Logo.svg"
    },
    {
     "name": "Agnes Scott College",
     "programs": [
      {
       "name": "Engineering (Dual Degree, Major)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/engineering-dual-degree/index.html"
      },
      {
       "name": "Physics (Major; Minor)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/physics/index.html"
      },
      {
       "name": "Astrophysics (Major; Minor)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/astrophysics/index.html"
      },
      {
       "name": "Mathematics-Physics (Major)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/mathematics-physics/index.html"
      }
     ],
     "group": "private",
     "site": "https://www.agnesscott.edu/",
     "nearestCampus": "Decatur",
     "miles": 33,
     "logo": "img/logos/agnes-scott-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Agnes_Scott_College_wordmark.svg"
    },
    {
     "name": "Truett McConnell University",
     "programs": [
      {
       "name": "Accounting (B.B.A.)",
       "url": "https://tmu.edu/degrees/bachelor-of-science-in-accounting/"
      },
      {
       "name": "Business Administration (B.S.), Management and Supply Chain and Logistics Management concentrations",
       "url": "https://tmu.edu/degrees/business-administration/"
      },
      {
       "name": "Cybersecurity Management",
       "url": "https://tmu.edu/degrees/bachelor-of-science-in-cybersecurity-management/"
      },
      {
       "name": "Exercise Science",
       "url": "https://tmu.edu/degrees/exercise-science/"
      }
     ],
     "group": "private",
     "site": "https://truett.edu/",
     "nearestCampus": "Cleveland",
     "miles": 33,
     "logo": "img/logos/truett-mcconnell-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Truett_McConnell_University_logo.svg"
    },
    {
     "name": "Savannah College of Art and Design",
     "programs": [
      {
       "name": "Industrial Design (B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/industrial-design"
      },
      {
       "name": "Robotics (B.Des.)",
       "url": "https://www.scad.edu/academics/programs/robotics"
      },
      {
       "name": "Furniture Design (B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/furniture-design"
      },
      {
       "name": "Accessory Design (B.F.A.)",
       "url": "https://www.scad.edu/academics/programs/accessory-design"
      },
      {
       "name": "Sneaker Design (M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/sneaker-design"
      },
      {
       "name": "Fashion (B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/fashion"
      },
      {
       "name": "Fibers (B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/fibers"
      },
      {
       "name": "Jewelry (B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/jewelry"
      },
      {
       "name": "Architecture (B.F.A.; M.Arch.)",
       "url": "https://www.scad.edu/academics/programs/architecture"
      },
      {
       "name": "Interior Design (B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/interior-design"
      },
      {
       "name": "Design for Sustainability (M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/design-sustainability"
      }
     ],
     "group": "private",
     "site": "https://www.scad.edu/",
     "nearestCampus": "Atlanta",
     "miles": 34,
     "logo": "img/logos/savannah-college-of-art-and-design.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Scad_college_art_design_logo.png"
    },
    {
     "name": "Morehouse College",
     "programs": [
      {
       "name": "BS General Science (Dual Degree Engineering, Option I)",
       "url": "https://morehouse.edu/academics/majors/general-science-dual-degree-engineering?hsLang=en"
      },
      {
       "name": "BS Applied Physics (Dual Degree Engineering, Option II)",
       "url": "https://morehouse.edu/academics/majors/applied-physics?hsLang=en"
      },
      {
       "name": "BS Physics",
       "url": "https://morehouse.edu/academics/majors/physics?hsLang=en"
      },
      {
       "name": "BS Chemistry",
       "url": "https://morehouse.edu/academics/majors/chemistry?hsLang=en"
      }
     ],
     "group": "private",
     "site": "https://morehouse.edu/",
     "nearestCampus": "Atlanta",
     "miles": 37,
     "logo": "img/logos/morehouse-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Morehouse_college_textlogo.png"
    },
    {
     "name": "Spelman College",
     "programs": [
      {
       "name": "Chemistry Major",
       "url": "https://www.spelman.edu/academics/chemistry/index.html"
      },
      {
       "name": "Chemistry Minor",
       "url": "https://www.spelman.edu/academics/chemistry/index.html"
      },
      {
       "name": "Physics Major",
       "url": "https://www.spelman.edu/academics/physics/major.html"
      },
      {
       "name": "Physics Minor",
       "url": "https://www.spelman.edu/academics/physics/minor.html"
      },
      {
       "name": "General Science Major (Dual Degree Engineering Program)",
       "url": "https://www.spelman.edu/academics/general-science-dual-degree-engineering/index.html"
      },
      {
       "name": "Dual Degree Engineering Minor",
       "url": "https://www.spelman.edu/academics/general-science-dual-degree-engineering/index.html"
      },
      {
       "name": "Dual Degree Engineering Program",
       "url": "https://www.spelman.edu/academics/general-science-dual-degree-engineering/index.html"
      },
      {
       "name": "Cosmetic Chemistry Minor",
       "url": "https://www.spelman.edu/academics/cosmetic-science/index.html"
      },
      {
       "name": "Cosmetic Science Minor",
       "url": "https://www.spelman.edu/academics/cosmetic-science/index.html"
      },
      {
       "name": "Cosmetic Science Programs",
       "url": "https://www.spelman.edu/academics/cosmetic-science/index.html"
      }
     ],
     "group": "private",
     "site": "https://www.spelman.edu/",
     "nearestCampus": "Atlanta",
     "miles": 37,
     "logo": "img/logos/spelman-college.png"
    },
    {
     "name": "Piedmont University",
     "programs": [
      {
       "name": "Engineering",
       "url": "https://www.piedmont.edu/program/engineering/"
      },
      {
       "name": "Physics-Applied",
       "url": "https://www.piedmont.edu/program/physics-applied/"
      }
     ],
     "group": "private",
     "site": "https://www.piedmont.edu/",
     "nearestCampus": "Demorest",
     "miles": 40,
     "logo": "img/logos/piedmont-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Piedmont_University_2021_Logo.png"
    },
    {
     "name": "Young Harris College",
     "programs": [
      {
       "name": "Physics (Minor)",
       "url": "https://www.yhc.edu/academics/majors-minors/physics-minor/"
      }
     ],
     "group": "private",
     "site": "https://www.yhc.edu/",
     "nearestCampus": "Young Harris",
     "miles": 51,
     "logo": "img/logos/young-harris-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Young_harris_college_logo.png"
    },
    {
     "name": "Berry College",
     "programs": [
      {
       "name": "Dual-Degree Engineering",
       "url": "https://www.berry.edu/academics/majors/dual-degree-engineering/default.aspx"
      },
      {
       "name": "Applied Physics",
       "url": "https://www.berry.edu/academics/majors/physics/default.aspx"
      },
      {
       "name": "Physics",
       "url": "https://www.berry.edu/academics/majors/physics/default.aspx"
      }
     ],
     "group": "private",
     "site": "https://www.berry.edu/",
     "nearestCampus": "Mount Berry",
     "miles": 61,
     "logo": "img/logos/berry-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:BerryCollegeLogo.svg"
    },
    {
     "name": "Shorter University",
     "programs": [
      {
       "name": "Physics (Minor)",
       "url": "https://catalog.shorter.edu/preview_program.php?catoid=9&poid=2447&returnto=343"
      }
     ],
     "group": "private",
     "site": "https://www.shorter.edu/",
     "nearestCampus": "Rome",
     "miles": 61,
     "logo": "img/logos/shorter-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Shorter_univ_simplelogo.png"
    },
    {
     "name": "Covenant College",
     "programs": [
      {
       "name": "Natural Science, Pre-Engineering Studies Concentration (3:2 Engineering)",
       "url": "https://covenant.edu/academics/engineering/"
      },
      {
       "name": "Physics (Major, Minor)",
       "url": "https://covenant.edu/academics/physics/"
      }
     ],
     "group": "private",
     "site": "https://www.covenant.edu/",
     "nearestCampus": "Lookout Mountain",
     "miles": 87,
     "logo": "img/logos/covenant-college.png"
    },
    {
     "name": "LaGrange College",
     "programs": [
      {
       "name": "Manufacturing Engineering Technology (Major)",
       "url": "https://www.lagrange.edu/academics/undergraduate/majors/manufacturing/index.html"
      },
      {
       "name": "Engineering",
       "url": "https://www.lagrange.edu/academics/undergraduate/preprofessional-advisement/index.html"
      },
      {
       "name": "Aviation Leadership (Major, New)",
       "url": "https://www.lagrange.edu/academics/undergraduate/majors/Aviation/index.html"
      }
     ],
     "group": "private",
     "site": "https://www.lagrange.edu/",
     "nearestCampus": "LaGrange",
     "miles": 97,
     "logo": "img/logos/lagrange-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:LaGrange_College_Wordmark.png"
    },
    {
     "name": "Mercer University",
     "programs": [
      {
       "name": "Biomedical Engineering, B.S.E. — Biomedical Engineering Specialization",
       "url": "https://engineering.mercer.edu/academic-programs/undergraduate-programs/biomedical-engineering/"
      },
      {
       "name": "Civil Engineering, B.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/undergraduate-programs/civil-engineering/"
      },
      {
       "name": "Electrical Engineering, B.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/undergraduate-programs/electrical-engineering/"
      },
      {
       "name": "Environmental Engineering, B.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/undergraduate-programs/environmental-engineering/"
      },
      {
       "name": "Industrial Engineering, B.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/undergraduate-programs/industrial-engineering/"
      },
      {
       "name": "Mechanical Engineering, B.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/undergraduate-programs/mechanical-engineering/"
      },
      {
       "name": "Biomedical Engineering, M.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/biomedical-engineering-mse/"
      },
      {
       "name": "Civil Engineering, M.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/civil-engineering-mse/"
      },
      {
       "name": "Computer Engineering, M.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/computer-engineering-mse/"
      },
      {
       "name": "Electrical Engineering, M.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/electrical-engineering-mse/"
      },
      {
       "name": "Environmental Engineering, M.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/environmental-engineering-mse/"
      },
      {
       "name": "Mechanical Engineering, M.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/mechanical-engineering-mse/"
      },
      {
       "name": "Engineering Management, M.S.E. / Technical Management, M.S.",
       "url": "https://engineering.mercer.edu/academics/graduate/engineering-management.cfm"
      },
      {
       "name": "Industrial Management, B.S.",
       "url": "https://engineering.mercer.edu/academic-programs/industrial-management/"
      },
      {
       "name": "Technical Management, M.S.",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/technical-management-ms/"
      },
      {
       "name": "Environmental Systems, M.S.",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/environmental-systems-ms/"
      },
      {
       "name": "Physics, B.A. or B.S.",
       "url": "https://liberalarts.mercer.edu/academic-programs/majors-and-minors/physics/"
      },
      {
       "name": "Mathematics, B.A. or B.S.",
       "url": "https://liberalarts.mercer.edu/academic-programs/majors-and-minors/mathematics/"
      },
      {
       "name": "Computational Science, B.S.",
       "url": "https://liberalarts.mercer.edu/academic-programs/majors-and-minors/computational-science/"
      },
      {
       "name": "Graduate Certificate in Communication for Engineers and Technical Professionals",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/graduate-certificate-in-communication-for-engineers-and-technical-professionals/"
      }
     ],
     "group": "private",
     "site": "https://www.mercer.edu/",
     "nearestCampus": "Macon",
     "miles": 100,
     "logo": "img/logos/mercer-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Mercer_University_logo.png"
    },
    {
     "name": "Point University",
     "programs": [
      {
       "name": "Supply Chain Management (B.S.)",
       "url": "https://point.edu/academics/"
      },
      {
       "name": "Business Administration with a Concentration in Logistics Management (B.B.A.)",
       "url": "https://point.edu/academics/"
      }
     ],
     "group": "private",
     "site": "https://point.edu/",
     "nearestCampus": "West Point",
     "miles": 111,
     "logo": "img/logos/point-university.png"
    },
    {
     "name": "Georgia Military College",
     "programs": [
      {
       "name": "Pre-Engineering (Associate)",
       "url": "https://www.gmc.edu/degree-programs/"
      },
      {
       "name": "Supply Chain Management (Associate)",
       "url": "https://www.gmc.edu/degree-programs/"
      },
      {
       "name": "Business Administration: Supply Chain Management & Logistics (Bachelor)",
       "url": "https://www.gmc.edu/degree-programs/"
      },
      {
       "name": "Logistics Management (Associate)",
       "url": "https://www.gmc.edu/degree-programs/"
      }
     ],
     "group": "other",
     "site": "https://www.gmc.edu/",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "logo": "img/logos/georgia-military-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Military_College_logo.png"
    }
   ]
  },
  "bio": {
   "source": "Georgia college and university bio & life sciences programs list",
   "note": "Program names are links to each school's website; check there for current details. Distances are straight-line miles from the center of Forsyth County to each school's closest campus.",
   "groups": {
    "usg": "University System of Georgia",
    "private": "Private colleges & universities in Georgia",
    "other": "Other Georgia colleges"
   },
   "colleges": [
    {
     "name": "University of North Georgia",
     "programs": [
      {
       "name": "Biology (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Biology Education (BSED)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Biology Minor",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Chemistry (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Chemistry Education (BSED)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Chemistry Major with a Biochemistry Concentration (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Chemistry Major with a Chemical Physics Concentration (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Chemistry Minor",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Neuroscience Minor",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Natural Sciences Pathway",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Earth Science Certificate",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Earth Sciences Education (BSED)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Environmental Science Certificate",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Environmental, Earth & World Studies, and Spatial Science & Engineering Pathway",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Agriculture Pathway",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Agriculture-Poultry Science Pathway",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Poultry Science Business Certificate",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Physics (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Physics with Computational Physics Concentration (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Physics with Astrophysics Concentration (B.S.)",
       "url": "https://ung.edu/degrees/index.php"
      }
     ],
     "group": "usg",
     "site": "https://ung.edu",
     "nearestCampus": "Cumming",
     "miles": 2,
     "logo": "img/logos/ung.png",
     "logoFill": true
    },
    {
     "name": "Georgia State University",
     "programs": [
      {
       "name": "Environmental Science (B.I.S.)",
       "url": "https://cas.gsu.edu/interdisciplinary-majors-bis/"
      },
      {
       "name": "Neuroscience (B.S.)",
       "url": "https://www.gsu.edu/program/neuroscience-bs/"
      },
      {
       "name": "Chemistry Pathway (A.S.)",
       "url": "https://www.gsu.edu/program/chemistry-as/"
      },
      {
       "name": "Chemistry (B.S.)",
       "url": "https://admissions.gsu.edu/program/chemistry-bs/"
      },
      {
       "name": "Biology Pathway (A.S.)",
       "url": "https://www.gsu.edu/program/biology-as/"
      },
      {
       "name": "Biology (B.S.)",
       "url": "https://www.gsu.edu/program/biology-bs/"
      },
      {
       "name": "Biology (B.S./M.S.)",
       "url": "https://admissions.gsu.edu/program/biology-bs-ms/"
      },
      {
       "name": "Biology B.S. / Medical Sciences in Biology M.S.",
       "url": "https://admissions.gsu.edu/program/biology-bs-medical-sciences-in-biology-ms/"
      },
      {
       "name": "Biomedical Science and Enterprise (B.I.S.)",
       "url": "https://admissions.gsu.edu/program/biomedical-science-and-enterprise-bis/"
      }
     ],
     "group": "usg",
     "site": "https://www.gsu.edu",
     "nearestCampus": "Alpharetta",
     "miles": 14,
     "short": "GSU",
     "logo": "img/logos/georgia-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_State_University_Logo.svg"
    },
    {
     "name": "Georgia Gwinnett College",
     "programs": [
      {
       "name": "Biology (B.S.; Minor)",
       "url": "https://catalog.ggc.edu/preview_program.php?catoid=55&poid=2386&_gl=1*11jmq36*_ga*MTI3NTY4MDg1OC4xNzkwOTU4NjQw*_ga_E559LJ4MFH*czE3OTI3ODU2NDkkbzIkZzEkdDE3OTI3ODYyMjUkajE4JGwwJGgw&_ga=2.251522177.646473437.1792785650-1275680858.1790958640"
      },
      {
       "name": "Biomedical Sciences (Certificates for Academic Enhancers and Career Changers)",
       "url": "https://catalog.ggc.edu/preview_program.php?catoid=55&poid=2427&_gl=1*11jmq36*_ga*MTI3NTY4MDg1OC4xNzkwOTU4NjQw*_ga_E559LJ4MFH*czE3OTI3ODU2NDkkbzIkZzEkdDE3OTI3ODYyMjUkajE4JGwwJGgw&_ga=2.251522177.646473437.1792785650-1275680858.1790958640"
      },
      {
       "name": "Chemistry (B.S.; Minor)",
       "url": "https://www.ggc.edu/academics/chemistry"
      },
      {
       "name": "Environmental Science (B.S.)",
       "url": "https://www.ggc.edu/academics/environmental-science"
      }
     ],
     "group": "usg",
     "site": "https://www.ggc.edu",
     "nearestCampus": "Lawrenceville",
     "miles": 18,
     "logo": "img/logos/georgia-gwinnett-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Georgia_Gwinnett_College_logo.png"
    },
    {
     "name": "Kennesaw State University",
     "programs": [
      {
       "name": "Biology (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/biology.php"
      },
      {
       "name": "Integrative Biology (MS)",
       "url": "https://kennesaw.edu/master-degrees/integrative-biology"
      },
      {
       "name": "Biochemistry (BS)",
       "url": "https://www.kennesaw.edu/bachelor-degrees/biochemistry/"
      },
      {
       "name": "Chemistry (BS)",
       "url": "https://www.kennesaw.edu/bachelor-degrees/chemistry"
      },
      {
       "name": "Chemical Sciences (MS)",
       "url": "https://www.kennesaw.edu/master-degrees/chemical-sciences/"
      }
     ],
     "group": "usg",
     "site": "https://www.kennesaw.edu",
     "nearestCampus": "Kennesaw",
     "miles": 29,
     "logo": "img/logos/kennesaw-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Kennesaw_State_University.svg"
    },
    {
     "name": "Georgia Highlands College",
     "programs": [
      {
       "name": "Agriculture Pathway (A.S.)",
       "url": "https://www.highlands.edu/areas-of-study/agriculture-program/"
      },
      {
       "name": "Biology Pathway (A.S.)",
       "url": "https://www.highlands.edu/areas-of-study/biology-program/"
      },
      {
       "name": "Chemistry Pathway (A.S.)",
       "url": "https://www.highlands.edu/areas-of-study/chemistry-program/"
      },
      {
       "name": "Geology Pathway (A.S.)",
       "url": "https://www.highlands.edu/areas-of-study/geology-program/"
      },
      {
       "name": "Environmental and Natural Resources (B.S.)",
       "url": "https://www.highlands.edu/areas-of-study/environmental-and-natural-resources/"
      }
     ],
     "group": "usg",
     "site": "https://www.highlands.edu",
     "nearestCampus": "Marietta",
     "miles": 29,
     "logo": "img/logos/georgia-highlands-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Highlands_College_wordmark.png"
    },
    {
     "name": "Georgia Institute of Technology",
     "programs": [
      {
       "name": "Astrobiology (Graduate Certificate)",
       "url": "https://catalog.gatech.edu/programs/graduate-embedded-certificate-astrobiology"
      },
      {
       "name": "Biochemistry (BS)",
       "url": "https://catalog.gatech.edu/programs/biochemistry-bs"
      },
      {
       "name": "Bioengineering (MS) · Bioengineering (PhD)",
       "url": "https://catalog.gatech.edu/programs/bioengineering-ms"
      },
      {
       "name": "Bioinformatics (MS) · Bioinformatics (PhD)",
       "url": "https://catalog.gatech.edu/programs/bioinformatics-ms/"
      },
      {
       "name": "Biology (BS) · Biology (MS) · Biology (PhD)",
       "url": "https://catalog.gatech.edu/programs/biology-bs/"
      },
      {
       "name": "Biomedical Engineering (BS) · Biomedical Engineering (MS) · Biomedical Engineering (PhD)",
       "url": "https://catalog.gatech.edu/programs/biomedical-engineering-bs/"
      },
      {
       "name": "Biomedical Innovation and Development (MBID)",
       "url": "https://catalog.gatech.edu/programs/master-biomedical-innovation-development"
      },
      {
       "name": "Chemical and Biomolecular Engineering – Biotechnology Option (BS)",
       "url": "https://www.gatech.edu/academics/degrees/bachelors/chemical-biomolecular-engineering-biotechnology"
      },
      {
       "name": "Chemistry (BS) · Chemistry (MS) · Chemistry (PhD)",
       "url": "https://catalog.gatech.edu/programs/chemistry-bs/"
      },
      {
       "name": "Chemistry and Biochemistry (Graduate Programs)",
       "url": "https://chemistry.gatech.edu/prospective-graduate-students"
      },
      {
       "name": "Environmental Science (BS)",
       "url": "https://www.gatech.edu/academics/degrees/bachelors/environmental-science-bs"
      },
      {
       "name": "Neuroscience (BS)",
       "url": "https://catalog.gatech.edu/programs/neuroscience-bs"
      },
      {
       "name": "Quantitative Biosciences (PhD)",
       "url": "https://catalog.gatech.edu/programs/quantitative-biosciences-phd"
      }
     ],
     "group": "usg",
     "site": "https://www.gatech.edu",
     "nearestCampus": "Atlanta",
     "miles": 35,
     "short": "GT",
     "logo": "img/logos/georgia-institute-of-technology.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Tech_logo_2021.svg"
    },
    {
     "name": "Atlanta Metropolitan State College",
     "programs": [
      {
       "name": "Biological Science (B.S.)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Biological Sciences (A.S. Pathway)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Forensic Chemistry (Certificate)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      }
     ],
     "group": "usg",
     "site": "https://www.atlm.edu",
     "nearestCampus": "Atlanta",
     "miles": 39,
     "logo": "img/logos/atlanta-metropolitan.png"
    },
    {
     "name": "Clayton State University",
     "programs": [
      {
       "name": "Environmental Science (Minor)",
       "url": "https://catalog.clayton.edu/academic-catalog/arts-sciences/biology/environmentalscience-minor/"
      },
      {
       "name": "Forensics (Minor)",
       "url": "https://catalog.clayton.edu/academic-catalog/arts-sciences/biology/forensics-minor/"
      },
      {
       "name": "Biology (BS)",
       "url": "https://catalog.clayton.edu/academic-catalog/arts-sciences/biology/biology-bs/"
      },
      {
       "name": "Chemistry (BS)",
       "url": "https://catalog.clayton.edu/academic-catalog/arts-sciences/chemistry-physics/chemistry-bs/"
      }
     ],
     "group": "usg",
     "site": "https://www.clayton.edu",
     "nearestCampus": "Morrow",
     "miles": 46,
     "short": "CLSU",
     "logo": "img/logos/clayton-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Clayton_state_university_textlogo.png"
    },
    {
     "name": "University of Georgia",
     "programs": [
      {
       "name": "Applied Biotechnology",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/applied-biotechnology.html"
      },
      {
       "name": "Biochemistry and Molecular Biology, B.S.",
       "url": "https://bcmb.franklin.uga.edu/majors"
      },
      {
       "name": "Biology",
       "url": "https://bsci.franklin.uga.edu/majors-degrees/content/bs-biology"
      },
      {
       "name": "Cellular Biology",
       "url": "https://cbio.franklin.uga.edu/majors-degrees/content/cellular-biology-bs"
      },
      {
       "name": "Genetics",
       "url": "https://gene.franklin.uga.edu/majors-degrees/content/genetics-bs"
      },
      {
       "name": "Microbiology",
       "url": "https://mibo.franklin.uga.edu/majors-degrees/content/microbiology-also-offered-griffin-bs"
      },
      {
       "name": "Plant Biology",
       "url": "https://pbio.franklin.uga.edu/majors-degrees/content/plant-biology-bs"
      },
      {
       "name": "Neuroscience",
       "url": "https://cbio.franklin.uga.edu/majors-degrees/content/neuroscience-major-bs"
      },
      {
       "name": "Chemistry",
       "url": "https://chem.franklin.uga.edu/majors-degrees/content/chemistry-bs"
      },
      {
       "name": "Regenerative Bioscience",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/Regenerative%20Bioscience.html"
      },
      {
       "name": "Animal Biosciences",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/animal-biosciences.html"
      },
      {
       "name": "Animal and Dairy Science",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/animal-dairy-science.html"
      },
      {
       "name": "Animal Health",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/animal-health.html"
      },
      {
       "name": "Avian Biology",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/avian-biology.html"
      },
      {
       "name": "Entomology",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/entomology.html"
      },
      {
       "name": "Plant Breeding, Genetics & Genomics",
       "url": "https://grad.uga.edu/degree/phd-plant-breeding-genetics-and-genomics"
      },
      {
       "name": "Plant Pathology",
       "url": "https://grad.uga.edu/degree/phd-plant-pathology"
      },
      {
       "name": "Food Science",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/food-science.html"
      },
      {
       "name": "Agriscience and Environmental Systems",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/agriscience-environmental-systems.html"
      },
      {
       "name": "Environmental Resource Science",
       "url": "https://www.caes.uga.edu/students/undergraduate-programs/majors/environmental-resource-science.html"
      },
      {
       "name": "Water and Soil Resources",
       "url": "https://warnell.uga.edu/majors-degrees/water-and-soil-resources"
      },
      {
       "name": "Natural Resource Management and Sustainability",
       "url": "https://warnell.uga.edu/natural-resource-management"
      },
      {
       "name": "Environmental Health Science",
       "url": "https://publichealth.uga.edu/degree/b-s-in-environmental-health/"
      },
      {
       "name": "Pharmaceutical Sciences, M.S.",
       "url": "https://rx.uga.edu/academic-programs/master-of-science/"
      },
      {
       "name": "Biomedical Physiology",
       "url": "https://vet.uga.edu/education/undergraduate-programs/b-s-in-biomedical-physiology/"
      },
      {
       "name": "Biomedical Sciences",
       "url": "https://grad.uga.edu/degree/ms-comparative-biomedical-sciences/"
      },
      {
       "name": "Veterinary Medicine",
       "url": "https://vet.uga.edu/education/dvm-program/"
      },
      {
       "name": "Food Animal Medicine",
       "url": "https://grad.uga.edu/degree/mfam-food-animal-medicine/"
      },
      {
       "name": "Toxicology",
       "url": "https://grad.uga.edu/degree/ms-toxicology-6/"
      }
     ],
     "group": "usg",
     "site": "https://www.uga.edu",
     "nearestCampus": "Athens",
     "miles": 47,
     "short": "UGA",
     "logo": "img/logos/university-of-georgia.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:University_of_Georgia_logo.svg"
    },
    {
     "name": "Dalton State College",
     "programs": [
      {
       "name": "Biology (BS), General Biology concentration",
       "url": "https://www.daltonstate.edu/program/biology-bs/"
      },
      {
       "name": "Biology (BS), Environmental Biology concentration",
       "url": "https://www.daltonstate.edu/program/biology-bs-environmental-sciences-concentration/"
      },
      {
       "name": "Biology (Minor)",
       "url": "http://catalog.daltonstate.edu/minors/biology/"
      },
      {
       "name": "Chemistry (BS), General Chemistry and Environmental Chemistry concentrations",
       "url": "https://www.daltonstate.edu/program/chemistry-bs/"
      },
      {
       "name": "Environmental & Sustainability Studies (BS)",
       "url": "https://www.daltonstate.edu/program/environmental-sustainability-studies-bs/"
      }
     ],
     "group": "usg",
     "site": "https://www.daltonstate.edu",
     "nearestCampus": "Dalton",
     "miles": 60,
     "logo": "img/logos/dalton-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Dalton_State_College_logo.png"
    },
    {
     "name": "University of West Georgia",
     "programs": [
      {
       "name": "Biology",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Chemistry — Pre-Professional",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Earth & Environmental Sciences",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Anthropology",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Interdisciplinary Studies — Forensic Science & Investigation Pathway",
       "url": "https://www.westga.edu/academics/programs.php"
      }
     ],
     "group": "usg",
     "site": "https://www.westga.edu",
     "nearestCampus": "Newnan",
     "miles": 70,
     "logo": "img/logos/university-of-west-georgia.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:UWG_Shield_Logo.png"
    },
    {
     "name": "Gordon State College",
     "programs": [
      {
       "name": "Biology (B.S.)",
       "url": "https://www.gordonstate.edu/academics/majors-and-programs/bachelor-of-science/biology/index.html"
      }
     ],
     "group": "usg",
     "site": "https://www.gordonstate.edu",
     "nearestCampus": "Barnesville",
     "miles": 81,
     "logo": "img/logos/gordon-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Gordanstatelogo.svg"
    },
    {
     "name": "Georgia College & State University",
     "programs": [
      {
       "name": "Biology (B.S.; Minor)",
       "url": "https://www.gcsu.edu/artsandsciences/biology/biology-bs"
      },
      {
       "name": "Chemistry (B.S., Biochemistry and Forensic Chemistry concentrations and Pre-Pharmacy track; Minor)",
       "url": "https://www.gcsu.edu/artsandsciences/chemphysmath/chemistry-bs"
      },
      {
       "name": "Environmental Sciences (B.S.; Minor)",
       "url": "https://www.gcsu.edu/artsandsciences/biology/environmental-science-bs"
      },
      {
       "name": "Geology (Minor)",
       "url": "https://www.gcsu.edu/artsandsciences/biology/geology-minor"
      }
     ],
     "group": "usg",
     "site": "https://www.gcsu.edu",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "logo": "img/logos/georgia-college-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_College_Seal_(Updated).png"
    },
    {
     "name": "Middle Georgia State University",
     "programs": [
      {
       "name": "Biology (B.S.)",
       "url": "https://www.mga.edu/programs/biology-bs.php"
      }
     ],
     "group": "usg",
     "site": "https://www.mga.edu",
     "nearestCampus": "Macon",
     "miles": 100,
     "short": "MGA",
     "logo": "img/logos/middle-georgia-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Middle_Georgia_State_University_logo.png"
    },
    {
     "name": "Fort Valley State University",
     "programs": [
      {
       "name": "Animal Science (Bachelor's; Master of Science)",
       "url": "https://www.fvsu.edu/academics/animal-science"
      },
      {
       "name": "Biology",
       "url": "https://www.fvsu.edu/academics/about-biology"
      },
      {
       "name": "Biotechnology (Master of Science)",
       "url": "https://www.fvsu.edu/academics/biotechnology"
      },
      {
       "name": "Chemistry",
       "url": "https://www.fvsu.edu/academics/about-chemistry"
      },
      {
       "name": "Fisheries Biology and Wildlife Conservation",
       "url": "https://www.fvsu.edu/academics/fisheries-biology-and-wildlife-conservation"
      },
      {
       "name": "Forensic Science (Biology; Chemistry)",
       "url": "https://www.fvsu.edu/academics/forensic-science"
      },
      {
       "name": "Plant Science",
       "url": "https://www.fvsu.edu/academics/plant-science"
      },
      {
       "name": "Veterinary Technology",
       "url": "https://www.fvsu.edu/academics/veterinary-technology"
      }
     ],
     "group": "usg",
     "site": "https://www.fvsu.edu",
     "nearestCampus": "Fort Valley",
     "miles": 117,
     "logo": "img/logos/fort-valley-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Fortvalley_state_univ_logo.png"
    },
    {
     "name": "Columbus State University",
     "programs": [
      {
       "name": "Biology (B.A.; B.S.; Minor)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/biology-ba.php"
      },
      {
       "name": "Chemistry (B.S.; Minor)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/chemistry-bs.php"
      },
      {
       "name": "Environmental Science (Minor)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/earth-and-space-science-bs.php"
      },
      {
       "name": "Natural Science (B.S. + M.S.; M.S.)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/earth-and-space-science-bs-to-ms.php"
      }
     ],
     "group": "usg",
     "site": "https://www.columbusstate.edu",
     "nearestCampus": "Columbus",
     "miles": 128,
     "short": "CSU",
     "logo": "img/logos/columbus-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Columbus_st_univ_simplelogo.png"
    },
    {
     "name": "Augusta University",
     "programs": [
      {
       "name": "Biology (BS)",
       "url": "https://www.augusta.edu/programs/biology-bs.php"
      },
      {
       "name": "Cell and Molecular Biology (BS)",
       "url": "https://www.augusta.edu/programs/cell-and-molecular-biology-bs.php"
      },
      {
       "name": "Chemistry (BS)",
       "url": "https://www.augusta.edu/programs/chemistry-bs.php"
      },
      {
       "name": "Neuroscience (BS; PhD)",
       "url": "https://www.augusta.edu/programs/chemistry-bs.php"
      },
      {
       "name": "Biological and Computational Math (MS)",
       "url": "https://www.augusta.edu/programs/biological-computational-mathematics-ms.php"
      },
      {
       "name": "Biomolecular Science (MS)",
       "url": "https://www.augusta.edu/programs/biomolecular-science-ms.php"
      },
      {
       "name": "Medical Physiology (MS)",
       "url": "https://www.augusta.edu/programs/medical-physiology-ms.php"
      },
      {
       "name": "Oral Biology (MS)",
       "url": "https://www.augusta.edu/programs/oral-biology-ms.php"
      },
      {
       "name": "Biochemistry and Cancer Biology (PhD)",
       "url": "https://www.augusta.edu/programs/biochemistry-cancer-biology-phd.php"
      },
      {
       "name": "Cellular Biology and Anatomy (PhD)",
       "url": "https://www.augusta.edu/programs/cellular-biology-anatomy-phd.php"
      },
      {
       "name": "Genomic Medicine (PhD)",
       "url": "https://www.augusta.edu/programs/genomic-medicine-phd.php"
      },
      {
       "name": "Molecular Oncology and Immunology (PhD)",
       "url": "https://www.augusta.edu/programs/molecular-oncology-immunology-phd.php"
      },
      {
       "name": "Oral Biology and Maxillofacial Pathology (PhD)",
       "url": "https://www.augusta.edu/programs/oral-biology-maxillofacial-pathology-phd.php"
      },
      {
       "name": "Pharmacology (PhD)",
       "url": "https://www.augusta.edu/programs/pharmacology-phd.php"
      },
      {
       "name": "Physiology (PhD)",
       "url": "https://www.augusta.edu/programs/physiology-phd.php"
      },
      {
       "name": "Vascular Biology",
       "url": "https://www.augusta.edu/programs/vascular-biology-phd.php"
      }
     ],
     "group": "usg",
     "site": "https://www.augusta.edu",
     "nearestCampus": "Augusta",
     "miles": 133,
     "logo": "img/logos/augusta-university.png"
    },
    {
     "name": "Georgia Southwestern State University",
     "programs": [
      {
       "name": "Biology (B.S.)",
       "url": "https://www.gsw.edu/arts-and-sciences/department-of-biology/biology"
      },
      {
       "name": "Chemistry (B.S.), Biochemistry and Forensics concentrations",
       "url": "https://www.gsw.edu/arts-and-sciences/chemistry-geology-physics/chemistry"
      },
      {
       "name": "Pre-Veterinary Medicine",
       "url": "https://www.gsw.edu/academics/professional/index"
      }
     ],
     "group": "usg",
     "site": "https://www.gsw.edu",
     "nearestCampus": "Americus",
     "miles": 150,
     "short": "GSW",
     "logo": "img/logos/georgia-southwestern-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:GASouthwesternU_seal.png"
    },
    {
     "name": "Georgia Southern University",
     "programs": [
      {
       "name": "Biology",
       "url": "https://www.georgiasouthern.edu/degrees/biology-major"
      },
      {
       "name": "Biochemistry",
       "url": "https://www.georgiasouthern.edu/degrees/bs-biochemistry"
      },
      {
       "name": "Biomedical Sciences",
       "url": "https://www.georgiasouthern.edu/degrees/bachelor-of-science-in-biomedical-sciences"
      },
      {
       "name": "Chemistry",
       "url": "https://www.georgiasouthern.edu/degrees/bs-chemistry"
      },
      {
       "name": "Environmental Science",
       "url": "https://www.georgiasouthern.edu/degrees/masters-in-environmental-science"
      },
      {
       "name": "Sustainability Science",
       "url": "https://www.georgiasouthern.edu/degrees/phd-in-materials-science"
      }
     ],
     "group": "usg",
     "site": "https://www.georgiasouthern.edu",
     "nearestCampus": "Swainsboro",
     "miles": 152,
     "short": "GS",
     "logo": "img/logos/georgia-southern-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Georgia_Southern_University_logo.svg"
    },
    {
     "name": "Albany State University",
     "programs": [
      {
       "name": "Biology (Bachelors)",
       "url": "https://www.asurams.edu/academic-affairs/program-listing.php"
      },
      {
       "name": "Forensic Science (Bachelors)",
       "url": "https://www.asurams.edu/academic-affairs/program-listing.php"
      },
      {
       "name": "Integrated Biotechnology (Masters)",
       "url": "https://www.asurams.edu/academic-affairs/program-listing.php"
      }
     ],
     "group": "usg",
     "site": "https://www.asurams.edu",
     "nearestCampus": "Albany",
     "miles": 184,
     "logo": "img/logos/albany-state.png"
    },
    {
     "name": "Abraham Baldwin Agricultural College",
     "programs": [
      {
       "name": "Agriculture (BS; Minor)",
       "url": "https://www.abac.edu/programs/school-agriculture-natural-resources/minor-agriculture.html"
      },
      {
       "name": "Agribusiness (BS; Minor)",
       "url": "https://www.abac.edu/programs/school-agriculture-natural-resources/minor-agribusiness.html"
      },
      {
       "name": "Biology (BS; Minor)",
       "url": "https://www.abac.edu/programs/school-nursing-health-natural-sciences/bs-biology.html"
      },
      {
       "name": "Environmental Horticulture (BS; Minor)",
       "url": "https://www.abac.edu/programs/school-agriculture-natural-resources/bs-environmental-horticulture.html"
      },
      {
       "name": "Natural Resource Management (BS)",
       "url": "https://www.abac.edu/programs/school-agriculture-natural-resources/bs-natural-resource-management.html"
      }
     ],
     "group": "usg",
     "site": "https://www.abac.edu",
     "nearestCampus": "Tifton",
     "miles": 193,
     "logo": "img/logos/abac.png"
    },
    {
     "name": "South Georgia State College",
     "programs": [
      {
       "name": "Agriculture (A.S.)",
       "url": "https://www.sgsc.edu/academics/agriculture"
      },
      {
       "name": "Biology (A.S.)",
       "url": "https://www.sgsc.edu/academics/biology"
      },
      {
       "name": "Chemistry (A.S.)",
       "url": "https://www.sgsc.edu/academics/chemistry"
      }
     ],
     "group": "usg",
     "site": "https://www.sgsc.edu",
     "nearestCampus": "Douglas",
     "miles": 202,
     "logo": "img/logos/south-georgia-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:SouthGeorgiaStateCollegeLogo.png"
    },
    {
     "name": "Savannah State University",
     "programs": [
      {
       "name": "Biology",
       "url": "https://savannahstate.edu/programs/biology/"
      },
      {
       "name": "Marine Sciences",
       "url": "https://savannahstate.edu/programs/marine-sciences/"
      },
      {
       "name": "Marine Sciences (MSMS)",
       "url": "https://savannahstate.edu/programs/marine-sciences-msms/"
      },
      {
       "name": "Forensic Sciences",
       "url": "https://savannahstate.edu/programs/forensic-sciences/"
      }
     ],
     "group": "usg",
     "site": "https://www.savannahstate.edu",
     "nearestCampus": "Savannah",
     "miles": 234,
     "logo": "img/logos/savannah-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Savannah_state_univ_logo.png"
    },
    {
     "name": "Valdosta State University",
     "programs": [
      {
       "name": "Biology, B.S.",
       "url": "https://www.valdosta.edu/programs/"
      },
      {
       "name": "Chemistry, B.S.",
       "url": "https://www.valdosta.edu/programs/"
      },
      {
       "name": "Environmental Geosciences, B.S.",
       "url": "https://www.valdosta.edu/programs/"
      },
      {
       "name": "Exercise Physiology, B.S.E.P.",
       "url": "https://www.valdosta.edu/programs/"
      },
      {
       "name": "Health Sciences, B.S.",
       "url": "https://www.valdosta.edu/programs/"
      }
     ],
     "group": "usg",
     "site": "https://www.valdosta.edu",
     "nearestCampus": "Valdosta",
     "miles": 238,
     "logo": "img/logos/valdosta-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Valdosta_university_logo.png"
    },
    {
     "name": "College of Coastal Georgia",
     "programs": [
      {
       "name": "Biological Science (BS), Biochemistry, Biomedical Science, Coastal Ecology, and Integrative Biology concentrations",
       "url": "https://www.ccga.edu/academics/artsandsciences/biologicalsciences/"
      },
      {
       "name": "Environmental Science (BS), Chemistry, Environmental Studies, Geology, Marine Science, Natural Science, Sustainability Policy and Management, and Wetlands Ecology concentrations",
       "url": "https://www.ccga.edu/academics/artsandsciences/environmentalscience/"
      },
      {
       "name": "Fundamentals of Coastal Geology and Integrated Coastal Geology (Certificates)",
       "url": "https://www.ccga.edu/academics/artsandsciences/environmentalscience/fundamentals-of-coastal-geology-certificate/"
      },
      {
       "name": "Scientific Diving (Certificate)",
       "url": "https://www.ccga.edu/academics/artsandsciences/environmentalscience/scientific-diving-certificate/"
      },
      {
       "name": "Wetland Science (Certificate)",
       "url": "https://www.ccga.edu/academics/artsandsciences/environmentalscience/wetland-science-certificate/"
      },
      {
       "name": "Interdisciplinary Studies (BS), Sciences concentration",
       "url": "https://www.ccga.edu/academics/artsandsciences/interdisciplinary-studies/"
      }
     ],
     "group": "usg",
     "site": "https://www.ccga.edu",
     "nearestCampus": "Brunswick",
     "miles": 260,
     "short": "CCGA",
     "logo": "img/logos/college-of-coastal-georgia.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:College_of_Coastal_Georgia_(seal).png"
    },
    {
     "name": "Brenau University",
     "programs": [
      {
       "name": "Bachelor of Science in Biology",
       "url": "https://www.brenau.edu/programs/bs-biology/"
      }
     ],
     "group": "private",
     "site": "https://www.brenau.edu/",
     "nearestCampus": "Gainesville",
     "miles": 18,
     "logo": "img/logos/brenau-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Brenau_University_logo.png"
    },
    {
     "name": "Reinhardt University",
     "programs": [
      {
       "name": "Biology",
       "url": "https://www.reinhardt.edu/academics/degrees-and-programs/biology/"
      },
      {
       "name": "Biology Concentrations",
       "url": "https://www.reinhardt.edu/academics/degrees-and-programs/biology-concentrations/"
      },
      {
       "name": "Chemistry (minor)",
       "url": "https://www.reinhardt.edu/?p=7740"
      },
      {
       "name": "Environmental Science",
       "url": "https://www.reinhardt.edu/?p=33408"
      }
     ],
     "group": "private",
     "site": "https://www.reinhardt.edu/",
     "nearestCampus": "Waleska",
     "miles": 25,
     "logo": "img/logos/reinhardt-university.png"
    },
    {
     "name": "Oglethorpe University",
     "programs": [
      {
       "name": "Biology",
       "url": "https://oglethorpe.edu/academics/programs/biology/"
      },
      {
       "name": "Biomedical Sciences",
       "url": "https://oglethorpe.edu/academics/programs/biomedical-sciences/"
      },
      {
       "name": "Biopsychology",
       "url": "https://oglethorpe.edu/academics/programs/biopsychology/"
      },
      {
       "name": "Chemistry",
       "url": "https://oglethorpe.edu/academics/programs/chemistry/"
      },
      {
       "name": "Environmental Studies",
       "url": "https://oglethorpe.edu/academics/programs/environmental-studies/"
      },
      {
       "name": "Pre-Veterinary Studies",
       "url": "https://oglethorpe.edu/academics/programs/pre-veterinary-studies/"
      }
     ],
     "group": "private",
     "site": "https://oglethorpe.edu/",
     "nearestCampus": "Brookhaven",
     "miles": 27,
     "logo": "img/logos/oglethorpe-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Oglethorpe_University_logo.png"
    },
    {
     "name": "Life University",
     "programs": [
      {
       "name": "Biology (Undergraduate, On Campus / Online)",
       "url": "https://www.life.edu/program-finder/"
      },
      {
       "name": "Anatomy and Physiology (Undergraduate, On Campus / Online)",
       "url": "https://www.life.edu/program-finder/"
      },
      {
       "name": "Biopsychology (Undergraduate, On Campus / Online)",
       "url": "https://www.life.edu/program-finder/"
      },
      {
       "name": "Environment and Sustainability (Undergraduate, On Campus)",
       "url": "https://www.life.edu/program-finder/"
      }
     ],
     "group": "private",
     "site": "https://www.life.edu/",
     "nearestCampus": "Marietta",
     "miles": 31,
     "logo": "img/logos/life-university.png"
    },
    {
     "name": "Emory University",
     "programs": [
      {
       "name": "Biology (Major)",
       "url": "https://apply.emory.edu/academics/degrees-programs/biology"
      },
      {
       "name": "Biophysics (Major)",
       "url": "https://apply.emory.edu/academics/degrees-programs/biophysics"
      },
      {
       "name": "Chemistry (Major)",
       "url": "https://apply.emory.edu/majors/chemistry.html"
      },
      {
       "name": "Physics for Life Sciences (Major)",
       "url": "https://catalog.college.emory.edu/academics/concentrations/majors/PHLFSCIBA.html"
      },
      {
       "name": "Neuroscience and Behavioral Biology (Major)",
       "url": "https://nbb.emory.edu/about"
      },
      {
       "name": "Anthropology and Human Biology (Major)",
       "url": "https://apply.emory.edu/academics/degrees-programs/anthropology-and-human-biology"
      },
      {
       "name": "Environmental Sciences (Major)",
       "url": "https://envs.emory.edu/undergraduate/index.html"
      },
      {
       "name": "Environmental Sciences (Minor)",
       "url": "https://envs.emory.edu/undergraduate/minors/envsmin.html"
      },
      {
       "name": "Environment and Sustainability Management",
       "url": "https://envs.emory.edu/undergraduate/management-concentration.html"
      },
      {
       "name": "Earth and Atmospheric Sciences (Minor)",
       "url": "https://envs.emory.edu/undergraduate/minors/index.html"
      },
      {
       "name": "Sustainability (Minor)",
       "url": "https://catalog.college.emory.edu/academics/concentrations/minors/SUSTAINMIN.html"
      },
      {
       "name": "Sustainability Sciences (Minor)",
       "url": "https://envs.emory.edu/undergraduate/minors/sustscimin.html"
      }
     ],
     "group": "private",
     "site": "https://www.emory.edu/",
     "nearestCampus": "Atlanta",
     "miles": 32,
     "logo": "img/logos/emory-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Emory_U_Logo.svg"
    },
    {
     "name": "Agnes Scott College",
     "programs": [
      {
       "name": "Biology (Major; Minor)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/biology/index.html"
      },
      {
       "name": "Biochemistry & Molecular Biology (Major)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/biochemistry-molecular-biology/index.html"
      },
      {
       "name": "Chemistry (Major; Minor)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/chemistry/index.html"
      },
      {
       "name": "Neuroscience (Major)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/neuroscience/index.html"
      },
      {
       "name": "Environmental & Sustainability Studies (Major; Minor)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/environmental-sustainability-studies/index.html"
      }
     ],
     "group": "private",
     "site": "https://www.agnesscott.edu/",
     "nearestCampus": "Decatur",
     "miles": 33,
     "logo": "img/logos/agnes-scott-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Agnes_Scott_College_wordmark.svg"
    },
    {
     "name": "Truett McConnell University",
     "programs": [
      {
       "name": "Forensic Science",
       "url": "https://tmu.edu/degrees/forensic-science/"
      },
      {
       "name": "Biology",
       "url": "https://tmu.edu/degrees/biology/"
      },
      {
       "name": "Exercise Science",
       "url": "https://tmu.edu/degrees/exercise-science/"
      }
     ],
     "group": "private",
     "site": "https://truett.edu/",
     "nearestCampus": "Cleveland",
     "miles": 33,
     "logo": "img/logos/truett-mcconnell-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Truett_McConnell_University_logo.svg"
    },
    {
     "name": "Savannah College of Art and Design",
     "programs": [
      {
       "name": "Equestrian Studies (B.A.)",
       "url": "https://www.scad.edu/academics/programs/equestrian-studies"
      }
     ],
     "group": "private",
     "site": "https://www.scad.edu/",
     "nearestCampus": "Atlanta",
     "miles": 34,
     "logo": "img/logos/savannah-college-of-art-and-design.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Scad_college_art_design_logo.png"
    },
    {
     "name": "Morehouse College",
     "programs": [
      {
       "name": "BS Biology",
       "url": "https://morehouse.edu/academics/majors/biology?hsLang=en"
      },
      {
       "name": "Neuroscience Minor",
       "url": "https://morehouse.edu/academics/majors/biology?hsLang=en"
      },
      {
       "name": "Environmental Studies Minor",
       "url": "https://morehouse.edu/academics/majors/biology?hsLang=en"
      }
     ],
     "group": "private",
     "site": "https://morehouse.edu/",
     "nearestCampus": "Atlanta",
     "miles": 37,
     "logo": "img/logos/morehouse-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Morehouse_college_textlogo.png"
    },
    {
     "name": "Spelman College",
     "programs": [
      {
       "name": "Biology Major",
       "url": "https://www.spelman.edu/academics/biology/index.html"
      },
      {
       "name": "Biochemistry Major",
       "url": "https://www.spelman.edu/academics/chemistry/index.html"
      },
      {
       "name": "Biochemistry Minor",
       "url": "https://www.spelman.edu/academics/chemistry/index.html"
      },
      {
       "name": "Environmental Sciences Major",
       "url": "https://www.spelman.edu/academics/environmental-science/index.html"
      },
      {
       "name": "Environmental Sciences Minor",
       "url": "https://www.spelman.edu/academics/environmental-science/index.html"
      },
      {
       "name": "Environmental Studies Major",
       "url": "https://www.spelman.edu/academics/environmental-studies/index.html"
      },
      {
       "name": "Environmental Studies Minor",
       "url": "https://www.spelman.edu/academics/environmental-studies/index.html"
      }
     ],
     "group": "private",
     "site": "https://www.spelman.edu/",
     "nearestCampus": "Atlanta",
     "miles": 37,
     "logo": "img/logos/spelman-college.png"
    },
    {
     "name": "Piedmont University",
     "programs": [
      {
       "name": "Biology",
       "url": "https://www.piedmont.edu/program/biology/"
      },
      {
       "name": "Chemistry",
       "url": "https://www.piedmont.edu/program/chemistry/"
      },
      {
       "name": "Environmental Science",
       "url": "https://www.piedmont.edu/program/environmental-science/"
      },
      {
       "name": "Forensic Science",
       "url": "https://www.piedmont.edu/program/forensic-science/"
      },
      {
       "name": "Laboratory Science",
       "url": "https://www.piedmont.edu/program/laboratory-science/"
      },
      {
       "name": "Neuroscience",
       "url": "https://www.piedmont.edu/program/neuroscience/"
      }
     ],
     "group": "private",
     "site": "https://www.piedmont.edu/",
     "nearestCampus": "Demorest",
     "miles": 40,
     "logo": "img/logos/piedmont-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Piedmont_University_2021_Logo.png"
    },
    {
     "name": "University of Toccoa Falls",
     "programs": [
      {
       "name": "Biology",
       "url": "https://tfc.edu/degree/biology/"
      },
      {
       "name": "Pre-Professional Biology",
       "url": "https://tfc.edu/degree/pre-professional-biology/"
      },
      {
       "name": "Agriculture & Conservation",
       "url": "https://tfc.edu/degree/agriculture-conservation/"
      },
      {
       "name": "Environmental Science & Sustainability",
       "url": "https://tfc.edu/degree/environmental-science-sustainability/"
      }
     ],
     "group": "private",
     "site": "https://tfc.edu/",
     "nearestCampus": "Toccoa Falls",
     "miles": 50,
     "logo": "img/logos/university-of-toccoa-falls.png"
    },
    {
     "name": "Young Harris College",
     "programs": [
      {
       "name": "Biology (BS)",
       "url": "https://www.yhc.edu/academics/majors-minors/biology-minor/"
      },
      {
       "name": "Chemistry (BS)",
       "url": "https://www.yhc.edu/academics/majors-minors/chemistry-ba/"
      },
      {
       "name": "Environmental Science (BS)",
       "url": "https://www.yhc.edu/academics/majors-minors/environmental-science/"
      }
     ],
     "group": "private",
     "site": "https://www.yhc.edu/",
     "nearestCampus": "Young Harris",
     "miles": 51,
     "logo": "img/logos/young-harris-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Young_harris_college_logo.png"
    },
    {
     "name": "Emmanuel University",
     "programs": [
      {
       "name": "Biology, BS",
       "url": "https://eu.edu/academics/degrees-programs/"
      },
      {
       "name": "Biology (Pre-Veterinary), BS",
       "url": "https://eu.edu/academics/degrees-programs/"
      },
      {
       "name": "Diversified Agriculture",
       "url": "https://eu.edu/academics/degrees-programs/"
      }
     ],
     "group": "private",
     "site": "https://eu.edu/",
     "nearestCampus": "Franklin Springs",
     "miles": 56,
     "logo": "img/logos/emmanuel-university.png"
    },
    {
     "name": "Berry College",
     "programs": [
      {
       "name": "Animal Science (Master of Science)",
       "url": "https://www.berry.edu/academics/graduate-studies/default.aspx"
      },
      {
       "name": "Biochemistry",
       "url": "https://www.berry.edu/academics/majors/chemistry/default.aspx"
      },
      {
       "name": "Biology",
       "url": "https://www.berry.edu/academics/majors/biology/default.aspx"
      },
      {
       "name": "Chemistry",
       "url": "https://www.berry.edu/academics/majors/chemistry/default.aspx"
      },
      {
       "name": "Environmental Science",
       "url": "https://www.berry.edu/academics/majors/environmental-science/default.aspx"
      },
      {
       "name": "Environmental Studies",
       "url": "https://www.berry.edu/academics/majors/environmental-studies/default.aspx"
      },
      {
       "name": "Geology",
       "url": "https://www.berry.edu/academics/majors/geology/default.aspx"
      },
      {
       "name": "Pre-Veterinary",
       "url": "https://www.berry.edu/academics/majors/pre-vet/default.aspx"
      }
     ],
     "group": "private",
     "site": "https://www.berry.edu/",
     "nearestCampus": "Mount Berry",
     "miles": 61,
     "logo": "img/logos/berry-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:BerryCollegeLogo.svg"
    },
    {
     "name": "Shorter University",
     "programs": [
      {
       "name": "Biochemistry (BS)",
       "url": "https://catalog.shorter.edu/preview_program.php?catoid=9&poid=2386&returnto=343"
      },
      {
       "name": "Chemistry (BS, Minor)",
       "url": "https://catalog.shorter.edu/preview_program.php?catoid=9&poid=2388&returnto=343"
      },
      {
       "name": "Ecology and Field Biology (BS)",
       "url": "https://catalog.shorter.edu/preview_program.php?catoid=9&poid=2392&returnto=343"
      }
     ],
     "group": "private",
     "site": "https://www.shorter.edu/",
     "nearestCampus": "Rome",
     "miles": 61,
     "logo": "img/logos/shorter-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Shorter_univ_simplelogo.png"
    },
    {
     "name": "Covenant College",
     "programs": [
      {
       "name": "Biology, General (Major, Minor)",
       "url": "https://covenant.edu/academics/biology/"
      },
      {
       "name": "Biology, Biomedical Concentration",
       "url": "https://covenant.edu/academics/biology/"
      },
      {
       "name": "Biology, Environmental Concentration",
       "url": "https://covenant.edu/academics/biology/"
      },
      {
       "name": "Chemistry, General (Major, Minor)",
       "url": "https://covenant.edu/academics/chemistry/"
      },
      {
       "name": "Chemistry, Biochemistry Concentration",
       "url": "https://covenant.edu/academics/chemistry/"
      },
      {
       "name": "Biochemistry (Minor)",
       "url": "https://covenant.edu/academics/chemistry/"
      },
      {
       "name": "Neuroscience (Minor)",
       "url": "https://covenant.edu/academics/biology/"
      },
      {
       "name": "Environmental Stewardship & Sustainability",
       "url": "https://covenant.edu/academics/biology/"
      }
     ],
     "group": "private",
     "site": "https://www.covenant.edu/",
     "nearestCampus": "Lookout Mountain",
     "miles": 87,
     "logo": "img/logos/covenant-college.png"
    },
    {
     "name": "Wesleyan College",
     "programs": [
      {
       "name": "Nursing (BSN)",
       "url": "https://www.wesleyancollege.edu/admission/nursing/admission-nursing.cfm"
      },
      {
       "name": "Psychology (BA, Minor)",
       "url": "https://www.wesleyancollege.edu/academics/undergraduate/majorsminors/Psychology-Major-Home-Page.cfm"
      },
      {
       "name": "Applied Psychology (Minor)",
       "url": "https://www.wesleyancollege.edu/academics/undergraduate/majorsminors/Psychology-Major-Home-Page.cfm"
      },
      {
       "name": "Healthcare Administration (Business Administration concentration, Minor)",
       "url": "https://www.wesleyancollege.edu/academics/undergraduate/majorsminors/Business-Administration-Major-Home-Page.cfm"
      },
      {
       "name": "Allied Health (Pre-Professional)",
       "url": "https://www.wesleyancollege.edu/academics/undergraduate/preprofessional/alliedhealth.cfm"
      },
      {
       "name": "Athletic Training (Pre-Professional)",
       "url": "https://www.wesleyancollege.edu/academics/undergraduate/preprofessional/athletictraining.cfm"
      },
      {
       "name": "Dentistry (Pre-Professional)",
       "url": "https://www.wesleyancollege.edu/academics/undergraduate/preprofessional/dentistry.cfm"
      },
      {
       "name": "Medicine (Pre-Professional)",
       "url": "https://www.wesleyancollege.edu/academics/undergraduate/preprofessional/premedical.cfm"
      },
      {
       "name": "Pharmacy (Pre-Professional)",
       "url": "https://www.wesleyancollege.edu/academics/undergraduate/preprofessional/pharmacy.cfm"
      }
     ],
     "group": "private",
     "site": "https://www.wesleyancollege.edu/",
     "nearestCampus": "Macon",
     "miles": 95,
     "logo": "img/logos/wesleyan-college.png"
    },
    {
     "name": "LaGrange College",
     "programs": [
      {
       "name": "Biology (Major)",
       "url": "https://www.lagrange.edu/academics/undergraduate/majors/biology/index.html"
      },
      {
       "name": "Biochemistry (Major)",
       "url": "https://www.lagrange.edu/academics/undergraduate/majors/biochemistry/index.html"
      },
      {
       "name": "Chemistry (Minor)",
       "url": "https://www.lagrange.edu/academics/undergraduate/minors/chemistry/index.html"
      },
      {
       "name": "Veterinary Medicine · course requirements",
       "url": "https://www.lagrange.edu/academics/undergraduate/preprofessional-advisement/index.html"
      }
     ],
     "group": "private",
     "site": "https://www.lagrange.edu/",
     "nearestCampus": "LaGrange",
     "miles": 97,
     "logo": "img/logos/lagrange-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:LaGrange_College_Wordmark.png"
    },
    {
     "name": "Mercer University",
     "programs": [
      {
       "name": "Biochemistry and Molecular Biology, B.S.",
       "url": "https://www.mercer.edu/academics/program-finder/"
      },
      {
       "name": "Biology, B.A. or B.S.",
       "url": "https://www.mercer.edu/academics/program-finder/"
      },
      {
       "name": "Biomedical Physics Minor",
       "url": "https://www.mercer.edu/academics/program-finder/"
      },
      {
       "name": "Chemistry, B.S.",
       "url": "https://www.mercer.edu/academics/program-finder/"
      },
      {
       "name": "Neuroscience, B.S.",
       "url": "https://www.mercer.edu/academics/program-finder/"
      },
      {
       "name": "Pharmaceutical Sciences, M.S.",
       "url": "https://www.mercer.edu/academics/program-finder/"
      },
      {
       "name": "Preclinical Sciences, M.S.",
       "url": "https://www.mercer.edu/academics/program-finder/"
      },
      {
       "name": "Pre-Veterinary Medicine",
       "url": "https://www.mercer.edu/academics/program-finder/"
      },
      {
       "name": "Pre-Medicine",
       "url": "https://www.mercer.edu/academics/program-finder/"
      },
      {
       "name": "Global Health Studies, B.A.",
       "url": "https://www.mercer.edu/academics/program-finder/"
      },
      {
       "name": "Environmental Studies Minor",
       "url": "https://www.mercer.edu/academics/program-finder/"
      }
     ],
     "group": "private",
     "site": "https://www.mercer.edu/",
     "nearestCampus": "Macon",
     "miles": 100,
     "logo": "img/logos/mercer-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Mercer_University_logo.png"
    },
    {
     "name": "Point University",
     "programs": [
      {
       "name": "Biology (B.S.)",
       "url": "https://point.edu/academics/"
      }
     ],
     "group": "private",
     "site": "https://point.edu/",
     "nearestCampus": "West Point",
     "miles": 111,
     "logo": "img/logos/point-university.png"
    },
    {
     "name": "Paine College",
     "programs": [
      {
       "name": "Biology (B.S.)",
       "url": "https://paine.edu/wp-content/uploads/2026/01/Academic-Catalog-AY-2023-2025-Final-as-of-09062023-static.pdf"
      }
     ],
     "group": "private",
     "site": "https://www.paine.edu/",
     "nearestCampus": "Augusta",
     "miles": 133,
     "logo": "img/logos/paine-college.png"
    },
    {
     "name": "Brewton-Parker College",
     "programs": [
      {
       "name": "Biology: Forensic Science Concentration (B.S.)",
       "url": "https://bpc.catalog.acalog.com/preview_program.php?catoid=3&poid=115&returnto=109"
      },
      {
       "name": "Biology (Minor)",
       "url": "https://bpc.catalog.acalog.com/preview_program.php?catoid=3&poid=115&returnto=109"
      },
      {
       "name": "Chemistry (Minor)",
       "url": "https://bpc.catalog.acalog.com/preview_program.php?catoid=3&poid=115&returnto=109"
      },
      {
       "name": "General Science (A.S., Minor)",
       "url": "https://bpc.catalog.acalog.com/preview_program.php?catoid=3&poid=115&returnto=109"
      }
     ],
     "group": "private",
     "site": "https://www.bpc.edu/",
     "nearestCampus": "Mount Vernon",
     "miles": 167,
     "logo": "img/logos/brewton-parker-college.png",
     "logoBg": "#f58e1e"
    },
    {
     "name": "Andrew College",
     "programs": [
      {
       "name": "Biological Sciences (A.S. Pathway)",
       "url": "https://www.andrewcollege.edu/academics/programs-of-study/"
      },
      {
       "name": "Agribusiness (BS; Minor)",
       "url": "https://www.andrewcollege.edu/academics/programs-of-study/"
      }
     ],
     "group": "private",
     "site": "https://www.andrewcollege.edu/",
     "nearestCampus": "Cuthbert",
     "miles": 174,
     "logo": "img/logos/andrew-college.png"
    },
    {
     "name": "Thomas University",
     "programs": [
      {
       "name": "Biology (Bachelor, Thomasville)",
       "url": "https://www.thomasu.edu/majors/"
      }
     ],
     "group": "private",
     "site": "https://www.thomasu.edu/",
     "nearestCampus": "Thomasville",
     "miles": 233,
     "logo": "img/logos/thomas-university.png"
    },
    {
     "name": "Georgia Military College",
     "programs": [
      {
       "name": "Biology (Associate)",
       "url": "https://www.gmc.edu/degree-programs/"
      },
      {
       "name": "Environmental Science & Water Resources Technology (Associate)",
       "url": "https://www.gmc.edu/degree-programs/"
      },
      {
       "name": "Forensic Laboratory Technology (Associate)",
       "url": "https://www.gmc.edu/degree-programs/"
      }
     ],
     "group": "other",
     "site": "https://www.gmc.edu/",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "logo": "img/logos/georgia-military-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Military_College_logo.png"
    }
   ]
  },
  "tech": {
   "source": "Georgia college and university technology & IT programs list",
   "note": "Program names are links to each school's website; check there for current details. Distances are straight-line miles from the center of Forsyth County to each school's closest campus.",
   "groups": {
    "usg": "University System of Georgia",
    "private": "Private colleges & universities in Georgia",
    "other": "Other Georgia colleges"
   },
   "colleges": [
    {
     "name": "University of North Georgia",
     "programs": [
      {
       "name": "Computer Science (B.S.)",
       "url": "https://ung.edu/degrees/bachelors/computer-science.php"
      },
      {
       "name": "Computer Science Endorsement",
       "url": "https://ung.edu/college-of-education/endorsements.php"
      },
      {
       "name": "Computer Science Pathway",
       "url": "https://ung.edu/degrees/associate/computer-science-pathway.php"
      },
      {
       "name": "Cybersecurity (B.S.)",
       "url": "https://ung.edu/degrees/bachelors/cybersecurity.php"
      },
      {
       "name": "Data Science Minor",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Information Assurance & Security Minor",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "Information Systems (B.B.A.)",
       "url": "https://ung.edu/degrees/bachelors/computer-information-systems.php"
      },
      {
       "name": "Machine Learning Minor",
       "url": "https://ung.edu/degrees/minor/machine-learning.php"
      },
      {
       "name": "Mobile App Development Minor",
       "url": "https://ung.edu/degrees/index.php"
      },
      {
       "name": "FinTech Minor",
       "url": "https://ung.edu/degrees/minor/fintech.php"
      },
      {
       "name": "Geographic Information Science Certificate",
       "url": "https://ung.edu/degrees/certificate/geographic-information-science.php"
      },
      {
       "name": "Geospatial Intelligence Certificate",
       "url": "https://ung.edu/degrees/certificate/geospatial-intelligence-certificate.php"
      },
      {
       "name": "Geospatial Science & Technology Graduate Certificate",
       "url": "https://ung.edu/degrees/graduate/geospatial-science-technology-certificate.php"
      },
      {
       "name": "Geospatial Science and Technology Minor",
       "url": "https://ung.edu/institute-environmental-spatial-analysis/academic-programs/minors/index.php"
      },
      {
       "name": "Spatial Information & Data Sciences (M.S.)",
       "url": "https://ung.edu/institute-environmental-spatial-analysis/academic-programs/index.php"
      },
      {
       "name": "Technology Leadership Graduate Certificate",
       "url": "https://ung.edu/degrees/graduate/technology-leadership-certificate.php"
      },
      {
       "name": "Technology Management (B.A.S.)",
       "url": "https://ung.edu/degrees/bachelors/technology-management.php"
      },
      {
       "name": "Digital Design & Fabrication Certificate",
       "url": "https://ung.edu/degrees/certificate/digital-design-fabrication.php"
      },
      {
       "name": "Digital Design & Fabrication Minor",
       "url": "https://ung.edu/degrees/minor/digital-design-fabrication.php"
      },
      {
       "name": "Digital Arts Minor",
       "url": "https://ung.edu/visual-arts/degrees-programs/index.php"
      },
      {
       "name": "Game Studies Minor",
       "url": "https://ung.edu/degrees/minor/game-studies.php"
      }
     ],
     "group": "usg",
     "site": "https://ung.edu",
     "nearestCampus": "Cumming",
     "miles": 2,
     "logo": "img/logos/ung.png",
     "logoFill": true
    },
    {
     "name": "Georgia State University",
     "programs": [
      {
       "name": "Computer Information Systems (B.B.A.)",
       "url": "https://admissions.gsu.edu/program/computer-information-systems-bba/?utm_source=gsu-intelligence-search&utm_medium=search-only-embed&utm_campaign=ug-admissions&utm_content=result"
      },
      {
       "name": "Computer Science Pathway (A.S.)",
       "url": "https://admissions.gsu.edu/program/computer-science-as/?utm_source=gsu-intelligence-search&utm_medium=search-only-embed&utm_campaign=ug-admissions&utm_content=result"
      },
      {
       "name": "Computer Science (B.S.; B.S./M.S.)",
       "url": "https://admissions.gsu.edu/program/computer-science-bs-ms/?utm_source=gsu-intelligence-search&utm_medium=search-only-embed&utm_campaign=ug-admissions&utm_content=result"
      },
      {
       "name": "Data Science (B.S.; Certificate)",
       "url": "https://admissions.gsu.edu/program/data-science-bs/?utm_source=gsu-intelligence-search&utm_medium=search-only-embed&utm_campaign=ug-admissions&utm_content=result"
      },
      {
       "name": "Geographic Information Science (Certificate)",
       "url": "https://admissions.gsu.edu/program/geosciences-certificate-in-geographic-information-science/?utm_source=gsu-intelligence-search&utm_medium=search-only-embed&utm_campaign=ug-admissions&utm_content=result"
      },
      {
       "name": "Game Design (B.A.) and Game Development (B.S.)",
       "url": "https://admissions.gsu.edu/program/game-design-ba/?utm_source=gsu-intelligence-search&utm_medium=search-only-embed&utm_campaign=ug-admissions&utm_content=result"
      },
      {
       "name": "Information Technology (BIT)",
       "url": "https://admissions.gsu.edu/program/bit/?utm_source=gsu-intelligence-search&utm_medium=search-only-embed&utm_campaign=ug-admissions&utm_content=result"
      },
      {
       "name": "Social Science Data Analytics (Certificate)",
       "url": "https://admissions.gsu.edu/program/ssda-undergraduate-certificate/?utm_source=gsu-intelligence-search&utm_medium=search-only-embed&utm_campaign=ug-admissions&utm_content=result"
      }
     ],
     "group": "usg",
     "site": "https://www.gsu.edu",
     "nearestCampus": "Alpharetta",
     "miles": 14,
     "short": "GSU",
     "logo": "img/logos/georgia-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_State_University_Logo.svg"
    },
    {
     "name": "Georgia Gwinnett College",
     "programs": [
      {
       "name": "Information Technology (B.S.; Minor)",
       "url": "https://www.ggc.edu/academics/information-technology"
      },
      {
       "name": "Management Information Systems (B.S.)",
       "url": "https://www.ggc.edu/academics/management-information-systems"
      },
      {
       "name": "Cybersecurity (Certificate)",
       "url": "https://catalog.ggc.edu/preview_program.php?catoid=55&poid=2404&_gl=1*50bxuo*_ga*MTI3NTY4MDg1OC4xNzkwOTU4NjQw*_ga_E559LJ4MFH*czE3OTI3ODU2NDkkbzIkZzEkdDE3OTI3ODYzMTkkajUzJGwwJGgw&_ga=2.206563476.646473437.1792785650-1275680858.1790958640"
      },
      {
       "name": "Business Intelligence (Certificate)",
       "url": "https://catalog.ggc.edu/preview_program.php?catoid=55&poid=2406&_gl=1*u0o79t*_ga*MTI3NTY4MDg1OC4xNzkwOTU4NjQw*_ga_E559LJ4MFH*czE3OTI3ODU2NDkkbzIkZzEkdDE3OTI3ODYzMzYkajM2JGwwJGgw&_ga=2.206563476.646473437.1792785650-1275680858.1790958640"
      },
      {
       "name": "Mathematics (B.S.; Minor)",
       "url": "https://www.ggc.edu/academics/mathematics"
      },
      {
       "name": "Statistics (Minor)",
       "url": "https://catalog.ggc.edu/preview_program.php?catoid=55&poid=2449&_gl=1*12abwye*_ga*MTI3NTY4MDg1OC4xNzkwOTU4NjQw*_ga_E559LJ4MFH*czE3OTI3ODU2NDkkbzIkZzEkdDE3OTI3ODYzNzUkajU5JGwwJGgw&_ga=2.185666478.646473437.1792785650-1275680858.1790958640"
      },
      {
       "name": "Geography (Minor)",
       "url": "https://catalog.ggc.edu/preview_program.php?catoid=55&poid=2430&_gl=1*1u8il2r*_ga*MTI3NTY4MDg1OC4xNzkwOTU4NjQw*_ga_E559LJ4MFH*czE3OTI3ODU2NDkkbzIkZzEkdDE3OTI3ODY0MDkkajI1JGwwJGgw&_ga=2.185666478.646473437.1792785650-1275680858.1790958640"
      },
      {
       "name": "Professional Editing for Film and Television (Nexus)",
       "url": "https://www.ggc.edu/academics/school-of-liberal-arts/professional-editing-for-film-and-television"
      },
      {
       "name": "Professional Sound Design (Nexus)",
       "url": "https://www.ggc.edu/academics/school-of-liberal-arts/professional-sound-design"
      }
     ],
     "group": "usg",
     "site": "https://www.ggc.edu",
     "nearestCampus": "Lawrenceville",
     "miles": 18,
     "logo": "img/logos/georgia-gwinnett-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Georgia_Gwinnett_College_logo.png"
    },
    {
     "name": "Kennesaw State University",
     "programs": [
      {
       "name": "Artificial Intelligence (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/artificial-intelligence.php"
      },
      {
       "name": "Computer Engineering (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/computer-engineering.php"
      },
      {
       "name": "Computer Game Design and Development (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/computer-game-design.php"
      },
      {
       "name": "Computer Science (BS)",
       "url": "https://www.kennesaw.edu/bachelor-degrees/computer-science/"
      },
      {
       "name": "Cybersecurity (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/cybersecurity.php"
      },
      {
       "name": "Data Science and Analytics (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/data-science-analytics.php"
      },
      {
       "name": "Financial Technologies (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/fintech.php"
      },
      {
       "name": "Geospatial Sciences (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/geospatial-sciences.php"
      },
      {
       "name": "Information Technology (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/information-technology.php"
      },
      {
       "name": "Information Technology (BAS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/information-technology-applied-science.php"
      },
      {
       "name": "Information Systems (BBA)",
       "url": "https://kennesaw.edu/degrees-programs/bachelor-degrees/information-systems.php"
      },
      {
       "name": "Software Engineering (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/software-engineering.php"
      },
      {
       "name": "Artificial Intelligence (MS)",
       "url": "https://kennesaw.edu/degrees-programs/master-degrees/artifical-intelligence.php"
      },
      {
       "name": "Computer Science (MS)",
       "url": "https://kennesaw.edu/degrees-programs/master-degrees/computer-science.php"
      },
      {
       "name": "Cybersecurity (MS)",
       "url": "https://www.kennesaw.edu/master-degrees/cybersecurity/index.php"
      },
      {
       "name": "Data Science and Analytics (MS)",
       "url": "https://kennesaw.edu/master-degrees/applied-statistics-analytics/index.php"
      },
      {
       "name": "Digital Financial Technologies (MS)",
       "url": "https://kennesaw.edu/degrees-programs/master-degrees/fintech.php"
      },
      {
       "name": "Information Technology (MS)",
       "url": "https://www.kennesaw.edu/master-degrees/information-technology"
      },
      {
       "name": "Software Engineering (MS)",
       "url": "https://kennesaw.edu/master-degrees/software-engineering/index.php"
      },
      {
       "name": "Technology Management and Leadership (MSTML)",
       "url": "https://www.kennesaw.edu/master-degrees/information-systems/index.php"
      },
      {
       "name": "MBA–MSTML Dual Degree",
       "url": "https://campus.kennesaw.edu/colleges-departments/coles/degrees-programs/graduate/mba/programs/dual-mba-mstml.php"
      }
     ],
     "group": "usg",
     "site": "https://www.kennesaw.edu",
     "nearestCampus": "Kennesaw",
     "miles": 29,
     "logo": "img/logos/kennesaw-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Kennesaw_State_University.svg"
    },
    {
     "name": "Georgia Highlands College",
     "programs": [
      {
       "name": "Computer Science Pathway (A.S.)",
       "url": "https://www.highlands.edu/areas-of-study/computer-science-program/"
      },
      {
       "name": "Computer Information Systems Pathway (A.S.)",
       "url": "https://www.highlands.edu/areas-of-study/computer-information-systems-program/"
      },
      {
       "name": "Financial Technology Pathway (A.S.)",
       "url": "https://www.highlands.edu/areas-of-study/financial-technology-pathway/"
      },
      {
       "name": "Mathematics Pathway (A.S.)",
       "url": "https://www.highlands.edu/areas-of-study/mathematics-program/"
      },
      {
       "name": "Digital Media & Communication (B.S.)",
       "url": "https://www.highlands.edu/academic-programs/bachelor-science-digital-media-and-communication/"
      },
      {
       "name": "Graphic Design Pathway (A.A.)",
       "url": "https://www.highlands.edu/areas-of-study/graphic-design-pathway"
      }
     ],
     "group": "usg",
     "site": "https://www.highlands.edu",
     "nearestCampus": "Marietta",
     "miles": 29,
     "logo": "img/logos/georgia-highlands-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Highlands_College_wordmark.png"
    },
    {
     "name": "Georgia Institute of Technology",
     "programs": [
      {
       "name": "Algorithms, Combinatorics, and Optimization (PhD)",
       "url": "https://catalog.gatech.edu/programs/algorithms-combinatorics-optimization-phd/"
      },
      {
       "name": "Analytics (MS)",
       "url": "https://catalog.gatech.edu/programs/analytics-ms"
      },
      {
       "name": "Applications of Artificial Intelligence and Machine Learning (Minor)",
       "url": "https://coe.gatech.edu/minors"
      },
      {
       "name": "Computation and Cognition (Minor)",
       "url": "https://psychology.gatech.edu/node/9890"
      },
      {
       "name": "Computational Data Analysis (Minor)",
       "url": "https://catalog.gatech.edu/programs/minor-computational-data-analysis"
      },
      {
       "name": "Computational Media (BS)",
       "url": "https://catalog.gatech.edu/programs/computational-media-bs/"
      },
      {
       "name": "Computational Media & Digital Media (BS/MS)",
       "url": "https://dm.lmc.gatech.edu/"
      },
      {
       "name": "Computational Science and Engineering (MS) · Computational Science and Engineering (PhD)",
       "url": "https://catalog.gatech.edu/programs/computational-science-engineering-ms/"
      },
      {
       "name": "Computer Engineering (BS)",
       "url": "https://catalog.gatech.edu/programs/computer-engineering-bs/"
      },
      {
       "name": "Computer Science (BS) · Computer Science (MS) · Computer Science (PhD)",
       "url": "https://catalog.gatech.edu/programs/computer-science-bs"
      },
      {
       "name": "Cybersecurity (MS)",
       "url": "https://catalog.gatech.edu/programs/cybersecurity-ms/"
      },
      {
       "name": "Digital Media (MS) · Digital Media (PhD)",
       "url": "https://catalog.gatech.edu/programs/digital-media-ms"
      },
      {
       "name": "Geographic Information Science and Technology (MS)",
       "url": "https://catalog.gatech.edu/programs/gist-ms"
      },
      {
       "name": "Human-Centered Computing (PhD)",
       "url": "https://catalog.gatech.edu/programs/human-centered-computing-phd"
      },
      {
       "name": "Human-Computer Interaction (MS)",
       "url": "https://catalog.gatech.edu/programs/human-computer-interaction-ms/"
      },
      {
       "name": "Machine Learning (PhD)",
       "url": "https://catalog.gatech.edu/programs/machine-learning-phd/"
      },
      {
       "name": "Mathematics and Computing (BS)",
       "url": "https://sciences.gatech.edu/undergraduate-studies-mathematics-computing"
      },
      {
       "name": "Quantum Sciences and Technology (Minor)",
       "url": "https://catalog.gatech.edu/programs/minor-quantum-sciences-technology"
      },
      {
       "name": "Scientific and Engineering Computing (Minor)",
       "url": "https://catalog.gatech.edu/programs/minor-scientific-engineering-computing/"
      }
     ],
     "group": "usg",
     "site": "https://www.gatech.edu",
     "nearestCampus": "Atlanta",
     "miles": 35,
     "short": "GT",
     "logo": "img/logos/georgia-institute-of-technology.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Tech_logo_2021.svg"
    },
    {
     "name": "Atlanta Metropolitan State College",
     "programs": [
      {
       "name": "Business Administration, Financial Technology (B.B.A.)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Financial Technology (A.S., eMajor)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Financial Technology (A.S. and B.B.A. Certificates)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Computer Information Systems (A.S. Pathway)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Cyber Security (A.S. Pathway; Certificate)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Information Technology (Certificate)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Digital Entertainment, eSports, and Game Development (Certificate)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Film & Television Post-Production (Certificate)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      }
     ],
     "group": "usg",
     "site": "https://www.atlm.edu",
     "nearestCampus": "Atlanta",
     "miles": 39,
     "logo": "img/logos/atlanta-metropolitan.png"
    },
    {
     "name": "Clayton State University",
     "programs": [
      {
       "name": "Data Analytics for Business Decision Making (Minor)",
       "url": "https://catalog.clayton.edu/academic-catalog/business/accounting-finance-economics/data-analytics-minor/"
      },
      {
       "name": "FinTech (Minor)",
       "url": "https://catalog.clayton.edu/academic-catalog/business/accounting-finance-economics/fintech-minor/"
      },
      {
       "name": "BIT with MS in Cyber Technology",
       "url": "https://catalog.clayton.edu/academic-catalog/information-mathematical-sciences/combined_degrees/bit_msct/"
      },
      {
       "name": "BIT with MS in Data Science",
       "url": "https://catalog.clayton.edu/academic-catalog/information-mathematical-sciences/combined_degrees/bit_msds/"
      },
      {
       "name": "BS in Computer Science with MS in Cyber Technology",
       "url": "https://catalog.clayton.edu/academic-catalog/information-mathematical-sciences/combined_degrees/bscs_msct/"
      },
      {
       "name": "BSCS with MS in Data Science",
       "url": "https://catalog.clayton.edu/academic-catalog/information-mathematical-sciences/combined_degrees/bscs_msds/"
      },
      {
       "name": "Cyber Technology (MS)",
       "url": "https://catalog.clayton.edu/academic-catalog/graduate-studies/cyber-technology-ms/"
      },
      {
       "name": "Data Science (MS)",
       "url": "https://catalog.clayton.edu/academic-catalog/graduate-studies/data-science-ms/"
      },
      {
       "name": "Bachelor of Science in Cybersecurity",
       "url": "https://catalog.clayton.edu/academic-catalog/information-mathematical-sciences/computer-science-information-technology/cybersecurity-bs/"
      },
      {
       "name": "Cybersecurity (Certificate)",
       "url": "https://catalog.clayton.edu/academic-catalog/information-mathematical-sciences/computer-science-information-technology/cybersecurity-certificate/"
      },
      {
       "name": "Artificial Intelligence (Certificate)",
       "url": "https://catalog.clayton.edu/academic-catalog/information-mathematical-sciences/computer-science-information-technology/artificial-intelligence-certificate/"
      },
      {
       "name": "Information Technology (AAS)",
       "url": "https://catalog.clayton.edu/academic-catalog/information-mathematical-sciences/computer-science-information-technology/information-technology-aas/"
      },
      {
       "name": "Information Technology (BIT)",
       "url": "https://catalog.clayton.edu/academic-catalog/information-mathematical-sciences/computer-science-information-technology/information-technology-bit/"
      },
      {
       "name": "Information Technology (Minor)",
       "url": "https://catalog.clayton.edu/academic-catalog/information-mathematical-sciences/computer-science-information-technology/information-technology-minor/"
      },
      {
       "name": "Computer Science (BS)",
       "url": "https://catalog.clayton.edu/academic-catalog/information-mathematical-sciences/computer-science-information-technology/computer-science-bs/"
      }
     ],
     "group": "usg",
     "site": "https://www.clayton.edu",
     "nearestCampus": "Morrow",
     "miles": 46,
     "short": "CLSU",
     "logo": "img/logos/clayton-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Clayton_state_university_textlogo.png"
    },
    {
     "name": "University of Georgia",
     "programs": [
      {
       "name": "Graphic Design",
       "url": "https://art.uga.edu/programs/graphic-design/"
      },
      {
       "name": "Scientific Illustration",
       "url": "https://franklin.uga.edu/majors-degrees/art-area-emphasis-scientific-illustration-bfa"
      },
      {
       "name": "Journalism and Digital Media",
       "url": "https://grady.uga.edu/academics/journalism/"
      },
      {
       "name": "Advertising",
       "url": "https://grady.uga.edu/academics/advertising-public-relations/"
      },
      {
       "name": "Communication Studies",
       "url": "https://www.franklin.uga.edu/majors-degrees/communication-studies-ab"
      },
      {
       "name": "Digital Media",
       "url": "https://grady.uga.edu/certificates/new-media-certificate/"
      },
      {
       "name": "User Experience / UX-related programs",
       "url": "https://grady.uga.edu/certificates/new-media-certificate/"
      },
      {
       "name": "Management Information Systems",
       "url": "https://www.terry.uga.edu/majors-and-minor/management-information-systems/"
      },
      {
       "name": "Business Analytics, M.S.",
       "url": "https://www.terry.uga.edu/msba/"
      },
      {
       "name": "Marketing Analytics",
       "url": "https://www.terry.uga.edu/mmr/"
      },
      {
       "name": "Applied Consumer Analytics",
       "url": "https://www.fcs.uga.edu/fhce/applied-consumer-analytics"
      },
      {
       "name": "Geography",
       "url": "https://geography.uga.edu/majors-degrees/content/geography-bachelor-science-bs"
      },
      {
       "name": "Geographic Information Science",
       "url": "https://geography.uga.edu/geographic-information-science"
      },
      {
       "name": "Geospatial Information Science",
       "url": "https://geography.uga.edu/geographic-information-science-0"
      },
      {
       "name": "Computer Systems Engineering",
       "url": "https://engineering.uga.edu/degree/bs-computer-systems-engineering/"
      },
      {
       "name": "Electrical and Electronics Engineering",
       "url": "https://engineering.uga.edu/degree/bs-electrical-electronics-engineering/"
      },
      {
       "name": "Computer Science",
       "url": "https://computing.uga.edu/majors-degrees/content/computer-science-bs"
      },
      {
       "name": "Data Science",
       "url": "https://computing.uga.edu/majors-degrees/content/data-science-bs"
      },
      {
       "name": "Artificial Intelligence",
       "url": "https://cs.uga.edu/artificial-intelligence-opportunities-school-computing"
      },
      {
       "name": "Cybersecurity",
       "url": "https://computing.uga.edu/master-science-cybersecurity-and-privacy"
      },
      {
       "name": "Data Analytics",
       "url": "https://computing.uga.edu/applied-data-science-certificate-requirements"
      },
      {
       "name": "Statistics",
       "url": "https://www.franklin.uga.edu/statistics-bs"
      }
     ],
     "group": "usg",
     "site": "https://www.uga.edu",
     "nearestCampus": "Athens",
     "miles": 47,
     "short": "UGA",
     "logo": "img/logos/university-of-georgia.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:University_of_Georgia_logo.svg"
    },
    {
     "name": "Dalton State College",
     "programs": [
      {
       "name": "Information Technology (BAS)",
       "url": "https://www.daltonstate.edu/program/information-technology-bas/"
      },
      {
       "name": "Management Information Systems (BBA)",
       "url": "https://www.daltonstate.edu/program/management-information-systems-bba/"
      },
      {
       "name": "General Studies (AS), Computer Science Pathway",
       "url": "https://www.daltonstate.edu/program/general-studies-as-computer-science-pathway/"
      },
      {
       "name": "Mathematics (BS)",
       "url": "https://www.daltonstate.edu/program/mathematics-bs/"
      },
      {
       "name": "Mathematics (BS), Actuarial Science concentration",
       "url": "https://www.daltonstate.edu/program/mathematics-bs-actuarial-science-concentration/"
      },
      {
       "name": "Mathematics (Minor)",
       "url": "http://catalog.daltonstate.edu/minors/mathematics/"
      },
      {
       "name": "Business Analytics (Minor)",
       "url": "http://catalog.daltonstate.edu/minors/businessanalytics/index.html"
      },
      {
       "name": "Financial Technology (Minor, Online)",
       "url": "https://www.daltonstate.edu/program/financial-technology-minor-online/"
      },
      {
       "name": "Communication (BA), Digital/Social Media concentration",
       "url": "https://www.daltonstate.edu/program/communication-ba/"
      }
     ],
     "group": "usg",
     "site": "https://www.daltonstate.edu",
     "nearestCampus": "Dalton",
     "miles": 60,
     "logo": "img/logos/dalton-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Dalton_State_College_logo.png"
    },
    {
     "name": "University of West Georgia",
     "programs": [
      {
       "name": "Computer Science",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Computing",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Data Intelligence & Business Analytics",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Management Information Systems",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Mathematics — Applied Statistics & Data Analytics",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Physics — Computational Physics",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Earth & Environmental Sciences — Geographic Information Systems",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Interdisciplinary Studies — Data Science Pathway",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Interdisciplinary Studies — Materials Science Pathway",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Interdisciplinary Studies — Film Pathway",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Mass Communications — Digital Media & Entertainment",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Film & Video Production",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Art — Animation, Illustration & Digital Arts",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Art — Graphic Design",
       "url": "https://www.westga.edu/academics/programs.php"
      },
      {
       "name": "Theatre — Design/Technology Concentration",
       "url": "https://www.westga.edu/academics/programs.php"
      }
     ],
     "group": "usg",
     "site": "https://www.westga.edu",
     "nearestCampus": "Newnan",
     "miles": 70,
     "logo": "img/logos/university-of-west-georgia.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:UWG_Shield_Logo.png"
    },
    {
     "name": "Gordon State College",
     "programs": [
      {
       "name": "Information Technology (A.S.)",
       "url": "https://www.gordonstate.edu/academics/majors-and-programs/associate-of-science/information-technology/index.html"
      }
     ],
     "group": "usg",
     "site": "https://www.gordonstate.edu",
     "nearestCampus": "Barnesville",
     "miles": 81,
     "logo": "img/logos/gordon-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Gordanstatelogo.svg"
    },
    {
     "name": "Georgia College & State University",
     "programs": [
      {
       "name": "Computer Science (B.S.; Minor)",
       "url": "https://www.gcsu.edu/business/iscs/bs-computer-science"
      },
      {
       "name": "Data Science (B.S.)",
       "url": "https://www.gcsu.edu/business/iscs/data-science-bs"
      },
      {
       "name": "Management Information Systems (B.B.A.; Minor)",
       "url": "https://www.gcsu.edu/business/iscs/bba-management-information-systems"
      },
      {
       "name": "Mathematics (B.S.; Minor)",
       "url": "https://www.gcsu.edu/artsandsciences/chemphysmath/mathematics-bs"
      },
      {
       "name": "Geography (B.A.; Minor)",
       "url": "https://www.gcsu.edu/artsandsciences/history/geography-ba"
      },
      {
       "name": "Graphic Design (Minor)",
       "url": "https://www.gcsu.edu/artsandsciences/art/graphic-design-minor"
      },
      {
       "name": "Creative Music Media (Minor)",
       "url": "https://www.gcsu.edu/artsandsciences/music/creative-music-media-minor"
      },
      {
       "name": "Information Studies (Minor)",
       "url": "https://www.gcsu.edu/library/information-studies-minor"
      }
     ],
     "group": "usg",
     "site": "https://www.gcsu.edu",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "logo": "img/logos/georgia-college-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_College_Seal_(Updated).png"
    },
    {
     "name": "Middle Georgia State University",
     "programs": [
      {
       "name": "Applied Artificial Intelligence (B.S.), Data Science, Project Leadership, and Advanced AI concentrations",
       "url": "https://www.mga.edu/programs/applied-ai-bs.php"
      },
      {
       "name": "Computer Science (A.S.; B.S., Human Computer Interaction concentration)",
       "url": "https://www.mga.edu/computing/computer-science/index.php"
      },
      {
       "name": "Information Technology (B.S.), Cyber Forensics, Cybersecurity, Data Analytics, Financial Technology, Health Informatics, Integrated Digital Media and Game Design, Networking Technologies and Administration, Software Engineering, Technology Entrepreneurship, and Web Applications Development concentrations",
       "url": "https://www.mga.edu/programs/information-technology-bs.php"
      },
      {
       "name": "Financial Technology (A.S.)",
       "url": "https://www.mga.edu/computing/information-technology/emajor/index.php"
      },
      {
       "name": "Mathematics (B.S.), Applied Statistics and General Mathematics concentrations",
       "url": "https://www.mga.edu/computing/mathematics-statistics/index.php"
      },
      {
       "name": "Applied Art and Design (B.A.), Digital Media, Graphic Design, and Multimedia concentrations",
       "url": "https://www.mga.edu/programs/applied-art/index.php"
      },
      {
       "name": "Music (B.A.), Production concentration",
       "url": "https://www.mga.edu/programs/music/about.php"
      }
     ],
     "group": "usg",
     "site": "https://www.mga.edu",
     "nearestCampus": "Macon",
     "miles": 100,
     "short": "MGA",
     "logo": "img/logos/middle-georgia-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Middle_Georgia_State_University_logo.png"
    },
    {
     "name": "Fort Valley State University",
     "programs": [
      {
       "name": "Computer Science",
       "url": "https://www.fvsu.edu/academics/computer-science"
      },
      {
       "name": "Applied Statistics (Minor)",
       "url": "https://www.fvsu.edu/academics/applied-statistics"
      }
     ],
     "group": "usg",
     "site": "https://www.fvsu.edu",
     "nearestCampus": "Fort Valley",
     "miles": 117,
     "logo": "img/logos/fort-valley-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Fortvalley_state_univ_logo.png"
    },
    {
     "name": "Columbus State University",
     "programs": [
      {
       "name": "Computer Science (B.S.; M.S.; Minor)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/computer-science-applied-ms.php"
      },
      {
       "name": "Cybersecurity (Cert.; Adv. Cert.; B.S.; M.S.; Nexus)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/cybersecurity-bs.php"
      },
      {
       "name": "Data Analytics (Cert.; Minor)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/data-analytics-undergraduate-certificate.php"
      },
      {
       "name": "Geographic Information Systems (Cert.)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/geographic-information-systems-and-science-certificate.php"
      },
      {
       "name": "Information Technology (B.S.)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/information-technology-bs.php"
      },
      {
       "name": "Management Information Systems (B.B.A.; Minor)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/management-information-systems-bba.php"
      }
     ],
     "group": "usg",
     "site": "https://www.columbusstate.edu",
     "nearestCampus": "Columbus",
     "miles": 128,
     "short": "CSU",
     "logo": "img/logos/columbus-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Columbus_st_univ_simplelogo.png"
    },
    {
     "name": "Augusta University",
     "programs": [
      {
       "name": "Computer Science (BS; MS)",
       "url": "https://www.augusta.edu/programs/computer-science-bs.php"
      },
      {
       "name": "Cyber Operations (BS)",
       "url": "https://www.augusta.edu/programs/cyber-operations-bs.php"
      },
      {
       "name": "Cybersecurity (BS)",
       "url": "https://www.augusta.edu/programs/cybersecurity-bs.php"
      },
      {
       "name": "Cybersecurity Engineering (BS)",
       "url": "https://www.augusta.edu/programs/cybersecurity-engineering-bs.php"
      },
      {
       "name": "Data Science (BS; MS)",
       "url": "https://www.augusta.edu/programs/data-science-bs.php"
      },
      {
       "name": "Information Technology (BS)",
       "url": "https://www.augusta.edu/programs/information-technology-bs.php"
      },
      {
       "name": "Cyber Defender and Advanced Cyber Defender (Certificates)",
       "url": "https://www.augusta.edu/ccs/certificates.php"
      },
      {
       "name": "Information Security Management (MA)",
       "url": "https://www.augusta.edu/online/ms-cybersecurity-management-technology.php"
      },
      {
       "name": "Computer and Cyber Sciences (PhD)",
       "url": "https://www.augusta.edu/programs/computer-cyber-sciences-phd.php"
      }
     ],
     "group": "usg",
     "site": "https://www.augusta.edu",
     "nearestCampus": "Augusta",
     "miles": 133,
     "logo": "img/logos/augusta-university.png"
    },
    {
     "name": "Georgia Southwestern State University",
     "programs": [
      {
       "name": "Computer Science (B.S.)",
       "url": "https://www.gsw.edu/college-of-business-and-computing/computer-science"
      },
      {
       "name": "Information Technology (B.S.), Data Science, Health Informatics, Multimedia & Mobile App Development, and Project Management concentrations",
       "url": "https://www.gsw.edu/college-of-business-and-computing/information-technology"
      },
      {
       "name": "Mathematics (B.S.)",
       "url": "https://www.gsw.edu/arts-and-sciences/mathematics/math"
      },
      {
       "name": "Communication and Emerging Media (B.A.)",
       "url": "https://www.gsw.edu/arts-and-sciences/music-communication-emerging-media/communication-emerging-media"
      },
      {
       "name": "Art (B.F.A.), Digital Arts concentration",
       "url": "https://www.gsw.edu/arts-and-sciences/visual-arts/digital-arts"
      }
     ],
     "group": "usg",
     "site": "https://www.gsw.edu",
     "nearestCampus": "Americus",
     "miles": 150,
     "short": "GSW",
     "logo": "img/logos/georgia-southwestern-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:GASouthwesternU_seal.png"
    },
    {
     "name": "Georgia Southern University",
     "programs": [
      {
       "name": "Computer Science",
       "url": "https://www.georgiasouthern.edu/degrees/bs-in-computer-science"
      },
      {
       "name": "Computer Engineering",
       "url": "https://www.georgiasouthern.edu/degrees/bs-computer-engineering"
      },
      {
       "name": "Information Technology",
       "url": "https://www.georgiasouthern.edu/degrees/bachelor-of-information-technology-online"
      },
      {
       "name": "Information Systems",
       "url": "https://www.georgiasouthern.edu/degrees/business-information-systems"
      },
      {
       "name": "Applied Computing",
       "url": "https://www.georgiasouthern.edu/degrees/phd-in-applied-computing"
      },
      {
       "name": "Computer Programming",
       "url": "https://www.georgiasouthern.edu/degrees/graduate-certificate-in-computer-programming"
      },
      {
       "name": "Cybercrime",
       "url": "https://www.georgiasouthern.edu/degrees/graduate-certificate-in-cybercrime-online"
      }
     ],
     "group": "usg",
     "site": "https://www.georgiasouthern.edu",
     "nearestCampus": "Swainsboro",
     "miles": 152,
     "short": "GS",
     "logo": "img/logos/georgia-southern-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Georgia_Southern_University_logo.svg"
    },
    {
     "name": "Albany State University",
     "programs": [
      {
       "name": "Computer Science (Bachelors)",
       "url": "https://catalog.asurams.edu/undergraduate/arts-sciences/mathematics-computer-science/computer-science-bachelor-science/"
      }
     ],
     "group": "usg",
     "site": "https://www.asurams.edu",
     "nearestCampus": "Albany",
     "miles": 184,
     "logo": "img/logos/albany-state.png"
    },
    {
     "name": "Abraham Baldwin Agricultural College",
     "programs": [
      {
       "name": "Fundamentals of Data Analytics (Certificate)",
       "url": "https://www.abac.edu/programs/school-nursing-health-natural-sciences/certificate-fundamentals-data-analytics.html"
      },
      {
       "name": "Digital Media & Professional Communication (Certificate)",
       "url": "https://www.abac.edu/programs/school-socsci-edu-arts/certificate-digital-media-professional-communication.html"
      }
     ],
     "group": "usg",
     "site": "https://www.abac.edu",
     "nearestCampus": "Tifton",
     "miles": 193,
     "logo": "img/logos/abac.png"
    },
    {
     "name": "South Georgia State College",
     "programs": [
      {
       "name": "Computer Science (A.S.)",
       "url": "https://www.sgsc.edu/academics/computer-science"
      },
      {
       "name": "Mathematics (A.S.)",
       "url": "https://www.sgsc.edu/academics/mathematics"
      }
     ],
     "group": "usg",
     "site": "https://www.sgsc.edu",
     "nearestCampus": "Douglas",
     "miles": 202,
     "logo": "img/logos/south-georgia-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:SouthGeorgiaStateCollegeLogo.png"
    },
    {
     "name": "Savannah State University",
     "programs": [
      {
       "name": "Computer Science Technology",
       "url": "https://savannahstate.edu/programs/computer-science-technology/"
      },
      {
       "name": "Cyber Security",
       "url": "https://savannahstate.edu/programs/cyber-security/"
      },
      {
       "name": "Data Analytics",
       "url": "https://savannahstate.edu/programs/data-analytics/"
      },
      {
       "name": "Computer Information Systems, Logistics and Supply Chain",
       "url": "https://savannahstate.edu/programs/computer-information-systems-logistics-and-supply-chain/"
      }
     ],
     "group": "usg",
     "site": "https://www.savannahstate.edu",
     "nearestCampus": "Savannah",
     "miles": 234,
     "logo": "img/logos/savannah-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Savannah_state_univ_logo.png"
    },
    {
     "name": "Valdosta State University",
     "programs": [
      {
       "name": "Computer Science, B.S.",
       "url": "https://www.valdosta.edu/programs/"
      },
      {
       "name": "Computer Information Systems, B.S.",
       "url": "https://www.valdosta.edu/programs/"
      },
      {
       "name": "Data Science, B.S.",
       "url": "https://www.valdosta.edu/programs/"
      },
      {
       "name": "Engineering Technology, B.S.",
       "url": "https://www.valdosta.edu/programs/"
      },
      {
       "name": "Engineering Studies, A.S.",
       "url": "https://www.valdosta.edu/programs/"
      },
      {
       "name": "Office Administration and Technology, B.S.",
       "url": "https://www.valdosta.edu/programs/"
      }
     ],
     "group": "usg",
     "site": "https://www.valdosta.edu",
     "nearestCampus": "Valdosta",
     "miles": 238,
     "logo": "img/logos/valdosta-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Valdosta_university_logo.png"
    },
    {
     "name": "College of Coastal Georgia",
     "programs": [
      {
       "name": "Data Science (BS), Computational Data Analytics, Cyber Defense, Earth Analytics, Entrepreneurship, Financial Analytics, Healthcare Analytics, and Marketing Analytics concentrations",
       "url": "https://www.ccga.edu/academics/artsandsciences/datascience/"
      },
      {
       "name": "Mathematics (BS), Environmental Modelling and General Mathematics concentrations",
       "url": "https://www.ccga.edu/academics/artsandsciences/mathematics/"
      },
      {
       "name": "Cyber Defense (Certificate)",
       "url": "https://www.ccga.edu/academics/business/cyber-defense-certificate/"
      },
      {
       "name": "Criminal Justice (BS), Cyber Defense concentration",
       "url": "https://www.ccga.edu/academics/business/criminaljustice/"
      },
      {
       "name": "General Business (BBA), Cyber Defense and Financial Technologies concentrations",
       "url": "https://www.ccga.edu/academics/business/generalbusiness/"
      },
      {
       "name": "Public Administration (BS), Cyber Defense concentration",
       "url": "https://www.ccga.edu/academics/business/publicadministrationbs/"
      },
      {
       "name": "Environmental Science (BS), Spatial Analytics concentration",
       "url": "https://www.ccga.edu/academics/artsandsciences/environmentalscience/"
      },
      {
       "name": "Interdisciplinary Studies (BS), Technology concentration",
       "url": "https://www.ccga.edu/academics/artsandsciences/interdisciplinary-studies/"
      }
     ],
     "group": "usg",
     "site": "https://www.ccga.edu",
     "nearestCampus": "Brunswick",
     "miles": 260,
     "short": "CCGA",
     "logo": "img/logos/college-of-coastal-georgia.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:College_of_Coastal_Georgia_(seal).png"
    },
    {
     "name": "Brenau University",
     "programs": [
      {
       "name": "Graduate Business Analytics Certificate",
       "url": "https://www.brenau.edu/programs/graduate-business-analytics-certificate/"
      }
     ],
     "group": "private",
     "site": "https://www.brenau.edu/",
     "nearestCampus": "Gainesville",
     "miles": 18,
     "logo": "img/logos/brenau-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Brenau_University_logo.png"
    },
    {
     "name": "Reinhardt University",
     "programs": [
      {
       "name": "Computer Science",
       "url": "https://www.reinhardt.edu/academics/degrees-and-programs/computer-science/"
      },
      {
       "name": "Cybersecurity",
       "url": "https://www.reinhardt.edu/academics/degrees-and-programs/cybersecurity/"
      },
      {
       "name": "Data Science",
       "url": "https://www.reinhardt.edu/academics/degrees-and-programs/data-science/"
      },
      {
       "name": "Information Technology Management",
       "url": "https://www.reinhardt.edu/academics/degrees-and-programs/information-technology-management/"
      },
      {
       "name": "Artificial Intelligence (AI)",
       "url": "https://www.reinhardt.edu/academics/degrees-and-programs/artificial-intelligence/"
      },
      {
       "name": "Business Administration – Artificial Intelligence",
       "url": "https://www.reinhardt.edu/?p=33115"
      },
      {
       "name": "Business Administration – Business Analytics",
       "url": "https://www.reinhardt.edu/?p=33122"
      },
      {
       "name": "MBA – Artificial Intelligence",
       "url": "https://www.reinhardt.edu/academics/degrees-and-programs/master-of-business-administration-artificial-intelligence/"
      },
      {
       "name": "MBA – Business Analytics",
       "url": "https://www.reinhardt.edu/academics/degrees-and-programs/mba-business-analytics/"
      },
      {
       "name": "MBA – Cybersecurity",
       "url": "https://www.reinhardt.edu/academics/degrees-and-programs/master-of-business-administration-cyber-security-concentration/"
      },
      {
       "name": "MPA – Artificial Intelligence",
       "url": "https://www.reinhardt.edu/?p=30535"
      },
      {
       "name": "MPA – Business Analytics",
       "url": "https://www.reinhardt.edu/academics/degrees-and-programs/mpa-business-analytics/"
      },
      {
       "name": "MPA – Cyber Security",
       "url": "https://www.reinhardt.edu/academics/degrees-and-programs/mpa-cyber-security/"
      },
      {
       "name": "Mathematics",
       "url": "https://www.reinhardt.edu/?p=7480"
      },
      {
       "name": "Quantitative Sciences",
       "url": "https://www.reinhardt.edu/?p=8233"
      }
     ],
     "group": "private",
     "site": "https://www.reinhardt.edu/",
     "nearestCampus": "Waleska",
     "miles": 25,
     "logo": "img/logos/reinhardt-university.png"
    },
    {
     "name": "Oglethorpe University",
     "programs": [
      {
       "name": "Computer Science",
       "url": "https://oglethorpe.edu/academics/programs/computer-science/"
      },
      {
       "name": "Mathematics",
       "url": "https://oglethorpe.edu/academics/programs/mathematics/"
      },
      {
       "name": "Actuarial Science",
       "url": "https://oglethorpe.edu/academics/programs/actuarial-science/"
      },
      {
       "name": "Certificate in Business Analytics",
       "url": "https://oglethorpe.edu/academics/programs/business-analytics-certificate/"
      },
      {
       "name": "Certificate in Digital Media",
       "url": "https://oglethorpe.edu/academics/programs/certificate-in-digital-media/"
      }
     ],
     "group": "private",
     "site": "https://oglethorpe.edu/",
     "nearestCampus": "Brookhaven",
     "miles": 27,
     "logo": "img/logos/oglethorpe-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Oglethorpe_University_logo.png"
    },
    {
     "name": "Life University",
     "programs": [
      {
       "name": "Computer Information Systems and Technology (Undergraduate, Online)",
       "url": "https://www.life.edu/program-finder/"
      }
     ],
     "group": "private",
     "site": "https://www.life.edu/",
     "nearestCampus": "Marietta",
     "miles": 31,
     "logo": "img/logos/life-university.png"
    },
    {
     "name": "Emory University",
     "programs": [
      {
       "name": "Computer Science (Major)",
       "url": "https://computerscience.emory.edu/undergraduate/index.html"
      },
      {
       "name": "Computer Science (Minor)",
       "url": "https://computerscience.emory.edu/undergraduate/degrees-and-requirements/minors.html"
      },
      {
       "name": "Computer Informatics (Minor)",
       "url": "https://computerscience.emory.edu/undergraduate/degrees-and-requirements/minors.html"
      },
      {
       "name": "Mathematics and Computer Science (Major)",
       "url": "https://math.emory.edu/undergraduate/degrees"
      },
      {
       "name": "Mathematics (Major; Minor)",
       "url": "https://math.emory.edu/undergraduate/degrees"
      },
      {
       "name": "Applied Mathematics (Major; Minor)",
       "url": "https://apply.emory.edu/academics/degrees-programs/applied-mathematics"
      },
      {
       "name": "Applied Mathematics and Statistics (Major)",
       "url": "https://apply.emory.edu/academics/degrees-programs/applied-mathematics-and-statistics"
      },
      {
       "name": "Quantitative Science (Major)",
       "url": "https://www.quantitative.emory.edu/academics/bachelors/undergrad-majors-minors/index.html"
      },
      {
       "name": "Mathematics and Political Science (Major)",
       "url": "https://math.emory.edu/undergraduate/degrees/math-joint"
      },
      {
       "name": "Information Systems and Operations Management",
       "url": "https://goizueta.emory.edu/undergraduate-business-degree/academic-pathways/majors"
      }
     ],
     "group": "private",
     "site": "https://www.emory.edu/",
     "nearestCampus": "Atlanta",
     "miles": 32,
     "logo": "img/logos/emory-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Emory_U_Logo.svg"
    },
    {
     "name": "Agnes Scott College",
     "programs": [
      {
       "name": "Computer Science (Dual Degree, Major)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/computer-science-dual-degree/index.html"
      },
      {
       "name": "Mathematics (Major; Minor)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/mathematics-physics/index.html"
      },
      {
       "name": "Data Analytics (Minor)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/data-analytics/index.html"
      }
     ],
     "group": "private",
     "site": "https://www.agnesscott.edu/",
     "nearestCampus": "Decatur",
     "miles": 33,
     "logo": "img/logos/agnes-scott-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Agnes_Scott_College_wordmark.svg"
    },
    {
     "name": "Truett McConnell University",
     "programs": [
      {
       "name": "Communication",
       "url": "https://tmu.edu/degrees/bachelor-of-arts-in-communications/"
      }
     ],
     "group": "private",
     "site": "https://truett.edu/",
     "nearestCampus": "Cleveland",
     "miles": 33,
     "logo": "img/logos/truett-mcconnell-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Truett_McConnell_University_logo.svg"
    },
    {
     "name": "Savannah College of Art and Design",
     "programs": [
      {
       "name": "Applied AI (B.Des.)",
       "url": "https://www.scad.edu/academics/programs/applied-ai"
      },
      {
       "name": "Extended Reality (B.F.A.)",
       "url": "https://www.scad.edu/academics/programs/extended-reality"
      },
      {
       "name": "Interactive Design and Game Development (B.A.; B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/interactive-design-and-game-development"
      },
      {
       "name": "User Experience Design (B.F.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/user-experience-design"
      },
      {
       "name": "User Experience Research (B.F.A.)",
       "url": "https://www.scad.edu/academics/programs/user-experience-research"
      },
      {
       "name": "Animation (B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/animation"
      },
      {
       "name": "Visual Effects (B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/visual-effects"
      },
      {
       "name": "Motion Media Design (B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/motion-media-design"
      },
      {
       "name": "Graphic Design (B.A.; B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/graphic-design"
      },
      {
       "name": "Sound Design (B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/sound-design"
      },
      {
       "name": "Music Production (B.F.A.)",
       "url": "https://www.scad.edu/academics/programs/music-production"
      }
     ],
     "group": "private",
     "site": "https://www.scad.edu/",
     "nearestCampus": "Atlanta",
     "miles": 34,
     "logo": "img/logos/savannah-college-of-art-and-design.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Scad_college_art_design_logo.png"
    },
    {
     "name": "Morehouse College",
     "programs": [
      {
       "name": "BS Computer Science",
       "url": "https://morehouse.edu/academics/majors/computer-science?hsLang=en"
      },
      {
       "name": "BS Software Engineering",
       "url": "https://morehouse.edu/academics/majors/software-engineering?hsLang=en"
      },
      {
       "name": "Data Science Analytics Minor",
       "url": "https://morehouse.edu/academics/majors/computer-science?hsLang=en"
      },
      {
       "name": "BA Mathematics, BS Mathematics",
       "url": "https://morehouse.edu/academics/majors/mathematics?hsLang=en"
      }
     ],
     "group": "private",
     "site": "https://morehouse.edu/",
     "nearestCampus": "Atlanta",
     "miles": 37,
     "logo": "img/logos/morehouse-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Morehouse_college_textlogo.png"
    },
    {
     "name": "Spelman College",
     "programs": [
      {
       "name": "Computer and Information Sciences Major",
       "url": "https://www.spelman.edu/academics/computer-and-information-sciences/index.html"
      },
      {
       "name": "Computer and Information Sciences Minor",
       "url": "https://www.spelman.edu/academics/computer-and-information-sciences/index.html"
      },
      {
       "name": "Mathematics Major",
       "url": "https://www.spelman.edu/academics/mathematics/mathematics-major.html"
      },
      {
       "name": "Mathematics Minor",
       "url": "https://www.spelman.edu/academics/mathematics/mathematics-major.html"
      },
      {
       "name": "Game Design and Development Minor",
       "url": "https://www.spelman.edu/academics/art-and-visual-culture/game-design-and-development-minor.html"
      },
      {
       "name": "Interactive Media Minor",
       "url": "https://www.spelman.edu/academics/art-and-visual-culture/interactive-media-minor.html"
      }
     ],
     "group": "private",
     "site": "https://www.spelman.edu/",
     "nearestCampus": "Atlanta",
     "miles": 37,
     "logo": "img/logos/spelman-college.png"
    },
    {
     "name": "Piedmont University",
     "programs": [
      {
       "name": "Computer Science",
       "url": "https://www.piedmont.edu/program/computer-science/"
      },
      {
       "name": "Mathematics",
       "url": "https://www.piedmont.edu/program/mathematics/"
      }
     ],
     "group": "private",
     "site": "https://www.piedmont.edu/",
     "nearestCampus": "Demorest",
     "miles": 40,
     "logo": "img/logos/piedmont-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Piedmont_University_2021_Logo.png"
    },
    {
     "name": "Young Harris College",
     "programs": [
      {
       "name": "Business Analytics (BS)",
       "url": "https://www.yhc.edu/academics/majors-minors/business-statistics-analytics/"
      },
      {
       "name": "Mathematics (BS), Environmental Modelling and General Mathematics concentrations",
       "url": "https://www.yhc.edu/academics/majors-minors/mathematics/"
      }
     ],
     "group": "private",
     "site": "https://www.yhc.edu/",
     "nearestCampus": "Young Harris",
     "miles": 51,
     "logo": "img/logos/young-harris-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Young_harris_college_logo.png"
    },
    {
     "name": "Emmanuel University",
     "programs": [
      {
       "name": "Mathematics, BS",
       "url": "https://eu.edu/academics/degrees-programs/"
      }
     ],
     "group": "private",
     "site": "https://eu.edu/",
     "nearestCampus": "Franklin Springs",
     "miles": 56,
     "logo": "img/logos/emmanuel-university.png"
    },
    {
     "name": "Berry College",
     "programs": [
      {
       "name": "Computer Science",
       "url": "https://www.berry.edu/academics/majors/computer-science/default.aspx"
      },
      {
       "name": "Data Science",
       "url": "https://www.berry.edu/academics/majors/data-science/default.aspx"
      },
      {
       "name": "Data Analytics",
       "url": "https://www.berry.edu/academics/majors/data-analytics/default.aspx"
      },
      {
       "name": "Web Development",
       "url": "https://www.berry.edu/academics/majors/web-development/default.aspx"
      },
      {
       "name": "Creative Technologies",
       "url": "https://www.berry.edu/academics/majors/creative-technologies/default.aspx"
      },
      {
       "name": "Mathematics",
       "url": "https://www.berry.edu/academics/majors/mathematics/default.aspx"
      }
     ],
     "group": "private",
     "site": "https://www.berry.edu/",
     "nearestCampus": "Mount Berry",
     "miles": 61,
     "logo": "img/logos/berry-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:BerryCollegeLogo.svg"
    },
    {
     "name": "Shorter University",
     "programs": [
      {
       "name": "Computer Information Systems (BBA, Minor)",
       "url": "https://catalog.shorter.edu/preview_program.php?catoid=9&poid=2374&returnto=343"
      },
      {
       "name": "Mathematics (BS, Minor)",
       "url": "https://catalog.shorter.edu/preview_program.php?catoid=9&poid=2397&returnto=343"
      }
     ],
     "group": "private",
     "site": "https://www.shorter.edu/",
     "nearestCampus": "Rome",
     "miles": 61,
     "logo": "img/logos/shorter-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Shorter_univ_simplelogo.png"
    },
    {
     "name": "Covenant College",
     "programs": [
      {
       "name": "Computer Science (Major, Minor)",
       "url": "https://covenant.edu/academics/cs/"
      },
      {
       "name": "Mathematics (Major, Minor)",
       "url": "https://covenant.edu/academics/mathematics/"
      }
     ],
     "group": "private",
     "site": "https://www.covenant.edu/",
     "nearestCampus": "Lookout Mountain",
     "miles": 87,
     "logo": "img/logos/covenant-college.png"
    },
    {
     "name": "Wesleyan College",
     "programs": [
      {
       "name": "Applied Mathematical Science (BA)",
       "url": "https://www.wesleyancollege.edu/academics/undergraduate/majorsminors/Applied-Mathematical-Science-Major-Home-Page.cfm"
      },
      {
       "name": "Mathematics (Minor)",
       "url": "https://www.wesleyancollege.edu/academics/undergraduate/majorsminors/Applied-Mathematical-Science-Major-Home-Page.cfm"
      }
     ],
     "group": "private",
     "site": "https://www.wesleyancollege.edu/",
     "nearestCampus": "Macon",
     "miles": 95,
     "logo": "img/logos/wesleyan-college.png"
    },
    {
     "name": "LaGrange College",
     "programs": [
      {
       "name": "Computer Science (Major)",
       "url": "https://www.lagrange.edu/academics/undergraduate/majors/computer-science/index.html"
      },
      {
       "name": "Cybersecurity (Major, New)",
       "url": "https://www.lagrange.edu/academics/undergraduate/majors/cybersecurity/index.html"
      },
      {
       "name": "Mathematics (Major)",
       "url": "https://www.lagrange.edu/academics/undergraduate/majors/mathematics/index.html"
      },
      {
       "name": "Data Science (Minor)",
       "url": "https://www.lagrange.edu/academics/undergraduate/majors/mathematics/index.html"
      }
     ],
     "group": "private",
     "site": "https://www.lagrange.edu/",
     "nearestCampus": "LaGrange",
     "miles": 97,
     "logo": "img/logos/lagrange-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:LaGrange_College_Wordmark.png"
    },
    {
     "name": "Mercer University",
     "programs": [
      {
       "name": "Bachelor of Science in Engineering — Computer Engineering Specialization",
       "url": "https://engineering.mercer.edu/academic-programs/undergraduate-programs/computer-engineering/"
      },
      {
       "name": "Computer Engineering, M.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/computer-engineering-mse/"
      },
      {
       "name": "Software Engineering, M.S.E.",
       "url": "https://engineering.mercer.edu/academic-programs/departments/electrical-and-computer-engineering/"
      },
      {
       "name": "Software Systems, M.S.",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/software-systems-ms/"
      },
      {
       "name": "Technical Management, M.S.",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/technical-management-ms/"
      },
      {
       "name": "Human-Centered Information Design and Technology, B.S.",
       "url": "https://engineering.mercer.edu/academic-programs/departments/technical-communication/"
      },
      {
       "name": "Computer Science, B.A. or B.S.",
       "url": "https://liberalarts.mercer.edu/academic-programs/majors-and-minors/computer-science/"
      },
      {
       "name": "Cybersecurity, B.A. or B.S.",
       "url": "https://liberalarts.mercer.edu/academic-programs/majors-and-minors/cybersecurity/"
      },
      {
       "name": "Computational Science, B.S.",
       "url": "https://liberalarts.mercer.edu/academic-programs/majors-and-minors/computational-science/"
      },
      {
       "name": "Information Science and Technology, B.A. or B.S.",
       "url": "https://liberalarts.mercer.edu/academic-programs/majors-and-minors/information-science-and-technology/"
      },
      {
       "name": "Statistics",
       "url": "https://liberalarts.mercer.edu/academic-programs/majors-and-minors/statistics/"
      },
      {
       "name": "Data Science, M.S.",
       "url": "https://professionaladvancement.mercer.edu/academic-programs/graduate-and-professional/data-science/"
      },
      {
       "name": "Database Design and Analytics Certificate",
       "url": "https://professionaladvancement.mercer.edu/academic-programs/undergraduate/database-design-analytics-certificate"
      },
      {
       "name": "Information Technology and Informatics, B.S.",
       "url": "https://professionaladvancement.mercer.edu/academic-programs/undergraduate/information-technology-and-informatics/"
      },
      {
       "name": "Software Application Development and Human-Computer Interaction, B.S.",
       "url": "https://professionaladvancement.mercer.edu/academic-programs/undergraduate/software-application-development-and-human-computer-interaction/"
      },
      {
       "name": "Technology – Organizational Leadership, M.S.",
       "url": "https://professionaladvancement.mercer.edu/academic-programs/graduate-and-professional/organizational-leadership/"
      },
      {
       "name": "Computer Science Education, B.S.Ed.",
       "url": "https://education.mercer.edu/academic-programs/initial-teacher-certification/b-s-ed-in-computer-science-education/"
      },
      {
       "name": "Computer Science Endorsement",
       "url": "https://education.mercer.edu/academic-programs/advanced-teacher-education/"
      },
      {
       "name": "Instructional Design and Technology, M.S.",
       "url": "https://admissions-info.mercer.edu/ms-instructional-design-and-technology/"
      },
      {
       "name": "Business Analytics, M.S.",
       "url": "https://business.mercer.edu/programs/ms-business-analytics/"
      },
      {
       "name": "Business and Data Analytics Graduate Certificate",
       "url": "https://business.mercer.edu/programs/graduate-certificates/business-data-analytics-certificate/"
      },
      {
       "name": "Compliance, Regulation, and Analytics in Fintech Graduate Certificate",
       "url": "https://business.mercer.edu/programs/graduate-certificates/compliance-regulation-and-analytics-in-fintech-certificate"
      },
      {
       "name": "Sports Marketing and Analytics, B.B.A.",
       "url": "https://business.mercer.edu/programs/undergraduate-bba/sports-marketing-and-analytics/"
      }
     ],
     "group": "private",
     "site": "https://www.mercer.edu/",
     "nearestCampus": "Macon",
     "miles": 100,
     "logo": "img/logos/mercer-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Mercer_University_logo.png"
    },
    {
     "name": "Point University",
     "programs": [
      {
       "name": "Cybersecurity (B.S. / A.S.)",
       "url": "https://point.edu/academics/"
      },
      {
       "name": "Information Technology (B.S. / A.S.)",
       "url": "https://point.edu/academics/"
      }
     ],
     "group": "private",
     "site": "https://point.edu/",
     "nearestCampus": "West Point",
     "miles": 111,
     "logo": "img/logos/point-university.png"
    },
    {
     "name": "Paine College",
     "programs": [
      {
       "name": "Mathematics (B.S.)",
       "url": "https://paine.edu/wp-content/uploads/2026/01/Academic-Catalog-AY-2023-2025-Final-as-of-09062023-static.pdf"
      }
     ],
     "group": "private",
     "site": "https://www.paine.edu/",
     "nearestCampus": "Augusta",
     "miles": 133,
     "logo": "img/logos/paine-college.png"
    },
    {
     "name": "Brewton-Parker College",
     "programs": [
      {
       "name": "Computer Information Systems (B.B.A., Minor)",
       "url": "https://bpc.catalog.acalog.com/preview_program.php?catoid=3&poid=115&returnto=109"
      }
     ],
     "group": "private",
     "site": "https://www.bpc.edu/",
     "nearestCampus": "Mount Vernon",
     "miles": 167,
     "logo": "img/logos/brewton-parker-college.png",
     "logoBg": "#f58e1e"
    },
    {
     "name": "Thomas University",
     "programs": [
      {
       "name": "Computer Systems Management (Bachelor, Thomasville / Online)",
       "url": "https://www.thomasu.edu/majors/"
      },
      {
       "name": "Creative Technologies (Bachelor, Thomasville / Online)",
       "url": "https://www.thomasu.edu/majors/"
      }
     ],
     "group": "private",
     "site": "https://www.thomasu.edu/",
     "nearestCampus": "Thomasville",
     "miles": 233,
     "logo": "img/logos/thomas-university.png"
    },
    {
     "name": "Georgia Military College",
     "programs": [
      {
       "name": "Computer Science (Associate)",
       "url": "https://www.gmc.edu/degree-programs/"
      },
      {
       "name": "Cybersecurity (Associate)",
       "url": "https://www.gmc.edu/degree-programs/"
      },
      {
       "name": "Information Technology (Associate)",
       "url": "https://www.gmc.edu/degree-programs/"
      },
      {
       "name": "Management Information Systems (Associate)",
       "url": "https://www.gmc.edu/degree-programs/"
      },
      {
       "name": "Mathematics (Associate)",
       "url": "https://www.gmc.edu/degree-programs/"
      }
     ],
     "group": "other",
     "site": "https://www.gmc.edu/",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "logo": "img/logos/georgia-military-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Military_College_logo.png"
    }
   ]
  },
  "pro": {
   "source": "Georgia college and university professional services & HQ programs list",
   "note": "Program names are links to each school's website; check there for current details. Distances are straight-line miles from the center of Forsyth County to each school's closest campus.",
   "groups": {
    "usg": "University System of Georgia",
    "private": "Private colleges & universities in Georgia",
    "other": "Other Georgia colleges"
   },
   "colleges": [
    {
     "name": "University of North Georgia",
     "programs": [
      {
       "name": "Accounting (BBA)",
       "url": "https://ung.edu/degrees/bachelors/business-accounting.php"
      },
      {
       "name": "Finance (BBA)",
       "url": "https://ung.edu/mike-cottrell-college-of-business/academics.php"
      },
      {
       "name": "Management (BBA)",
       "url": "https://ung.edu/degrees/bachelors/business-management.php"
      },
      {
       "name": "Marketing (BBA)",
       "url": "https://ung.edu/mike-cottrell-college-of-business/academics.php"
      },
      {
       "name": "Technology Management (BAS)",
       "url": "https://ung.edu/degrees/bachelors/technology-management.php"
      },
      {
       "name": "Communication – Public Relations (BA)",
       "url": "https://ung.edu/degrees/bachelors/public-relations.php"
      },
      {
       "name": "Graphic Design (BA)",
       "url": "https://ung.edu/degrees/bachelors/ba-graphic-design"
      },
      {
       "name": "Business Administration Pathway (AA)",
       "url": "https://ung.edu/mike-cottrell-college-of-business/academics.php"
      },
      {
       "name": "Accountancy (M.Acc.)",
       "url": "https://ung.edu/mike-cottrell-college-of-business/academic-programs/masters/master-accountancy.php"
      },
      {
       "name": "Cottrell MBA",
       "url": "https://ung.edu/degrees/graduate/the-cottrell-mba.php"
      },
      {
       "name": "Compliance & Ethics Certificate",
       "url": "https://ung.edu/mike-cottrell-college-of-business/academics.php"
      },
      {
       "name": "Entrepreneurship & Innovation Certificate",
       "url": "https://ung.edu/mike-cottrell-college-of-business/academics.php"
      },
      {
       "name": "Technology Leadership Certificate",
       "url": "https://ung.edu/degrees/graduate/technology-leadership-certificate.php"
      }
     ],
     "group": "usg",
     "site": "https://ung.edu",
     "nearestCampus": "Cumming",
     "miles": 2,
     "logo": "img/logos/ung.png",
     "logoFill": true
    },
    {
     "name": "Georgia State University",
     "programs": [
      {
       "name": "Accounting (BBA)",
       "url": "https://www.gsu.edu/program/accounting-bba/?utm_source=pltitle&utm_medium=rcb&utm_content=bba&utm_campaign=program_explorer"
      },
      {
       "name": "Actuarial Science (BBA)",
       "url": "https://www.gsu.edu/program/actuarial-science-pathway-as/?utm_source=pltitle&utm_medium=pc&utm_content=as&utm_campaign=program_explorer"
      },
      {
       "name": "Business Economics (BBA)",
       "url": "https://www.gsu.edu/program/business-economics-bba/?utm_source=pltitle&utm_medium=rcb,ays&utm_content=bba&utm_campaign=program_explorer"
      },
      {
       "name": "Entrepreneurship (BBA)",
       "url": "https://www.gsu.edu/program/entrepreneurship-bba/?utm_source=pltitle&utm_medium=rcb&utm_content=bba&utm_campaign=program_explorer"
      },
      {
       "name": "Finance (BBA)",
       "url": "https://www.gsu.edu/program/finance-bba/?utm_source=pltitle&utm_medium=rcb&utm_content=bba&utm_campaign=program_explorer"
      },
      {
       "name": "Management (BBA)",
       "url": "https://www.gsu.edu/program/management-bba/?utm_source=pltitle&utm_medium=rcb&utm_content=bba&utm_campaign=program_explorer"
      },
      {
       "name": "Marketing (BBA)",
       "url": "https://www.gsu.edu/program/marketing-bba/?utm_source=pltitle&utm_medium=rcb&utm_content=bba&utm_campaign=program_explorer"
      },
      {
       "name": "Real Estate (BBA)",
       "url": "https://www.gsu.edu/program/real-estate-bba/?utm_source=pltitle&utm_medium=rcb&utm_content=bba&utm_campaign=program_explorer"
      },
      {
       "name": "Risk Management & Insurance (BBA)",
       "url": "https://www.gsu.edu/program/risk-management-and-insurance-bba/?utm_source=pltitle&utm_medium=rcb&utm_content=bba&utm_campaign=program_explorer"
      },
      {
       "name": "Journalism – Public Relations (BA)",
       "url": "https://www.gsu.edu/program/journalism-aa/?utm_source=pltitle&utm_medium=pc&utm_content=aa&utm_campaign=program_explorer"
      },
      {
       "name": "Art & Design – Graphic Design (BFA)",
       "url": "https://www.gsu.edu/program/art-education-mat/?utm_source=pltitle&utm_medium=scad&utm_content=mat&utm_campaign=program_explorer"
      }
     ],
     "group": "usg",
     "site": "https://www.gsu.edu",
     "nearestCampus": "Alpharetta",
     "miles": 14,
     "short": "GSU",
     "logo": "img/logos/georgia-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_State_University_Logo.svg"
    },
    {
     "name": "Georgia Gwinnett College",
     "programs": [
      {
       "name": "Business Administration (B.B.A.; Minor for non-business majors)",
       "url": "https://www.ggc.edu/academics/business-administration-gtc"
      },
      {
       "name": "Business Administration",
       "url": "https://www.ggc.edu/academics/business-administration-gtc"
      },
      {
       "name": "Economics",
       "url": "https://www.ggc.edu/academics/economics-odu"
      },
      {
       "name": "Legal Studies (Minor)",
       "url": "https://catalog.ggc.edu/preview_program.php?catoid=55&poid=2432&_gl=1*hzaqht*_ga*MTI3NTY4MDg1OC4xNzkwOTU4NjQw*_ga_E559LJ4MFH*czE3OTI3ODU2NDkkbzIkZzEkdDE3OTI3ODY1MjQkajEkbDAkaDA.&_ga=2.8847538.646473437.1792785650-1275680858.1790958640"
      },
      {
       "name": "Paralegal (Certification)",
       "url": "https://catalog.ggc.edu/preview_program.php?catoid=55&poid=2392&_gl=1*hzaqht*_ga*MTI3NTY4MDg1OC4xNzkwOTU4NjQw*_ga_E559LJ4MFH*czE3OTI3ODU2NDkkbzIkZzEkdDE3OTI3ODY1MjQkajEkbDAkaDA.&_ga=2.8847538.646473437.1792785650-1275680858.1790958640"
      },
      {
       "name": "Professional Legal Administrator (Certificate)",
       "url": "https://catalog.ggc.edu/preview_program.php?catoid=55&poid=2435&_gl=1*hwhr1z*_ga*MTI3NTY4MDg1OC4xNzkwOTU4NjQw*_ga_E559LJ4MFH*czE3OTI3ODU2NDkkbzIkZzEkdDE3OTI3ODY1MjQkajEkbDAkaDA.&_ga=2.181399456.646473437.1792785650-1275680858.1790958640"
      },
      {
       "name": "Professional Studies (Minor)",
       "url": "https://catalog.ggc.edu/preview_program.php?catoid=55&poid=2394&_gl=1*hwhr1z*_ga*MTI3NTY4MDg1OC4xNzkwOTU4NjQw*_ga_E559LJ4MFH*czE3OTI3ODU2NDkkbzIkZzEkdDE3OTI3ODY1MjQkajEkbDAkaDA.&_ga=2.181399456.646473437.1792785650-1275680858.1790958640"
      }
     ],
     "group": "usg",
     "site": "https://www.ggc.edu",
     "nearestCampus": "Lawrenceville",
     "miles": 18,
     "logo": "img/logos/georgia-gwinnett-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Georgia_Gwinnett_College_logo.png"
    },
    {
     "name": "Kennesaw State University",
     "programs": [
      {
       "name": "Accounting (BBA)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/accounting.php"
      },
      {
       "name": "Economics (BBA)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/economics.php"
      },
      {
       "name": "Finance (BBA)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/finance.php"
      },
      {
       "name": "Management (BBA)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/management.php"
      },
      {
       "name": "Entrepreneurship (BBA)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/entrepreneurship.php"
      },
      {
       "name": "Marketing (BBA)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/marketing.php"
      },
      {
       "name": "Professional Sales (BBA)",
       "url": "https://kennesaw.edu/degrees-programs/bachelor-degrees/professional-sales.php"
      },
      {
       "name": "Architecture (BArch)",
       "url": "https://www.kennesaw.edu/bachelor-degrees/architecture/"
      },
      {
       "name": "Civil Engineering (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/civil-engineering.php"
      },
      {
       "name": "Environmental Engineering (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/environmental-engineering.php"
      },
      {
       "name": "Construction Management (BS)",
       "url": "https://www.kennesaw.edu/bachelor-degrees/construction-management/"
      },
      {
       "name": "Public Relations (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/public-relations.php"
      },
      {
       "name": "Organizational and Professional Communication (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/organizational-professional-communication.php"
      },
      {
       "name": "Learning, Design, and Technology (BS)",
       "url": "https://www.kennesaw.edu/degrees-programs/bachelor-degrees/learning-design-technology.php"
      },
      {
       "name": "Digital Animation (BFA)",
       "url": "https://kennesaw.edu/degrees-programs/bachelor-degrees/digital-animation.php"
      },
      {
       "name": "Master of Accounting",
       "url": "https://kennesaw.edu/degrees-programs/master-degrees/accounting.php"
      },
      {
       "name": "Evening MBA",
       "url": "https://kennesaw.edu/degrees-programs/master-degrees/business-administration.php"
      },
      {
       "name": "Executive MBA",
       "url": "https://www.kennesaw.edu/degrees-programs/master-degrees/executive-mba.php"
      },
      {
       "name": "Online MBA (WebMBA)",
       "url": "https://kennesaw.edu/degrees-programs/master-degrees/online-master-business-administration.php"
      },
      {
       "name": "MBA/Conflict Management Dual Degree",
       "url": "https://www.kennesaw.edu/degrees-programs/master-degrees/business-administration-conflict-management.php"
      },
      {
       "name": "Conflict Management (MS)",
       "url": "https://www.kennesaw.edu/master-degrees/conflict-management/index.php"
      },
      {
       "name": "Civil Engineering (MS)",
       "url": "https://www.kennesaw.edu/spceet/degrees-programs/graduate/ms-civil-engineering"
      },
      {
       "name": "Construction Management (MS)",
       "url": "https://www.kennesaw.edu/degrees-programs/master-degrees/construction-management.php"
      },
      {
       "name": "Professional Writing (MA)",
       "url": "https://www.kennesaw.edu/degrees-programs/master-degrees/professional-writing.php"
      },
      {
       "name": "Integrated Global Communication (MA)",
       "url": "https://www.kennesaw.edu/radow/degrees-programs/graduate/ma-integrated-global-communication/"
      },
      {
       "name": "Art and Design (MA)",
       "url": "https://www.kennesaw.edu/master-degrees/art-design/"
      },
      {
       "name": "Business Administration (PhD)",
       "url": "https://campus.kennesaw.edu/colleges-departments/coles/degrees-programs/graduate/phd-business-administration/"
      },
      {
       "name": "International Conflict Management (PhD)",
       "url": "https://www.kennesaw.edu/radow/degrees-programs/graduate/phd-international-conflict-management/"
      }
     ],
     "group": "usg",
     "site": "https://www.kennesaw.edu",
     "nearestCampus": "Kennesaw",
     "miles": 29,
     "logo": "img/logos/kennesaw-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Kennesaw_State_University.svg"
    },
    {
     "name": "Georgia Highlands College",
     "programs": [
      {
       "name": "Business Administration Pathway (A.S.)",
       "url": "https://www.highlands.edu/areas-of-study/business-administration-program/"
      },
      {
       "name": "Entrepreneurship Pathway (A.S.)",
       "url": "https://www.highlands.edu/areas-of-study/entrepreneurship-pathway/"
      },
      {
       "name": "Organizational Leadership (B.S., eMajor)",
       "url": "https://www.highlands.edu/areas-of-study/bachelor-science-organizational-leadership/"
      },
      {
       "name": "Communication Pathway (A.A.)",
       "url": "https://www.highlands.edu/areas-of-study/communication-program/"
      }
     ],
     "group": "usg",
     "site": "https://www.highlands.edu",
     "nearestCampus": "Marietta",
     "miles": 29,
     "logo": "img/logos/georgia-highlands-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Highlands_College_wordmark.png"
    },
    {
     "name": "Georgia Institute of Technology",
     "programs": [
      {
       "name": "Business Administration (BS)",
       "url": "https://catalog.gatech.edu/programs/business-administration-bs/"
      },
      {
       "name": "Economics (BS)",
       "url": "https://catalog.gatech.edu/colleges/cola/economics/ugrad/"
      },
      {
       "name": "Architecture (BS)",
       "url": "https://catalog.gatech.edu/programs/architecture-bs/"
      },
      {
       "name": "Industrial Design (BS)",
       "url": "https://catalog.gatech.edu/programs/industrial-design-bs/"
      },
      {
       "name": "Building Construction (BS)",
       "url": "https://catalog.gatech.edu/programs/construction-science-and-management-bs/"
      },
      {
       "name": "Civil Engineering (BS)",
       "url": "https://catalog.gatech.edu/programs/civil-engineering-bs/"
      },
      {
       "name": "Environmental Engineering (BS)",
       "url": "https://catalog.gatech.edu/programs/environmental-engineering-bs/"
      },
      {
       "name": "Literature, Media, and Communication (BS)",
       "url": "https://catalog.gatech.edu/programs/literature-media-communication-bs/"
      },
      {
       "name": "MBA (Full-time, Evening, Executive)",
       "url": "https://www.scheller.gatech.edu/lp/which-mba"
      },
      {
       "name": "Management (MS)",
       "url": "https://catalog.gatech.edu/programs/management-ms-executive/"
      },
      {
       "name": "Quantitative and Computational Finance (MS)",
       "url": "https://catalog.gatech.edu/programs/quantitative-computational-finance-ms/"
      },
      {
       "name": "Economics (MS)",
       "url": "https://catalog.gatech.edu/colleges/cola/economics/grad/"
      },
      {
       "name": "Architecture (M.Arch) · Architecture (MS)",
       "url": "https://catalog.gatech.edu/programs/march/"
      },
      {
       "name": "Building Construction and Facility Management (MS)",
       "url": "https://catalog.gatech.edu/programs/building-construction-facility-management-ms/"
      },
      {
       "name": "Industrial Design (MID)",
       "url": "https://catalog.gatech.edu/programs/masters-industrial-design/"
      },
      {
       "name": "Civil Engineering (MS)",
       "url": "https://catalog.gatech.edu/programs/civil-engineering-ms/"
      },
      {
       "name": "Environmental Engineering (MS)",
       "url": "https://catalog.gatech.edu/programs/environmental-engineering-ms/"
      },
      {
       "name": "City and Regional Planning (MCRP)",
       "url": "http://catalog.gatech.edu/programs/mcrp/"
      },
      {
       "name": "City and Regional Planning Dual Degrees (Civil Engineering, Law, Public Policy, Architecture)",
       "url": "https://design.gatech.edu/graduate-academics"
      },
      {
       "name": "Real Estate Development (MRED)",
       "url": "https://catalog.gatech.edu/programs/master-real-estate-development"
      }
     ],
     "group": "usg",
     "site": "https://www.gatech.edu",
     "nearestCampus": "Atlanta",
     "miles": 35,
     "short": "GT",
     "logo": "img/logos/georgia-institute-of-technology.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_Tech_logo_2021.svg"
    },
    {
     "name": "Atlanta Metropolitan State College",
     "programs": [
      {
       "name": "Business Administration (BBA)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Business Administration (AS pathway)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Customer Relationship Management (AS pathway)",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      },
      {
       "name": "Business Management certificate programs",
       "url": "https://www.atlm.edu/academics/degrees-and-certificates.aspx"
      }
     ],
     "group": "usg",
     "site": "https://www.atlm.edu",
     "nearestCampus": "Atlanta",
     "miles": 39,
     "logo": "img/logos/atlanta-metropolitan.png"
    },
    {
     "name": "Clayton State University",
     "programs": [
      {
       "name": "Communication and Media Studies (BA)",
       "url": "https://catalog.clayton.edu/academic-catalog/arts-sciences/film-communication-performing-arts/communication-media-studies-ba/"
      },
      {
       "name": "Master of Strategic Leadership Development (MSLD)",
       "url": "https://catalog.clayton.edu/academic-catalog/graduate-studies/master-strategic-leadership/"
      },
      {
       "name": "Legal Studies (BS)",
       "url": "https://catalog.clayton.edu/academic-catalog/arts-sciences/social-sciences/legal-studies-bs/"
      },
      {
       "name": "Paralegal Studies (AS)",
       "url": "https://catalog.clayton.edu/academic-catalog/arts-sciences/social-sciences/paralegal-studies-as/"
      },
      {
       "name": "Paralegal Studies Certificate",
       "url": "https://catalog.clayton.edu/academic-catalog/arts-sciences/social-sciences/paralegal-studies-certificate/"
      },
      {
       "name": "Accounting (BBA)",
       "url": "https://catalog.clayton.edu/academic-catalog/business/accounting-finance-economics/accounting-bba/"
      },
      {
       "name": "General Business (BBA)",
       "url": "https://catalog.clayton.edu/academic-catalog/business/management-marketing-supply-chain/general-business-bba/"
      },
      {
       "name": "Management (BBA)",
       "url": "https://catalog.clayton.edu/academic-catalog/business/management-marketing-supply-chain/management-bba/"
      },
      {
       "name": "Marketing (BBA)",
       "url": "https://catalog.clayton.edu/academic-catalog/business/management-marketing-supply-chain/marketing-bba/"
      },
      {
       "name": "Administrative Management (BAS)",
       "url": "https://catalog.clayton.edu/administrative-management-bas/"
      },
      {
       "name": "Digital Marketing Certificate",
       "url": "https://catalog.clayton.edu/academic-catalog/graduate-studies/digital-marketing-advanced-certificate/"
      }
     ],
     "group": "usg",
     "site": "https://www.clayton.edu",
     "nearestCampus": "Morrow",
     "miles": 46,
     "short": "CLSU",
     "logo": "img/logos/clayton-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Clayton_state_university_textlogo.png"
    },
    {
     "name": "University of Georgia",
     "programs": [
      {
       "name": "Accounting (BBA)",
       "url": "https://www.terry.uga.edu/majors-and-minor/accounting/"
      },
      {
       "name": "Finance (BBA)",
       "url": "https://www.terry.uga.edu/majors-and-minor/finance/"
      },
      {
       "name": "Economics (BBA / AB)",
       "url": "https://www.terry.uga.edu/majors-and-minor/economics/"
      },
      {
       "name": "Management (BBA)",
       "url": "https://www.terry.uga.edu/majors-and-minor/management/"
      },
      {
       "name": "Marketing (BBA)",
       "url": "https://www.terry.uga.edu/majors-and-minor/marketing/"
      },
      {
       "name": "Real Estate (BBA)",
       "url": "https://www.terry.uga.edu/majors-and-minor/real-estate/"
      },
      {
       "name": "Risk Management and Insurance (BBA)",
       "url": "https://www.terry.uga.edu/majors-and-minor/risk-management-insurance/"
      },
      {
       "name": "International Business (co-major)",
       "url": "https://www.terry.uga.edu/majors-and-minor/international-business/"
      },
      {
       "name": "Master of Accountancy (MAcc)",
       "url": "https://www.terry.uga.edu/macc/"
      },
      {
       "name": "Master of Professional Accountancy (Online)",
       "url": "https://www.terry.uga.edu/master-professional-accounting/"
      },
      {
       "name": "Master of Marketing Research",
       "url": "https://www.terry.uga.edu/mmr/"
      },
      {
       "name": "Civil Engineering (BS)",
       "url": "https://engineering.uga.edu/degree/bs-civil-engineering/"
      },
      {
       "name": "Environmental Engineering (BS)",
       "url": "https://engineering.uga.edu/degree/bs-environmental-engineering/"
      },
      {
       "name": "Landscape Architecture (BLA)",
       "url": "https://ced.uga.edu/programs/undergraduate/about/"
      },
      {
       "name": "Master of Landscape Architecture (MLA)",
       "url": "https://ced.uga.edu/programs/graduate/mla/"
      },
      {
       "name": "Master of Environmental Planning + Design (MEPD)",
       "url": "https://ced.uga.edu/programs/graduate/mupd/"
      },
      {
       "name": "Master of Historic Preservation (MHP)",
       "url": "https://ced.uga.edu/programs/graduate/mhp/"
      },
      {
       "name": "Graphic Design (BFA)",
       "url": "https://art.uga.edu/programs/graphic-design/"
      },
      {
       "name": "Interior Design (BFA)",
       "url": "https://franklin.uga.edu/majors-degrees/art-area-emphasis-interior-design-bfa"
      },
      {
       "name": "Advertising (AB)",
       "url": "https://grady.uga.edu/academics/advertising-public-relations/"
      },
      {
       "name": "Public Relations (AB)",
       "url": "https://grady.uga.edu/academics/advertising-public-relations/"
      },
      {
       "name": "Financial Planning (BS)",
       "url": "https://www.fcs.uga.edu/financial-planning/undergraduate"
      }
     ],
     "group": "usg",
     "site": "https://www.uga.edu",
     "nearestCampus": "Athens",
     "miles": 47,
     "short": "UGA",
     "logo": "img/logos/university-of-georgia.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:University_of_Georgia_logo.svg"
    },
    {
     "name": "Dalton State College",
     "programs": [
      {
       "name": "Accounting (BBA)",
       "url": "https://www.daltonstate.edu/academics/majors-and-programs/"
      },
      {
       "name": "Forensic Accounting (Minor)",
       "url": "https://www.daltonstate.edu/academics/majors-and-programs/"
      },
      {
       "name": "Finance and Applied Economics (BBA)",
       "url": "https://www.daltonstate.edu/academics/majors-and-programs/"
      },
      {
       "name": "Finance (Minor)",
       "url": "https://www.daltonstate.edu/academics/majors-and-programs/"
      },
      {
       "name": "Management (BBA)",
       "url": "https://www.daltonstate.edu/academics/majors-and-programs/"
      },
      {
       "name": "Marketing (BBA)",
       "url": "https://www.daltonstate.edu/academics/majors-and-programs/"
      },
      {
       "name": "Human Resource Management (Minor)",
       "url": "https://www.daltonstate.edu/academics/majors-and-programs/"
      },
      {
       "name": "Entrepreneurship (Minor)",
       "url": "https://www.daltonstate.edu/academics/majors-and-programs/"
      },
      {
       "name": "Business (Minor)",
       "url": "https://www.daltonstate.edu/academics/majors-and-programs/"
      },
      {
       "name": "Communication (BA)",
       "url": "https://www.daltonstate.edu/academics/majors-and-programs/"
      },
      {
       "name": "Communication (BA), Organizational Communication Leadership concentration",
       "url": "https://www.daltonstate.edu/academics/majors-and-programs/"
      },
      {
       "name": "Communication Studies (Minor)",
       "url": "https://www.daltonstate.edu/academics/majors-and-programs/"
      }
     ],
     "group": "usg",
     "site": "https://www.daltonstate.edu",
     "nearestCampus": "Dalton",
     "miles": 60,
     "logo": "img/logos/dalton-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Dalton_State_College_logo.png"
    },
    {
     "name": "University of West Georgia",
     "programs": [
      {
       "name": "Accounting (BBA)",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=16"
      },
      {
       "name": "Economics (BBA)",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=17"
      },
      {
       "name": "Finance (BBA)",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=18"
      },
      {
       "name": "Management (BBA)",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=19"
      },
      {
       "name": "Management – Small Business Management (BBA)",
       "url": "https://www.westga.edu/academics/business/program_details.php?program_id=583"
      },
      {
       "name": "Marketing (BBA)",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=21"
      },
      {
       "name": "Economics (BS)",
       "url": "https://www.westga.edu/academics/business/economics/bachelor-science-major-economics.php"
      },
      {
       "name": "International Economic Affairs (BA)",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=9"
      },
      {
       "name": "Mass Communications – Public Relations (BS)",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=243"
      },
      {
       "name": "Art – Graphic Design (BFA)",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=254"
      },
      {
       "name": "Master of Professional Accounting (MPAcc)",
       "url": "https://www.westga.edu/academics/business/mpacc.php"
      },
      {
       "name": "Advertising Certificate",
       "url": "https://www.westga.edu/academics/business/program_details.php?program_id=301"
      },
      {
       "name": "Human Resource Management Certificate",
       "url": "https://www.westga.edu/hr/index.php"
      },
      {
       "name": "International Business Certificate",
       "url": "https://www.westga.edu/academics/program_details.php?program_id=205"
      }
     ],
     "group": "usg",
     "site": "https://www.westga.edu",
     "nearestCampus": "Newnan",
     "miles": 70,
     "logo": "img/logos/university-of-west-georgia.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:UWG_Shield_Logo.png"
    },
    {
     "name": "Gordon State College",
     "programs": [
      {
       "name": "Business Administration (A.S.)",
       "url": "https://www.gordonstate.edu/academics/majors-and-programs/associate-of-science/business-administration/index.html"
      },
      {
       "name": "Management & Administration (B.S.)",
       "url": "https://www.gordonstate.edu/academics/majors-and-programs/bachelor-of-science/management-administration/index.html"
      },
      {
       "name": "Organizational Leadership (B.S., eMajor)",
       "url": "https://www.gordonstate.edu/academics/e-learning/emajor-org-leadership/index.html"
      }
     ],
     "group": "usg",
     "site": "https://www.gordonstate.edu",
     "nearestCampus": "Barnesville",
     "miles": 81,
     "logo": "img/logos/gordon-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Gordanstatelogo.svg"
    },
    {
     "name": "Georgia College & State University",
     "programs": [
      {
       "name": "Accounting (BBA)",
       "url": "https://www.gcsu.edu/business/accounting/bba-accounting"
      },
      {
       "name": "Management (BBA)",
       "url": "https://www.gcsu.edu/business/mml/bba-management"
      },
      {
       "name": "Marketing (BBA)",
       "url": "https://www.gcsu.edu/business/mml/bba-marketing"
      },
      {
       "name": "Economics (BS / BA)",
       "url": "https://www.gcsu.edu/business/economics/bs-economics"
      },
      {
       "name": "Mass Communication (BA), with Strategic Communication (Public Relations or Advertising)",
       "url": "https://www.gcsu.edu/artsandsciences/communication/communication-ba"
      },
      {
       "name": "Art – Graphic Design (concentration)",
       "url": "https://www.gcsu.edu/artsandsciences/art/art-ba"
      }
     ],
     "group": "usg",
     "site": "https://www.gcsu.edu",
     "nearestCampus": "Milledgeville",
     "miles": 94,
     "logo": "img/logos/georgia-college-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Georgia_College_Seal_(Updated).png"
    },
    {
     "name": "Middle Georgia State University",
     "programs": [
      {
       "name": "Business Administration (BS), with concentrations in Accounting, Management, Marketing, and General Business",
       "url": "https://www.mga.edu/programs/business-administration-bs.php"
      },
      {
       "name": "Media and Communications (BA)",
       "url": "https://www.mga.edu/programs/media-communications/index.php"
      },
      {
       "name": "Applied Art and Design (BA)",
       "url": "https://www.mga.edu/programs/applied-art/index.php"
      },
      {
       "name": "English – Professional Writing concentration (BA)",
       "url": "https://www.mga.edu/arts-letters/english/index.php"
      },
      {
       "name": "Master of Science in Management (MSM), with an Organizational Management concentration",
       "url": "https://www.mga.edu/graduate-school/programs/management-ms.php"
      },
      {
       "name": "Master of Business in Professional Leadership",
       "url": "https://www.mga.edu/graduate-school/programs/professional-leadership-mb.php"
      },
      {
       "name": "Master of Arts in Public Relations",
       "url": "https://www.mga.edu/graduate-school/programs/public-relations-ma.php"
      },
      {
       "name": "Master of Arts in Technical and Professional Writing",
       "url": "https://www.mga.edu/graduate-school/programs/technical-professional-writing-ma.php"
      },
      {
       "name": "Graduate Certificate in Strategic Business Communication",
       "url": "https://www.mga.edu/graduate-school/programs/strategic-business-comms-cert.php"
      },
      {
       "name": "Certificate in Technical Writing and Digital Communication",
       "url": "https://www.mga.edu/graduate-school/programs/technical-writing-digital-comms-cert.php"
      }
     ],
     "group": "usg",
     "site": "https://www.mga.edu",
     "nearestCampus": "Macon",
     "miles": 100,
     "short": "MGA",
     "logo": "img/logos/middle-georgia-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Middle_Georgia_State_University_logo.png"
    },
    {
     "name": "Fort Valley State University",
     "programs": [
      {
       "name": "Accounting (BBA)",
       "url": "https://www.fvsu.edu/academics/accounting"
      },
      {
       "name": "Marketing (Bachelor’s)",
       "url": "https://www.fvsu.edu/academics/marketing"
      }
     ],
     "group": "usg",
     "site": "https://www.fvsu.edu",
     "nearestCampus": "Fort Valley",
     "miles": 117,
     "logo": "img/logos/fort-valley-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Fortvalley_state_univ_logo.png"
    },
    {
     "name": "Columbus State University",
     "programs": [
      {
       "name": "Accounting (BBA)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/accounting-bba.php"
      },
      {
       "name": "Finance (BBA)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/finance-bba.php"
      },
      {
       "name": "General Business (BBA), including an International Track",
       "url": "https://www.columbusstate.edu/degrees-and-programs/general-business-bba.php"
      },
      {
       "name": "Management (BBA), with Entrepreneurship and Human Resource concentrations",
       "url": "https://www.columbusstate.edu/degrees-and-programs/management-bba.php"
      },
      {
       "name": "Marketing (BBA)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/marketing-bba.php"
      },
      {
       "name": "Communication – Public Relations Track (BA)",
       "url": "https://www.columbusstate.edu/degrees-and-programs/communication-ba.php"
      }
     ],
     "group": "usg",
     "site": "https://www.columbusstate.edu",
     "nearestCampus": "Columbus",
     "miles": 128,
     "short": "CSU",
     "logo": "img/logos/columbus-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Columbus_st_univ_simplelogo.png"
    },
    {
     "name": "Augusta University",
     "programs": [
      {
       "name": "Business Administration (BBA)",
       "url": "https://www.augusta.edu/programs/business-administration-bba.php"
      },
      {
       "name": "Accounting (BBA)",
       "url": "https://www.augusta.edu/programs/accounting-bba.php"
      },
      {
       "name": "Communication (BA), with a public relations career path",
       "url": "https://www.augusta.edu/programs/communication-ba.php"
      },
      {
       "name": "Public Relations program",
       "url": "https://www.augusta.edu/pamplin/communication/certificates.php"
      },
      {
       "name": "Art and Design – Graphic Design",
       "url": "https://www.augusta.edu/programs/art-ba.php"
      }
     ],
     "group": "usg",
     "site": "https://www.augusta.edu",
     "nearestCampus": "Augusta",
     "miles": 133,
     "logo": "img/logos/augusta-university.png"
    },
    {
     "name": "Georgia Southwestern State University",
     "programs": [
      {
       "name": "Accounting (BBA)",
       "url": "https://www.gsw.edu/college-of-business-and-computing/accounting"
      },
      {
       "name": "Human Resource Management (BBA)",
       "url": "https://www.gsw.edu/college-of-business-and-computing/hr"
      },
      {
       "name": "Management (BBA)",
       "url": "https://www.gsw.edu/college-of-business-and-computing/management"
      },
      {
       "name": "Marketing (BBA)",
       "url": "https://www.gsw.edu/college-of-business-and-computing/marketing"
      },
      {
       "name": "MBA (online)",
       "url": "https://www.gsw.edu/college-of-business-and-computing/mba-program"
      },
      {
       "name": "Project Management certification",
       "url": "https://www.gsw.edu/college-of-business-and-computing/project-management"
      },
      {
       "name": "Entrepreneurship certification",
       "url": "https://www.gsw.edu/college-of-business-and-computing/entrepreneurship"
      }
     ],
     "group": "usg",
     "site": "https://www.gsw.edu",
     "nearestCampus": "Americus",
     "miles": 150,
     "short": "GSW",
     "logo": "img/logos/georgia-southwestern-state-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:GASouthwesternU_seal.png"
    },
    {
     "name": "Georgia Southern University",
     "programs": [
      {
       "name": "Finance",
       "url": "https://www.georgiasouthern.edu/degrees/finance-major"
      },
      {
       "name": "Economics",
       "url": "https://www.georgiasouthern.edu/degrees/business-economics-major"
      },
      {
       "name": "Management",
       "url": "https://www.georgiasouthern.edu/degrees/bachelors-in-management-degree"
      },
      {
       "name": "Public Relations",
       "url": "https://www.georgiasouthern.edu/degrees/public-relations-major"
      },
      {
       "name": "Communication Studies",
       "url": "https://www.georgiasouthern.edu/degrees/communication-studies-major"
      },
      {
       "name": "Graphic Design",
       "url": "https://www.georgiasouthern.edu/degrees/bachelor-of-fine-arts-graphic-design"
      },
      {
       "name": "Multimedia Film and Production",
       "url": "https://www.georgiasouthern.edu/degrees/multimedia-film-production-major"
      },
      {
       "name": "Animation",
       "url": "https://www.georgiasouthern.edu/degrees/bachelor-of-fine-arts"
      },
      {
       "name": "Instructional Design and Technology",
       "url": "https://www.georgiasouthern.edu/degrees/graduate-certificate-in-instructional-technology"
      }
     ],
     "group": "usg",
     "site": "https://www.georgiasouthern.edu",
     "nearestCampus": "Swainsboro",
     "miles": 152,
     "short": "GS",
     "logo": "img/logos/georgia-southern-university.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:Georgia_Southern_University_logo.svg"
    },
    {
     "name": "Albany State University",
     "programs": [
      {
       "name": "Accounting (Bachelor’s)",
       "url": "https://catalog.asurams.edu/undergraduate/professional-studies/business/bs-accounting/"
      },
      {
       "name": "Management (BS)",
       "url": "https://catalog.asurams.edu/undergraduate/professional-studies/business/bs-management/"
      },
      {
       "name": "Marketing (Bachelor’s)",
       "url": "https://catalog.asurams.edu/undergraduate/professional-studies/business/bs-marketing/"
      },
      {
       "name": "Organizational Leadership (BS)",
       "url": "https://catalog.asurams.edu/undergraduate/arts-sciences/social-sciences/orgl/"
      },
      {
       "name": "Mass Communication (Bachelor’s)",
       "url": "https://catalog.asurams.edu/undergraduate/arts-sciences/social-sciences/mass-comm-ba/"
      }
     ],
     "group": "usg",
     "site": "https://www.asurams.edu",
     "nearestCampus": "Albany",
     "miles": 184,
     "logo": "img/logos/albany-state.png"
    },
    {
     "name": "Abraham Baldwin Agricultural College",
     "programs": [
      {
       "name": "Business (BS), with tracks in Economics, General Business, and Management",
       "url": "https://www.abac.edu/programs/stafford-school-of-business/bachelor-of-science-business.html"
      },
      {
       "name": "Writing and Communication (BS)",
       "url": "https://www.abac.edu/programs/school-socsci-edu-arts/bs-writing-communication.html"
      },
      {
       "name": "Agricultural Communication (BS)",
       "url": "https://www.abac.edu/programs/school-agriculture-natural-resources/bs-agricultural-communication.html"
      },
      {
       "name": "Agribusiness (BS)",
       "url": "https://www.abac.edu/programs/school-agriculture-natural-resources/bs-agribusiness.html"
      }
     ],
     "group": "usg",
     "site": "https://www.abac.edu",
     "nearestCampus": "Tifton",
     "miles": 193,
     "logo": "img/logos/abac.png"
    },
    {
     "name": "South Georgia State College",
     "programs": [
      {
       "name": "Business Administration (A.S.)",
       "url": "https://www.sgsc.edu/academics/business-administration"
      },
      {
       "name": "Communication (A.A.)",
       "url": "https://www.sgsc.edu/academics/communication"
      }
     ],
     "group": "usg",
     "site": "https://www.sgsc.edu",
     "nearestCampus": "Douglas",
     "miles": 202,
     "logo": "img/logos/south-georgia-state-college.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:SouthGeorgiaStateCollegeLogo.png"
    },
    {
     "name": "Valdosta State University",
     "programs": [
      {
       "name": "Accounting (BBA)",
       "url": "http://catalog.valdosta.edu/undergraduate/academic-programs/business-administration/accounting/bba-accounting/"
      },
      {
       "name": "Economics (BBA)",
       "url": "http://catalog.valdosta.edu/undergraduate/academic-programs/business-administration/economics-finance-healthcare-administration/bba-economics/"
      },
      {
       "name": "Finance (BBA)",
       "url": "http://catalog.valdosta.edu/undergraduate/academic-programs/business-administration/economics-finance-healthcare-administration/bba-finance/"
      },
      {
       "name": "General Business (BBA)",
       "url": "http://catalog.valdosta.edu/undergraduate/academic-programs/business-administration/marketing-management/bba-general-business-online/"
      },
      {
       "name": "Management (BBA)",
       "url": "http://catalog.valdosta.edu/undergraduate/academic-programs/business-administration/marketing-management/bba-management/"
      },
      {
       "name": "Marketing (BBA)",
       "url": "http://catalog.valdosta.edu/undergraduate/academic-programs/business-administration/marketing-management/bba-marketing/"
      },
      {
       "name": "Organizational Leadership (BAS)",
       "url": "http://catalog.valdosta.edu/undergraduate/academic-programs/interdisciplinary-multidisciplinary-studies/bs-organizational-leadership/"
      },
      {
       "name": "Communication – Public Relations (BFA)",
       "url": "http://catalog.valdosta.edu/undergraduate/academic-programs/arts/communication-arts/bfa-speech-communication/"
      },
      {
       "name": "Communication – Organizational Communication (BFA)",
       "url": "http://catalog.valdosta.edu/undergraduate/academic-programs/arts/communication-arts/bfa-speech-communication/"
      },
      {
       "name": "Interior Design (BFA)",
       "url": "http://catalog.valdosta.edu/undergraduate/academic-programs/arts/art/bfa-interior-design/"
      },
      {
       "name": "Georgia WebMBA (online)",
       "url": "https://www.valdosta.edu/academics/graduate-school/our-programs/webmba.php"
      },
      {
       "name": "Internal Audit Certificate",
       "url": "https://www.valdosta.edu/colleges/business/accounting/iac-program.php"
      }
     ],
     "group": "usg",
     "site": "https://www.valdosta.edu",
     "nearestCampus": "Valdosta",
     "miles": 238,
     "logo": "img/logos/valdosta-state-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Valdosta_university_logo.png"
    },
    {
     "name": "College of Coastal Georgia",
     "programs": [
      {
       "name": "Accounting (BS)",
       "url": "https://www.ccga.edu/academics/business/accounting/"
      },
      {
       "name": "General Business (BBA), with concentrations in Economics, Entrepreneurship, Leadership, and Management",
       "url": "https://www.ccga.edu/academics/business/generalbusiness/"
      },
      {
       "name": "Workforce Management and Leadership (Bachelor’s)",
       "url": "https://www.ccga.edu/academics/business/workforcemanagement-and-leadership/"
      },
      {
       "name": "Interdisciplinary Studies – Business or Communications concentration (BS)",
       "url": "https://www.ccga.edu/academics/artsandsciences/interdisciplinary-studies/"
      }
     ],
     "group": "usg",
     "site": "https://www.ccga.edu",
     "nearestCampus": "Brunswick",
     "miles": 260,
     "short": "CCGA",
     "logo": "img/logos/college-of-coastal-georgia.png",
     "logoSource": "https://en.wikipedia.org/wiki/File:College_of_Coastal_Georgia_(seal).png"
    },
    {
     "name": "Agnes Scott College",
     "programs": [
      {
       "name": "Business Management (Major; Minor)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/business-management/index.html"
      },
      {
       "name": "Economics (Major; Minor)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/economics/index.html"
      },
      {
       "name": "Mathematics-Economics (Major)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/mathematics/index.html"
      },
      {
       "name": "Pre-Law (Pre-professional Track)",
       "url": "https://www.agnesscott.edu/academics/majors-minors/pre-law/index.html"
      }
     ],
     "group": "private",
     "site": "https://www.agnesscott.edu/",
     "nearestCampus": "Decatur",
     "miles": 33,
     "logo": "img/logos/agnes-scott-college.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Agnes_Scott_College_wordmark.svg"
    },
    {
     "name": "Savannah College of Art and Design",
     "programs": [
      {
       "name": "Advertising (B.A.; B.F.A.; M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/advertising"
      },
      {
       "name": "Business of Beauty and Fragrance (B.F.A.)",
       "url": "https://www.scad.edu/academics/programs/business-beauty-and-fragrance"
      },
      {
       "name": "Creative Business Leadership (M.A.; M.B.I.)",
       "url": "https://www.scad.edu/academics/programs/creative-business-leadership"
      },
      {
       "name": "Design Management (M.A.; M.B.I.)",
       "url": "https://www.scad.edu/academics/programs/design-management"
      },
      {
       "name": "Fashion Marketing and Management (B.F.A.)",
       "url": "https://www.scad.edu/academics/programs/fashion-marketing-and-management"
      },
      {
       "name": "Luxury and Brand Management (M.A.; M.F.A.)",
       "url": "https://www.scad.edu/academics/programs/luxury-and-brand-management"
      },
      {
       "name": "Service Design (B.F.A.; M.A.; M.B.I.)",
       "url": "https://www.scad.edu/academics/programs/service-design"
      }
     ],
     "group": "private",
     "site": "https://www.scad.edu/",
     "nearestCampus": "Atlanta",
     "miles": 34,
     "logo": "img/logos/savannah-college-of-art-and-design.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Scad_college_art_design_logo.png"
    },
    {
     "name": "Mercer University",
     "programs": [
      {
       "name": "Accounting (BBA)",
       "url": "https://business.mercer.edu/programs/undergraduate-bba/"
      },
      {
       "name": "Finance (BBA)",
       "url": "https://business.mercer.edu/programs/undergraduate-bba/"
      },
      {
       "name": "Marketing (BBA)",
       "url": "https://business.mercer.edu/programs/undergraduate-bba/"
      },
      {
       "name": "Business Administration (BBA)",
       "url": "https://business.mercer.edu/programs/undergraduate-bba/"
      },
      {
       "name": "Economics (BBA)",
       "url": "https://business.mercer.edu/programs/undergraduate-bba/"
      },
      {
       "name": "Entrepreneurship (BBA)",
       "url": "https://business.mercer.edu/programs/undergraduate-bba/"
      },
      {
       "name": "International Business (BBA)",
       "url": "https://business.mercer.edu/programs/undergraduate/international-business"
      },
      {
       "name": "Human Resources Management (BBA)",
       "url": "https://business.mercer.edu/programs/"
      },
      {
       "name": "Evening MBA",
       "url": "https://business.mercer.edu/programs/mba"
      },
      {
       "name": "Master of Accountancy (MAcc)",
       "url": "https://business.mercer.edu/programs/master-of-accountancy/"
      },
      {
       "name": "Civil Engineering (BSE)",
       "url": "https://engineering.mercer.edu/academic-programs/undergraduate-programs/civil-engineering/"
      },
      {
       "name": "Environmental Engineering (BSE)",
       "url": "https://engineering.mercer.edu/environmental"
      },
      {
       "name": "Technical Communication (BS)",
       "url": "https://engineering.mercer.edu/academic-programs/departments/technical-communication/"
      },
      {
       "name": "Civil Engineering (MSE)",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/civil-engineering-mse/"
      },
      {
       "name": "Environmental Engineering (MSE)",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/environmental-engineering-mse/"
      },
      {
       "name": "Engineering Management (MSE)",
       "url": "https://engineering.mercer.edu/academics/graduate/engineering-management.cfm"
      },
      {
       "name": "Technical Communication Management (MS)",
       "url": "https://engineering.mercer.edu/ms-tcm"
      },
      {
       "name": "Technical Management (MS)",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/technical-management-ms/"
      },
      {
       "name": "Environmental Systems (MS)",
       "url": "https://engineering.mercer.edu/academic-programs/graduate-programs/environmental-systems-ms/"
      },
      {
       "name": "Juris Doctor (JD)",
       "url": "https://law.mercer.edu/academics/"
      }
     ],
     "group": "private",
     "site": "https://www.mercer.edu/",
     "nearestCampus": "Macon",
     "miles": 100,
     "logo": "img/logos/mercer-university.png",
     "logoSource": "https://commons.wikimedia.org/wiki/File:Mercer_University_logo.png"
    }
   ]
  }
 }
};
