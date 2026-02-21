import { verifySession } from '@/lib/descope';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request) {
  try {
    const authHeader = request.headers.get('authorization');
    const sessionToken = authHeader?.replace('Bearer ', '');

    if (!sessionToken) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Verify token with Descope server-side
    const authInfo = await verifySession(sessionToken);
    const claims = authInfo.token;

    const userId = claims.sub;
    const email = claims.email || '';
    const name = claims.name || claims.given_name || email.split('@')[0] || '';
    const avatar = claims.picture || null;

    // Upsert user into Supabase users table
    const { data, error } = await supabaseAdmin
      .from('users')
      .upsert(
        {
          id: userId,
          email,
          name,
          avatar,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      )
      .select()
      .single();

    if (error) {
      console.error('[sync-user] Supabase error:', error.message);
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ user: data });
  } catch (err) {
    console.error('[sync-user] Error:', err.message);
    return Response.json({ error: err.message }, { status: 500 });
  }
}
