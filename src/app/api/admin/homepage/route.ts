
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

const allowedFields = [
  'hero_title',
    'hero_subtitle',
      'about_text',
        'promo_text',
          'banner_image_url',
            'whatsapp_number',
              'contact_phone',
              ] as const

              async function checkOwner() {
                const supabase = await createClient()
                  const { data: { user } } = await supabase.auth.getUser()

                    if (!user) {
                        return { supabase, error: NextResponse.json({ error: 'Please log in' }, { status: 401 }) }
                          }

                            const { data: profile } = await supabase
                                .from('profiles')
                                    .select('role')
                                        .eq('id', user.id)
                                            .single()

                                              if (!profile || !['owner', 'manager'].includes(profile.role)) {
                                                  return { supabase, error: NextResponse.json({ error: 'Access denied' }, { status: 403 }) }
                                                    }

                                                      return { supabase, error: null }
                                                      }

                                                      export async function GET() {
                                                        const { supabase, error } = await checkOwner()
                                                          if (error) return error

                                                            const { data, error: dbError } = await supabase
                                                                .from('site_settings')
                                                                    .select('*')
                                                                        .limit(1)
                                                                            .maybeSingle()

                                                                              if (dbError) {
                                                                                  return NextResponse.json({ error: dbError.message }, { status: 500 })
                                                                                    }

                                                                                      return NextResponse.json(data || {})
                                                                                      }

                                                                                      export async function POST(request: Request) {
                                                                                        const { supabase, error } = await checkOwner()
                                                                                          if (error) return error

                                                                                            try {
                                                                                                const body = await request.json()
                                                                                                    const updates: Record<string, string> = {}

                                                                                                        for (const field of allowedFields) {
                                                                                                              if (typeof body[field] === 'string') {
                                                                                                                      updates[field] = body[field].slice(0, 5000)
                                                                                                                            }
                                                                                                                                }

                                                                                                                                    const { data: existing } = await supabase
                                                                                                                                          .from('site_settings')
                                                                                                                                                .select('id')
                                                                                                                                                      .limit(1)
                                                                                                                                                            .maybeSingle()

                                                                                                                                                                const result = existing
                                                                                                                                                                      ? await supabase
                                                                                                                                                                                .from('site_settings')
                                                                                                                                                                                          .update({ ...updates, updated_at: new Date().toISOString() })
                                                                                                                                                                                                    .eq('id', existing.id)
                                                                                                                                                                                                          : await supabase
                                                                                                                                                                                                                    .from('site_settings')
                                                                                                                                                                                                                              .insert(updates)

                                                                                                                                                                                                                                  if (result.error) {
                                                                                                                                                                                                                                        return NextResponse.json({ error: result.error.message }, { status: 500 })
                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                return NextResponse.json({ success: true })
                                                                                                                                                                                                                                                  } catch {
                                                                                                                                                                                                                                                      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                        