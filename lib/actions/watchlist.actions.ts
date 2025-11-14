'use server';

import { connectToDatabase } from '@/database/mongoose';
import { Watchlist } from '@/database/models/watchlist.model';

export async function getWatchlistSymbolsByEmail(email: string): Promise<string[]> {
  if (!email) return [];

  try {
    const mongoose = await connectToDatabase();
    const db = mongoose.connection.db;
    if (!db) throw new Error('MongoDB connection not found');

    // Better Auth stores users in the "user" collection
    const user = await db.collection('user').findOne<{ _id?: unknown; id?: string; email?: string }>({ email });

    if (!user) return [];

    const userId = (user.id as string) || String(user._id || '');
    if (!userId) return [];

    const items = await Watchlist.find({ userId }, { symbol: 1 }).lean();
    return items.map((i) => String(i.symbol));
  } catch (err) {
    console.error('getWatchlistSymbolsByEmail error:', err);
    return [];
  }
}




// 'use server';

// import { connectToDatabase } from '@/database/mongoose';
// import { Watchlist } from '@/database/models/watchlist.model';

// /**
//  * Get watchlist symbols for a user identified by email.
//  */
// export async function getWatchlistSymbolsByEmail(email: string): Promise<string[]> {
//   if (!email) return [];

//   try {
//     const mongoose = await connectToDatabase();
//     const db = mongoose.connection.db;
//     if (!db) throw new Error('MongoDB connection not found');

//     // Better Auth stores users in the "user" collection
//     const user = await db.collection('user').findOne<{ _id?: unknown; id?: string; email?: string }>({ email });

//     if (!user) return [];

//     const userId = (user.id as string) || String(user._id || '');
//     if (!userId) return [];

//     const items = await Watchlist.find({ userId }, { symbol: 1 }).lean();
//     return items.map((i) => String(i.symbol));
//   } catch (err) {
//     console.error('getWatchlistSymbolsByEmail error:', err);
//     return [];
//   }
// }

// /**
//  * Add a symbol to the user's watchlist (idempotent).
//  * Returns the created document or null if it already existed.
//  */
// export async function addWatchlistItemByEmail(email: string, symbol: string, company = '') {
//   if (!email || !symbol) throw new Error('email and symbol required');

//   symbol = String(symbol).toUpperCase().trim();
//   company = String(company || '').trim();

//   try {
//     const mongoose = await connectToDatabase();
//     const db = mongoose.connection.db;
//     if (!db) throw new Error('MongoDB connection not found');

//     const user = await db.collection('user').findOne<{ _id?: unknown; id?: string; email?: string }>({ email });
//     if (!user) throw new Error('user not found');

//     const userId = (user.id as string) || String(user._id || '');
//     if (!userId) throw new Error('user id not found');

//     // Upsert style: create if not exists
//     const item = await Watchlist.findOneAndUpdate(
//       { userId, symbol },
//       { $setOnInsert: { userId, symbol, company: company || symbol, addedAt: new Date() } },
//       { upsert: true, new: true, setDefaultsOnInsert: true }
//     ).lean();

//     return item;
//   } catch (err) {
//     // If duplicate key error occurs due to race, treat as already present
//     console.error('addWatchlistItemByEmail error:', err);
//     throw err;
//   }
// }

// /**
//  * Remove a symbol from the user's watchlist.
//  * Returns { deletedCount: number } style or throws on error.
//  */
// export async function removeWatchlistItemByEmail(email: string, symbol: string) {
//   if (!email || !symbol) throw new Error('email and symbol required');

//   symbol = String(symbol).toUpperCase().trim();

//   try {
//     const mongoose = await connectToDatabase();
//     const db = mongoose.connection.db;
//     if (!db) throw new Error('MongoDB connection not found');

//     const user = await db.collection('user').findOne<{ _id?: unknown; id?: string; email?: string }>({ email });
//     if (!user) throw new Error('user not found');

//     const userId = (user.id as string) || String(user._id || '');
//     if (!userId) throw new Error('user id not found');

//     const res = await Watchlist.deleteOne({ userId, symbol });
//     return { deletedCount: res.deletedCount ?? 0 };
//   } catch (err) {
//     console.error('removeWatchlistItemByEmail error:', err);
//     throw err;
//   }
// }
