import { eq } from 'drizzle-orm';
import { getDB } from '../config/db.js';
import { candidateProfiles } from '../models/schema.js';

export const getMyProfile = async (req, res) => {
  try {
    const db = getDB();
    const [profile] = await db.select().from(candidateProfiles).where(eq(candidateProfiles.userId, req.user.id));
    return res.json({ profile: profile || null });
  } catch (e) {
    console.error('Get profile error:', e);
    return res.status(500).json({ message: 'Failed to get profile' });
  }
};

export const upsertMyProfile = async (req, res) => {
  try {
    const data = req.body;
    if (data.personal_info?.aadhaar_16_digit && String(data.personal_info.aadhaar_16_digit).length !== 16) {
      return res.status(400).json({ message: 'Aadhaar must be 16 digits' });
    }
    
    const db = getDB();
    const [existing] = await db.select().from(candidateProfiles).where(eq(candidateProfiles.userId, req.user.id));
    
    let profile;
    if (existing) {
      [profile] = await db.update(candidateProfiles)
        .set({
          personalInfo: data.personal_info,
          education: data.education,
          experience: data.experience,
          avatarUrl: data.avatarUrl,
          updatedAt: new Date()
        })
        .where(eq(candidateProfiles.userId, req.user.id))
        .returning();
    } else {
      [profile] = await db.insert(candidateProfiles)
        .values({
          userId: req.user.id,
          personalInfo: data.personal_info,
          education: data.education,
          experience: data.experience,
          avatarUrl: data.avatarUrl
        })
        .returning();
    }
    
    return res.json({ profile });
  } catch (e) {
    console.error('Upsert profile error:', e);
    return res.status(500).json({ message: 'Failed to save profile' });
  }
};
