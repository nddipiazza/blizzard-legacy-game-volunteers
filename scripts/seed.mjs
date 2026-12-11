// Seed or refresh the database. Safe to re-run: it upserts, never deletes.
//
//   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='...' node --env-file=.env.local scripts/seed.mjs
//
// MONGODB_URI must be set (via --env-file or the shell).
import mongoose from 'mongoose';
import User from '../src/models/User.js';
import Opportunity from '../src/models/Opportunity.js';

const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME = 'FixSC2 Admin' } = process.env;

if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD before running the seed script.');
  process.exit(1);
}

const opportunities = [
  {
    title: 'Prototype a live-match replay lockout',
    description:
      'Reported SC2 exploits force a client from a live ranked match into replay mode. Build the equivalent guard in Starfall Command: the server must reject any transition from live play to replay playback until the result is final.',
    requirements: ['Experience with multiplayer game state machines', 'Comfortable reading networking code'],
    skillsNeeded: ['Networking', 'Game Development', 'Testing'],
    timeCommitment: '10-20 hours',
  },
  {
    title: 'Server-authoritative match results',
    description:
      'Design and prototype result validation that trusts the server simulation, not client reports after a disconnect. Include a review flag for results that conflict with the final game state.',
    requirements: ['Lockstep or server-authoritative networking experience', 'Ability to write a short design doc'],
    skillsNeeded: ['Networking', 'C++', 'Documentation'],
    timeCommitment: '20-40 hours',
  },
  {
    title: 'Disconnect forensics and abuse detection',
    description:
      'Classify the cause of every ranked disconnect and surface opponents with abnormal drop rates. Prototype the logging and a simple detection report.',
    requirements: ['Backend or telemetry experience', 'Basic statistics'],
    skillsNeeded: ['Networking', 'Tools', 'Testing'],
    timeCommitment: '10-20 hours',
  },
  {
    title: 'Co-op commander prototype in Starfall Command',
    description:
      'Pick a concept from the co-op commanders page and build its core mechanic as a playable prototype in Starfall Command.',
    requirements: ['Gameplay programming experience', 'Interest in RTS design'],
    skillsNeeded: ['Game Development', 'AI', 'UI/UX'],
    timeCommitment: '20-40 hours',
  },
];

await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
console.log('Connected to MongoDB');

let admin = await User.findOne({ email: ADMIN_EMAIL });
if (!admin) {
  admin = await User.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: 'admin' });
  console.log(`Created admin ${ADMIN_EMAIL}`);
} else {
  console.log(`Admin ${ADMIN_EMAIL} already exists`);
}

for (const opp of opportunities) {
  await Opportunity.updateOne(
    { title: opp.title },
    { $set: { ...opp, project: 'StarCraft 2', updatedAt: new Date() }, $setOnInsert: { createdBy: admin._id, status: 'open' } },
    { upsert: true }
  );
  console.log(`Upserted: ${opp.title}`);
}

await mongoose.disconnect();
console.log('Done');
