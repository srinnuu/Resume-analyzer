import { ensureSchema } from '../db.js';

ensureSchema().then(() => {
  console.log('Database schema ensured.');
  process.exit(0);
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
