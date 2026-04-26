insert into public.codes
  (slug, category, risk, title, definition, tags, sections, related_slugs, trending, saved)
values
  (
    'section-179-deduction',
    'Business Deductions',
    'medium',
    'Section 179 Deduction',
    'Allows eligible businesses to deduct the cost of qualifying property placed in service during the tax year, subject to annual limits and taxable income constraints.',
    array['equipment', 'depreciation', 'small business'],
    '[{"heading":"Plain-English Rule","body":"A business may expense qualifying tangible property in the year it is placed in service instead of depreciating the cost over time."},{"heading":"Common Use","body":"Often reviewed for machinery, computers, office furniture, and certain improvements purchased for active business use."},{"heading":"Watch Point","body":"The deduction can be limited by taxable business income and may be reduced when total qualifying purchases exceed the phaseout threshold."}]'::jsonb,
    array['bonus-depreciation', 'qualified-business-income'],
    true,
    true
  ),
  (
    'bonus-depreciation',
    'Business Deductions',
    'medium',
    'Bonus Depreciation',
    'Permits accelerated depreciation for qualifying property, allowing a large portion of eligible costs to be deducted earlier in the asset life.',
    array['assets', 'depreciation', 'planning'],
    '[{"heading":"Plain-English Rule","body":"Bonus depreciation accelerates cost recovery for eligible assets after they are placed in service."},{"heading":"Planning Context","body":"It is commonly compared with Section 179 because each rule can affect timing, limitations, and state conformity differently."}]'::jsonb,
    array['section-179-deduction', 'listed-property'],
    true,
    false
  ),
  (
    'qualified-business-income',
    'Pass-Through Income',
    'high',
    'Qualified Business Income Deduction',
    'A deduction for eligible pass-through business owners that may reduce taxable income by up to 20% of qualified business income, subject to wage, property, and income limitations.',
    array['qbi', 'pass-through', 'owners'],
    '[{"heading":"Plain-English Rule","body":"Eligible owners of sole proprietorships, partnerships, S corporations, and some trusts may claim a deduction tied to qualified business income."},{"heading":"Risk Factors","body":"Specified service trades, high taxable income, wage limits, and qualified property limits can materially change eligibility."}]'::jsonb,
    array['reasonable-compensation', 'section-179-deduction'],
    true,
    false
  ),
  (
    'home-office-deduction',
    'Individual Deductions',
    'medium',
    'Home Office Deduction',
    'Allows qualifying taxpayers to deduct expenses for a portion of a home used regularly and exclusively as a principal place of business.',
    array['self-employed', 'expenses', 'workspace'],
    '[{"heading":"Plain-English Rule","body":"The space must generally be used exclusively and regularly for business, with either actual expense or simplified calculation methods available."},{"heading":"Documentation","body":"Taxpayers commonly retain floor plans, photos, utility statements, rent or mortgage records, and business-use notes."}]'::jsonb,
    array['business-mileage', 'ordinary-necessary-expenses'],
    false,
    false
  ),
  (
    'business-mileage',
    'Business Expenses',
    'low',
    'Business Mileage',
    'Covers deductions for eligible business use of a personal vehicle using either a standard mileage rate or actual expense method.',
    array['vehicle', 'records', 'self-employed'],
    '[{"heading":"Plain-English Rule","body":"Business miles may be deductible when the taxpayer keeps reliable records showing date, destination, purpose, and mileage."},{"heading":"Common Exclusion","body":"Regular commuting between home and a primary workplace is generally not treated as deductible business mileage."}]'::jsonb,
    array['home-office-deduction', 'ordinary-necessary-expenses'],
    false,
    false
  ),
  (
    'ordinary-necessary-expenses',
    'Business Expenses',
    'low',
    'Ordinary and Necessary Expenses',
    'The baseline standard for business deductions: expenses should be common, accepted, helpful, and appropriate for the trade or business.',
    array['deductions', 'substantiation', 'expenses'],
    '[{"heading":"Plain-English Rule","body":"A deductible business expense usually needs a business purpose and records that support amount, timing, and relationship to the activity."},{"heading":"Review Lens","body":"Personal expenses, mixed-use costs, and unsupported payments require extra care before being treated as deductible."}]'::jsonb,
    array['home-office-deduction', 'business-mileage'],
    false,
    false
  ),
  (
    'listed-property',
    'Compliance',
    'high',
    'Listed Property',
    'Applies stricter substantiation requirements to certain property that can be used for both business and personal purposes.',
    array['substantiation', 'assets', 'records'],
    '[{"heading":"Plain-English Rule","body":"Taxpayers should document business use percentage and maintain records for assets with mixed personal and business use."},{"heading":"Examples","body":"Passenger vehicles and certain entertainment or recording equipment are common review areas."}]'::jsonb,
    array['bonus-depreciation', 'business-mileage'],
    false,
    false
  ),
  (
    'reasonable-compensation',
    'S Corporation',
    'high',
    'Reasonable Compensation',
    'S corporation shareholder-employees generally must receive reasonable wages for services before taking non-wage distributions.',
    array['s corporation', 'payroll', 'owners'],
    '[{"heading":"Plain-English Rule","body":"Owner compensation should reflect the value of services performed, industry norms, role, time, revenue, and comparable pay."},{"heading":"Compliance Concern","body":"Underpaying wages while taking large distributions can create payroll tax exposure and audit risk."}]'::jsonb,
    array['qualified-business-income', 'ordinary-necessary-expenses'],
    false,
    false
  )
on conflict (slug) do update set
  category = excluded.category,
  risk = excluded.risk,
  title = excluded.title,
  definition = excluded.definition,
  tags = excluded.tags,
  sections = excluded.sections,
  related_slugs = excluded.related_slugs,
  trending = excluded.trending,
  saved = excluded.saved;
