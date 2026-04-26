import { createClient } from '@/lib/supabaseClient'

export async function POST(req: Request) {
  const supabase = createClient()
  const body = await req.json()

  for (const code of body.codes) {
    // 1. Insert code
    const { data: insertedCode, error } = await supabase
      .from('codes')
      .insert({
        slug: code.slug,
        title: code.title,
        definition: code.definition,
        irs_reference: code.irs_reference,
        category: code.category,
        risk_level: code.risk_level
      })
      .select()
      .single()

    if (error) throw error

    const codeId = insertedCode.id

    // 2. Insert sections
    const sections = code.sections.map((s: any, i: number) => ({
      code_id: codeId,
      section_type: s.type,
      content: Array.isArray(s.content)
        ? JSON.stringify(s.content)
        : s.content,
      order_index: i
    }))

    await supabase.from('code_sections').insert(sections)

    // 3. Handle tags
    for (const tagName of code.tags) {
      let { data: tag } = await supabase
        .from('tags')
        .select('*')
        .eq('name', tagName)
        .single()

      if (!tag) {
        const { data: newTag } = await supabase
          .from('tags')
          .insert({ name: tagName })
          .select()
          .single()
        tag = newTag
      }

      await supabase.from('code_tags').insert({
        code_id: codeId,
        tag_id: tag.id
      })
    }

    // 4. Related codes (by slug lookup)
    for (const slug of code.related_slugs || []) {
      const { data: related } = await supabase
        .from('codes')
        .select('id')
        .eq('slug', slug)
        .single()

      if (related) {
        await supabase.from('related_codes').insert({
          code_id: codeId,
          related_code_id: related.id
        })
      }
    }
  }

  return Response.json({ status: 'success' })
}
