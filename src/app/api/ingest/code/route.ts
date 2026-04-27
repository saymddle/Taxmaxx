import { createServiceClient } from '@/lib/supabaseClient'

export async function POST(req: Request) {
  try {
    const supabase = createServiceClient()
    const body = await req.json()

    const { codes, sections = [], tags = [], related_slugs = [] } = body

    if (!Array.isArray(codes) || codes.length === 0) {
      return Response.json({ error: 'codes array is required' }, { status: 400 })
    }

    // Build slug → sections/tags lookup from top-level arrays
    const sectionsBySlug: Record<string, unknown[]> = {}
    for (const s of sections) {
      sectionsBySlug[s.slug] = s.blocks ?? []
    }

    const tagsBySlug: Record<string, string[]> = {}
    for (const t of tags) {
      tagsBySlug[t.slug] = t.tags ?? []
    }

    const inserted: string[] = []
    const errors: { slug: string; error: string }[] = []

    for (const code of codes) {
      const { error } = await supabase.from('codes').insert({
        slug: code.slug,
        title: code.title,
        definition: code.definition,
        irc_reference: code.irc_reference,
        irs_source: code.irs_source,
        source_section: code.source_section,
        why_it_exists: code.why_it_exists,
        scene: code.scene,
        rule_type: code.rule_type,
        qualification_rules: code.qualification_rules ?? [],
        qualifies: code.qualifies ?? [],
        not_qualifies: code.not_qualifies ?? [],
        mistakes: code.mistakes ?? [],
        why_missed: code.why_missed,
        when_to_use: code.when_to_use,
        scenario: code.scenario,
        scenario_explanation: code.scenario_explanation ?? [],
        matched_rules: code.matched_rules ?? [],
        tags: tagsBySlug[code.slug] ?? [],
        sections: sectionsBySlug[code.slug] ?? [],
        related_slugs: related_slugs,
      })

      if (error) {
        errors.push({ slug: code.slug, error: error.message })
      } else {
        inserted.push(code.slug)
      }
    }

    console.log(`[ingest/code] inserted: ${inserted.length}, errors: ${errors.length}`)

    if (errors.length > 0) {
      return Response.json({ status: 'partial', inserted, errors }, { status: 207 })
    }

    return Response.json({ status: 'success', inserted })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('[ingest/code] fatal:', message)
    return Response.json({ error: message }, { status: 500 })
  }
}
