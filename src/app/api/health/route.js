import mongoose from 'mongoose';
import connectDB from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

// Lightweight uptime check. Point Vercel Cron or an external monitor at it so
// the deployment and the Atlas cluster both see regular traffic.
export async function GET() {
  const started = Date.now();
  try {
    await connectDB();
    await mongoose.connection.db.admin().ping();
    return Response.json({ status: 'ok', database: 'up', latencyMs: Date.now() - started });
  } catch (err) {
    return Response.json(
      { status: 'degraded', database: 'down', error: err.message },
      { status: 503 }
    );
  }
}
