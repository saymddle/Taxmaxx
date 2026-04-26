import type { Folder, TaxCode } from "./types";

export const taxCodes: TaxCode[] = [
  {
    id: "code-179",
    slug: "section-179-deduction",
    category: "Business Deductions",
    risk: "medium",
    title: "Section 179 Deduction",
    definition:
      "Allows eligible businesses to deduct the cost of qualifying property placed in service during the tax year, subject to annual limits and taxable income constraints.",
    tags: ["equipment", "depreciation", "small business"],
    trending: true,
    saved: true,
    relatedSlugs: ["bonus-depreciation", "qualified-business-income"],
    sections: [
      {
        heading: "Plain-English Rule",
        body: "A business may expense qualifying tangible property in the year it is placed in service instead of depreciating the cost over time.",
      },
      {
        heading: "Common Use",
        body: "Often reviewed for machinery, computers, office furniture, and certain improvements purchased for active business use.",
      },
      {
        heading: "Watch Point",
        body: "The deduction can be limited by taxable business income and may be reduced when total qualifying purchases exceed the phaseout threshold.",
      },
    ],
  },
  {
    id: "code-bonus",
    slug: "bonus-depreciation",
    category: "Business Deductions",
    risk: "medium",
    title: "Bonus Depreciation",
    definition:
      "Permits accelerated depreciation for qualifying property, allowing a large portion of eligible costs to be deducted earlier in the asset life.",
    tags: ["assets", "depreciation", "planning"],
    trending: true,
    relatedSlugs: ["section-179-deduction", "listed-property"],
    sections: [
      {
        heading: "Plain-English Rule",
        body: "Bonus depreciation accelerates cost recovery for eligible assets after they are placed in service.",
      },
      {
        heading: "Planning Context",
        body: "It is commonly compared with Section 179 because each rule can affect timing, limitations, and state conformity differently.",
      },
    ],
  },
  {
    id: "code-qbi",
    slug: "qualified-business-income",
    category: "Pass-Through Income",
    risk: "high",
    title: "Qualified Business Income Deduction",
    definition:
      "A deduction for eligible pass-through business owners that may reduce taxable income by up to 20% of qualified business income, subject to wage, property, and income limitations.",
    tags: ["qbi", "pass-through", "owners"],
    trending: true,
    relatedSlugs: ["reasonable-compensation", "section-179-deduction"],
    sections: [
      {
        heading: "Plain-English Rule",
        body: "Eligible owners of sole proprietorships, partnerships, S corporations, and some trusts may claim a deduction tied to qualified business income.",
      },
      {
        heading: "Risk Factors",
        body: "Specified service trades, high taxable income, wage limits, and qualified property limits can materially change eligibility.",
      },
    ],
  },
  {
    id: "code-home-office",
    slug: "home-office-deduction",
    category: "Individual Deductions",
    risk: "medium",
    title: "Home Office Deduction",
    definition:
      "Allows qualifying taxpayers to deduct expenses for a portion of a home used regularly and exclusively as a principal place of business.",
    tags: ["self-employed", "expenses", "workspace"],
    relatedSlugs: ["business-mileage", "ordinary-necessary-expenses"],
    sections: [
      {
        heading: "Plain-English Rule",
        body: "The space must generally be used exclusively and regularly for business, with either actual expense or simplified calculation methods available.",
      },
      {
        heading: "Documentation",
        body: "Taxpayers commonly retain floor plans, photos, utility statements, rent or mortgage records, and business-use notes.",
      },
    ],
  },
  {
    id: "code-mileage",
    slug: "business-mileage",
    category: "Business Expenses",
    risk: "low",
    title: "Business Mileage",
    definition:
      "Covers deductions for eligible business use of a personal vehicle using either a standard mileage rate or actual expense method.",
    tags: ["vehicle", "records", "self-employed"],
    relatedSlugs: ["home-office-deduction", "ordinary-necessary-expenses"],
    sections: [
      {
        heading: "Plain-English Rule",
        body: "Business miles may be deductible when the taxpayer keeps reliable records showing date, destination, purpose, and mileage.",
      },
      {
        heading: "Common Exclusion",
        body: "Regular commuting between home and a primary workplace is generally not treated as deductible business mileage.",
      },
    ],
  },
  {
    id: "code-ordinary",
    slug: "ordinary-necessary-expenses",
    category: "Business Expenses",
    risk: "low",
    title: "Ordinary and Necessary Expenses",
    definition:
      "The baseline standard for business deductions: expenses should be common, accepted, helpful, and appropriate for the trade or business.",
    tags: ["deductions", "substantiation", "expenses"],
    relatedSlugs: ["home-office-deduction", "business-mileage"],
    sections: [
      {
        heading: "Plain-English Rule",
        body: "A deductible business expense usually needs a business purpose and records that support amount, timing, and relationship to the activity.",
      },
      {
        heading: "Review Lens",
        body: "Personal expenses, mixed-use costs, and unsupported payments require extra care before being treated as deductible.",
      },
    ],
  },
  {
    id: "code-listed",
    slug: "listed-property",
    category: "Compliance",
    risk: "high",
    title: "Listed Property",
    definition:
      "Applies stricter substantiation requirements to certain property that can be used for both business and personal purposes.",
    tags: ["substantiation", "assets", "records"],
    relatedSlugs: ["bonus-depreciation", "business-mileage"],
    sections: [
      {
        heading: "Plain-English Rule",
        body: "Taxpayers should document business use percentage and maintain records for assets with mixed personal and business use.",
      },
      {
        heading: "Examples",
        body: "Passenger vehicles and certain entertainment or recording equipment are common review areas.",
      },
    ],
  },
  {
    id: "code-reasonable-comp",
    slug: "reasonable-compensation",
    category: "S Corporation",
    risk: "high",
    title: "Reasonable Compensation",
    definition:
      "S corporation shareholder-employees generally must receive reasonable wages for services before taking non-wage distributions.",
    tags: ["s corporation", "payroll", "owners"],
    relatedSlugs: ["qualified-business-income", "ordinary-necessary-expenses"],
    sections: [
      {
        heading: "Plain-English Rule",
        body: "Owner compensation should reflect the value of services performed, industry norms, role, time, revenue, and comparable pay.",
      },
      {
        heading: "Compliance Concern",
        body: "Underpaying wages while taking large distributions can create payroll tax exposure and audit risk.",
      },
    ],
  },
];

export const folders: Folder[] = [
  {
    id: "folder-business",
    name: "Business Owner Toolkit",
    description: "Common deductions and owner planning concepts.",
    codeSlugs: ["section-179-deduction", "qualified-business-income", "reasonable-compensation"],
    createdAt: "2026-01-04T12:00:00.000Z",
  },
  {
    id: "folder-records",
    name: "Records to Review",
    description: "Codes where documentation quality matters.",
    codeSlugs: ["business-mileage", "listed-property", "home-office-deduction"],
    createdAt: "2026-01-09T12:00:00.000Z",
  },
];
