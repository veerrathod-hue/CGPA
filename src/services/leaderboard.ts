import { supabase } from '../lib/supabase';

export interface LeaderboardEntry {
    id: string;
    name: string;
    score: number;
    avatar_url?: string;
    created_at: string;
    rank?: number;
    trend?: 'up' | 'down' | 'same';
}

/**
 * Fetch the top 50 users from the leaderboard
 */
export const fetchLeaderboard = async (): Promise<LeaderboardEntry[]> => {
    const { data, error } = await supabase
        .from('leaderboard_entries')
        .select('*')
        .order('score', { ascending: false })
        .limit(50);

    if (error) {
        console.error('Error fetching leaderboard:', error);
        throw error;
    }

    return data.map((entry, index) => ({
        ...entry,
        rank: index + 1,
        trend: 'same' // Simplified trend logic for now
    })) as LeaderboardEntry[];
};

/**
 * Submit or update a user's score.
 * Uses a device-specific ID stored in localStorage to persist identity without full Auth.
 */
export const submitScore = async (name: string, score: number): Promise<void> => {
    let userId = localStorage.getItem('hub_user_id');

    if (!userId) {
        userId = crypto.randomUUID();
        localStorage.setItem('hub_user_id', userId);
    }

    const { error } = await supabase
        .from('leaderboard_entries')
        .upsert({
            id: userId,
            name,
            score,
            created_at: new Date().toISOString()
        }, {
            onConflict: 'id'
        });

    if (error) {
        console.error('Error submitting score:', error);
        throw error;
    }
};

/**
 * Calculate user rank if they are not in the top 50.
 * Uses a count query of users with a higher score.
 */
export const getUserRank = async (score: number): Promise<number> => {
    const { count, error } = await supabase
        .from('leaderboard_entries')
        .select('*', { count: 'exact', head: true })
        .gt('score', score);

    if (error) {
        console.error('Error calculating rank:', error);
        throw error;
    }

    return (count || 0) + 1;
};
