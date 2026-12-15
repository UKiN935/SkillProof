import { usersStore, sessionsStore } from './jsonStore.js';
import { hashPassword, verifyPassword, generateToken, generateUUID } from '../utils/cryptoUtil.js';
import { eventBus, EVENTS } from '../events/appEvents.js';
import { config } from '../config/env.js';

export const authService = {
  async register({ name, email, password, role = 'Candidate', headline = '', bio = '', skills = [] }) {
    const existing = await usersStore.findOne(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      const error = new Error('An account with this email address already exists.');
      error.statusCode = 409;
      throw error;
    }

    const userId = `user-${Date.now()}-${generateUUID().slice(0, 4)}`;
    const passwordHash = hashPassword(password);

    const newUser = {
      id: userId,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      passwordHash,
      role: role || 'Candidate',
      headline: headline || `${role} on SkillProof`,
      bio: bio || 'Evidence-focused software engineer.',
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250`,
      skills: Array.isArray(skills) ? skills : [],
      projectCount: 0,
      publishedReportsCount: 0,
      topScore: 0,
      topScorePercentage: 0,
      status: 'Active',
      createdAt: new Date().toISOString()
    };

    await usersStore.create(newUser);

    // Create session
    const token = generateToken();
    const expiresAt = new Date(Date.now() + config.sessionTtlHours * 3600 * 1000).toISOString();
    await sessionsStore.create({
      id: `sess-${Date.now()}`,
      token,
      userId: newUser.id,
      createdAt: new Date().toISOString(),
      expiresAt
    });

    eventBus.emit(EVENTS.USER_REGISTERED, { user: newUser });

    const { passwordHash: _, ...sanitized } = newUser;
    return { user: sanitized, token };
  },

  async login({ email, password }) {
    const user = await usersStore.findOne(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      const error = new Error('Invalid email or password.');
      error.statusCode = 401;
      throw error;
    }

    const isValid = verifyPassword(password, user.passwordHash);
    if (!isValid) {
      const error = new Error('Invalid email or password.');
      error.statusCode = 401;
      throw error;
    }

    const token = generateToken();
    const expiresAt = new Date(Date.now() + config.sessionTtlHours * 3600 * 1000).toISOString();
    await sessionsStore.create({
      id: `sess-${Date.now()}`,
      token,
      userId: user.id,
      createdAt: new Date().toISOString(),
      expiresAt
    });

    const { passwordHash: _, ...sanitized } = user;
    return { user: sanitized, token };
  },

  async logout(token) {
    if (!token) return false;
    const session = await sessionsStore.findOne(s => s.token === token);
    if (session) {
      await sessionsStore.delete(session.id);
      return true;
    }
    return false;
  },

  async updateProfile(userId, updates) {
    const allowedFields = ['name', 'headline', 'bio', 'location', 'education', 'githubUrl', 'portfolioUrl', 'skills', 'avatar'];
    const filtered = {};
    for (const key of allowedFields) {
      if (updates[key] !== undefined) filtered[key] = updates[key];
    }

    const updated = await usersStore.update(userId, filtered);
    if (!updated) {
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }
    const { passwordHash: _, ...sanitized } = updated;
    return sanitized;
  }
};
