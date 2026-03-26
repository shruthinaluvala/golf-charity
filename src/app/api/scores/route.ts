import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Server-side supabase client for API routes using the Service Auth Key (or standard if passed auth headers)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(req: Request) {
  try {
    const { userId, score, playedAt } = await req.json();

    if (!userId || !score || score < 1 || score > 45) {
      return NextResponse.json({ error: 'Invalid score payload' }, { status: 400 });
    }

    // Insert the new score
    const { error: insertError } = await supabase
      .from('scores')
      .insert([{ user_id: userId, score, played_at: playedAt }]);

    if (insertError) throw new Error(insertError.message);

    // Fetch all user scores ordered by date descending
    const { data: userScores, error: fetchError } = await supabase
      .from('scores')
      .select('id')
      .eq('user_id', userId)
      .order('played_at', { ascending: false })
      .order('created_at', { ascending: false });

    if (fetchError) throw new Error(fetchError.message);

    // If more than 5 scores exist, delete the oldest ones (FIFO rolling logic)
    if (userScores && userScores.length > 5) {
      const idsToDelete = userScores.slice(5).map(s => s.id);
      
      const { error: deleteError } = await supabase
        .from('scores')
        .delete()
        .in('id', idsToDelete);

      if (deleteError) throw new Error(deleteError.message);
    }

    return NextResponse.json({ success: true, message: 'Score saved and history trimmed' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
