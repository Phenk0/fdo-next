export type ProgramDocument = {
  title: string;
  href: string;
};

export type ProgramPerson = {
  name: string;
  href?: string;
  email?: string;
  description?: string;
};

export type ProgramInfo = {
  title: string;
  degree: "Бакалавр" | "Магістр" | "Доктор філософії";
  kind: "Освітньо-професійна" | "Освітньо-наукова";
  field: "А Освіта";
  specialty: "А2 Дошкільна освіта" | "А4 Середня освіта";
  subject?: "А4.11 Середня освіта (Фізична культура)";
  qualification?: string;
  qualificationEducational?: string;
  qualificationProfessional?: string;
  guarantor: ProgramPerson;
};

export type PublicDiscussion = {
  description: string[];
  projectGroupHead?: ProgramPerson;
  project?: ProgramDocument;
};

export type ProgramReview = {
  reviewer: string;
  description?: string;
  document: ProgramDocument;
};

export type DiscussionGroup = {
  title: string;
  documents: ProgramDocument[];
};

export type Curriculum = {
  fullTime?: ProgramDocument;
  partTime?: ProgramDocument;
  documents?: ProgramDocument[];
};

export type AcademicYear = {
  year: string;
  programs?: {
    current?: ProgramDocument[];
    projects?: ProgramDocument[];
  };
  publicDiscussion?: PublicDiscussion;
  curriculum?: Curriculum;
  reviews?: ProgramReview[];
  discussions?: DiscussionGroup[];
  accreditation?: ProgramDocument[];
  monitoring?: ProgramDocument[];
};
