import { NextRequest, NextResponse } from 'next/server'
import { checkUsername } from '@/lib/checkers'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const username = searchParams.get('username')?.trim()
  const platform = searchParams.get('platform')?.trim()

  if (!username || !platform) {
    return NextResponse.json({ error: 'Missing username or platform' }, { status: 400 })
  }

  // basic sanity — alphanumeric + _ . -
  if (!/^[a-zA-Z0-9_.\-]{1,39}$/.test(username)) {
    return NextResponse.json({ result: 'unknown' })
  }

  const result = await checkUsername(platform, username)
  return NextResponse.json({ result })
}
