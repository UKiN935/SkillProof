import fs from 'node:fs';
import fsPromises from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config/env.js';
import { logger } from '../utils/logger.js';

const writeLocks = new Map();

export class JsonStore {
  constructor(collectionName) {
    this.collectionName = collectionName;
    this.filePath = path.join(config.dataDir, `${collectionName}.json`);
    this.ensureInitialized();
  }

  ensureInitialized() {
    try {
      if (!fs.existsSync(config.dataDir)) {
        fs.mkdirSync(config.dataDir, { recursive: true });
      }
      if (!fs.existsSync(this.filePath)) {
        fs.writeFileSync(this.filePath, JSON.stringify([], null, 2), 'utf8');
      }
    } catch (err) {
      logger.error(`Failed to initialize data store for ${this.collectionName}`, err.message);
    }
  }

  async readAll() {
    try {
      if (!fs.existsSync(this.filePath)) {
        await this.writeAll([]);
        return [];
      }
      const raw = await fsPromises.readFile(this.filePath, 'utf8');
      if (!raw || !raw.trim()) {
        return [];
      }
      return JSON.parse(raw);
    } catch (err) {
      logger.error(`Error reading ${this.collectionName}.json: ${err.message}. Returning empty array.`);
      return [];
    }
  }

  async findById(id) {
    const items = await this.readAll();
    return items.find(item => item.id === id) || null;
  }

  async find(predicate) {
    const items = await this.readAll();
    return items.filter(predicate);
  }

  async findOne(predicate) {
    const items = await this.readAll();
    return items.find(predicate) || null;
  }

  async writeAll(items) {
    // Acquire serialize lock for this collection
    const previousLock = writeLocks.get(this.collectionName) || Promise.resolve();

    const writeOperation = async () => {
      try {
        if (!fs.existsSync(config.dataDir)) {
          await fsPromises.mkdir(config.dataDir, { recursive: true });
        }
        // Atomic write: write to temp file then rename atomically
        const tempPath = `${this.filePath}.${Date.now()}.${Math.random().toString(36).substring(2, 7)}.tmp`;
        const serialized = JSON.stringify(items, null, 2);
        await fsPromises.writeFile(tempPath, serialized, 'utf8');
        await fsPromises.rename(tempPath, this.filePath);
      } catch (err) {
        logger.error(`Atomic write failed for ${this.collectionName}: ${err.message}`);
        throw err;
      }
    };

    const newLock = previousLock.then(writeOperation, writeOperation);
    writeLocks.set(this.collectionName, newLock);
    return newLock;
  }

  async create(item) {
    const items = await this.readAll();
    items.unshift(item);
    await this.writeAll(items);
    return item;
  }

  async update(id, updates) {
    const items = await this.readAll();
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return null;

    const updated = {
      ...items[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    items[index] = updated;
    await this.writeAll(items);
    return updated;
  }

  async delete(id) {
    const items = await this.readAll();
    const filtered = items.filter(item => item.id !== id);
    if (filtered.length === items.length) return false;
    await this.writeAll(filtered);
    return true;
  }
}

// Stores singleton factory
export const usersStore = new JsonStore('users');
export const sessionsStore = new JsonStore('sessions');
export const projectsStore = new JsonStore('projects');
export const reviewsStore = new JsonStore('reviews');
export const assessmentsStore = new JsonStore('assessments');
export const reportsStore = new JsonStore('reports');
export const notificationsStore = new JsonStore('notifications');
export const auditLogsStore = new JsonStore('audit_logs');
