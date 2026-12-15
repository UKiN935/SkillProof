import { getSeedData } from './seedData.js';
import {
  usersStore,
  sessionsStore,
  projectsStore,
  reviewsStore,
  assessmentsStore,
  reportsStore,
  notificationsStore,
  auditLogsStore
} from '../services/jsonStore.js';
import { logger } from '../utils/logger.js';

export async function runSeed() {
  logger.info('Initializing SkillProof JSON persistence database with seed records...');
  const seed = getSeedData();

  await usersStore.writeAll(seed.users);
  await sessionsStore.writeAll(seed.sessions);
  await projectsStore.writeAll(seed.projects);
  await reviewsStore.writeAll(seed.reviews);
  await assessmentsStore.writeAll(seed.assessments);
  await reportsStore.writeAll(seed.reports);
  await notificationsStore.writeAll(seed.notifications);
  await auditLogsStore.writeAll(seed.auditLogs);

  logger.info(`Seeding complete:
  - Users: ${seed.users.length}
  - Projects: ${seed.projects.length}
  - Reviews: ${seed.reviews.length}
  - Assessments: ${seed.assessments.length}
  - Reports: ${seed.reports.length}
  - Notifications: ${seed.notifications.length}
  - Audit Logs: ${seed.auditLogs.length}
  - Demo Sessions: ${seed.sessions.length}`);
}

// Allow standalone execution: `node backend/seeds/seed.js`
if (process.argv[1].endsWith('seed.js')) {
  runSeed()
    .then(() => {
      console.log('Database seeded successfully.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seeding failed:', err);
      process.exit(1);
    });
}
