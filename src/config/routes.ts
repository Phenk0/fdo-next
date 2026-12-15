import type { Department } from "@/generated/prisma/enums";

export const routes = {
  home: "/",

  news: {
    index: "/news",
    article: (slug: string) => `/news/${slug}`,
  },

  about: {
    index: "/about",
    departments: {
      index: "/about/departments",
      department: (department: Department) =>
        `/about/departments/${department.toLowerCase()}`,
      employee: (department: Department, slug: string) =>
        `/about/departments/${department.toLowerCase()}/${slug}`,
    },
    deanery: "/about/deanery",
    academicCouncil: "/about/academic-council",
    regulations: "/about/regulations",
    stakeholders: {
      index: "/about/stakeholders",
      personnel: "/about/stakeholders/personnel",
      plan: "/about/stakeholders/plan",
      provisions: "/about/stakeholders/provisions",
    },
    careerGuidance: "/about/career-guidance",
    mtb: "/about/mtb",
  },

  discipline: {
    index: "/discipline",
    guestLectures: "/news?tags=guest_lecture",
    educationalSchedule: "/discipline/educational-schedule",
    examination: {
      index: "/discipline/examination",
      attestationSchedule: "/discipline/examination/attestation-schedule",
      intermediateAttestationSchedule:
        "/discipline/examination/intermediate-attestation-schedule",
      sessionSchedule: "/discipline/examination/session-schedule",
    },
    programs: {
      index: "/discipline/programs",
      preschool: {
        english: "/discipline/programs/preschool-english",
        psychology: "/discipline/programs/preschool-psychology",
        physical: "/discipline/programs/preschool-physical",
        primary: "/discipline/programs/preschool-primary",
        bachelor: "/discipline/programs/preschool-bachelor",
        master: "/discipline/programs/preschool-master",
        phd: "/discipline/programs/preschool-phd",
      },
      physical: {
        bachelor: "/discipline/programs/physical-bachelor",
        master: "/discipline/programs/physical-master",
      },
    },
    regulatoryOk: "/discipline/regulatory-ok",
    selectiveOk: "/discipline/selective-ok",
    dual: "/discipline/dual",
    nonFormalEducation: "/discipline/non-formal-education",
    academicMobility: "/news?tags=academic_mobility",
    practices: {
      index: "/discipline/practices",
      news: "/news?tags=practices",
      programs: "/discipline/practices/programs",
      agreements: "/discipline/practices/agreements",
    },
    resultsAttestation: {
      index: "/discipline/results-attestation",
      intermediate: "/discipline/results-attestation/intermediate",
      semester: "/discipline/results-attestation/semester",
      final: "/discipline/results-attestation/final",
    },
  },

  science: {
    index: "/science",
    research: {
      index: "/science/research",
      sportLab: {
        index: "/science/research/sport-lab",
        personnel: "/science/research/sport-lab/personnel",
        plan: "/science/research/sport-lab/plan",
        report: "/science/research/sport-lab/report",
      },
      childHealth: {
        index: "/science/research/child-health",
        personnel: "/science/research/child-health/personnel",
        plan: "/science/research/child-health/plan",
        report: "/science/research/child-health/report",
      },
    },
    international: {
      index: "/science/international",
      jeanMonnet: "/science/international/jean-monnet",
      internship: "/science/international/internship",
    },
    projectImplementation: "/science/project-implementation",
  },

  student: {
    index: "/student",
    localGovernment: "/student/local-government",
    starostat: "/student/starostat",
    extracurricular: "/news?tags=extracurricular",
    rating: "/student/rating",
    science: "/student/science",
    sportsElite: "/student/sports-elite",
    scienceProjectContestZdzn: {
      index: "/student/science-project-contest-zdzn",
      newsRegulation: "/student/science-project-contest-zdzn/news-regulation",
      registration: "/student/science-project-contest-zdzn/registration",
      flow: "/student/science-project-contest-zdzn/flow",
    },
  },

  entrants: {
    index: "/entrants",
    introduction: "/entrants/introduction",
  },

  alumni: {
    index: "/alumni",
    association: "/alumni/association",
    reviews: "/alumni/reviews",
    honored: "/alumni/honored",
    warLosses: "/alumni/war-losses",
  },

  vacancies: "/vacancies-list",
  emergency: "/emergency-situation",
  map: "/map",
} as const;
