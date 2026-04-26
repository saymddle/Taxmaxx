export type RiskLevel = "low" | "medium" | "high";

export type CodeSection = {
  heading: string;
  body: string;
};

// Ingest pipeline types

export type CodeEntry = {
  slug: string;
  category: string;
  risk: RiskLevel;
  title: string;
  definition: string;
  tags: string[];
  irs_section: string;
};

export type CodeDetails = {
  qualification_rules: string[];
  deductible_items: string[];
  constraints: string[];
  exceptions: string[];
  when_to_use: string[];
};

export type Scenario = {
  code_index: number;
  scenario: string;
  scenario_explanation: string[];
  matched_rules: string[];
};

export type TaxCode = {
  id: string;
  slug: string;
  category: string;
  risk: RiskLevel;
  title: string;
  definition: string;
  tags: string[];
  sections: CodeSection[];
  relatedSlugs: string[];
  trending?: boolean;
  saved?: boolean;
};

export type Folder = {
  id: string;
  name: string;
  description?: string;
  codeSlugs: string[];
  createdAt: string;
};

export type FolderWithCodes = Folder & {
  codes: TaxCode[];
};
