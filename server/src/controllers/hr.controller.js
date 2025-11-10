import { eq } from 'drizzle-orm';
import { getDB } from '../config/db.js';
import { candidateProfiles, users } from '../models/schema.js';

export const listCandidates = async (req, res) => {
  try {
    const db = getDB();
    const results = await db
      .select()
      .from(candidateProfiles)
      .leftJoin(users, eq(candidateProfiles.userId, users.id));
    
    // Format the response
    const profiles = results.map(row => ({
      id: row.candidate_profiles.id,
      userId: row.candidate_profiles.userId || row.candidate_profiles.user_id,
      user_id: row.candidate_profiles.userId || row.candidate_profiles.user_id,
      personal_info: row.candidate_profiles.personalInfo || row.candidate_profiles.personal_info,
      education: row.candidate_profiles.education,
      experience: row.candidate_profiles.experience,
      avatarUrl: row.candidate_profiles.avatarUrl || row.candidate_profiles.avatar_url,
      user: {
        id: row.users.id,
        firstName: row.users.firstName || row.users.first_name,
        lastName: row.users.lastName || row.users.last_name,
        email: row.users.email
      }
    }));
    
    return res.json({ candidates: profiles });
  } catch (e) {
    console.error('List candidates error:', e);
    return res.status(500).json({ message: 'Failed to list candidates' });
  }
};

export const getCandidate = async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDB();
    const results = await db
      .select()
      .from(candidateProfiles)
      .leftJoin(users, eq(candidateProfiles.userId, users.id))
      .where(eq(candidateProfiles.userId, id));
    
    if (!results || results.length === 0) return res.status(404).json({ message: 'Not found' });
    
    const row = results[0];
    const profile = {
      id: row.candidate_profiles.id,
      userId: row.candidate_profiles.userId || row.candidate_profiles.user_id,
      user_id: row.candidate_profiles.userId || row.candidate_profiles.user_id,
      personal_info: row.candidate_profiles.personalInfo || row.candidate_profiles.personal_info,
      education: row.candidate_profiles.education,
      experience: row.candidate_profiles.experience,
      avatarUrl: row.candidate_profiles.avatarUrl || row.candidate_profiles.avatar_url,
      user: {
        id: row.users.id,
        firstName: row.users.firstName || row.users.first_name,
        lastName: row.users.lastName || row.users.last_name,
        email: row.users.email
      }
    };
    
    return res.json({ candidate: profile });
  } catch (e) {
    console.error('Get candidate error:', e);
    return res.status(500).json({ message: 'Failed to get candidate' });
  }
};
