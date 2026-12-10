import { defineEventHandler } from 'h3'

export default defineEventHandler(async () => {
  // no Supabase config on this host (e.g. a plain `node .output/server` run without .env): empty deck, not a 500
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return []
  const supabase = getSupabase()
  const bucket = getBucket()

  const { data, error } = await supabase.storage
    .from(bucket)
    .download('beats.json')

  if (error || !data) {
    return []
  }

  try {
    const text = await data.text()
    return JSON.parse(text)
  } catch (e) {
    return []
  }
})
