import { saoPauloDay } from './day';

/** The date of the current page render, in São Paulo time. */
export const nowUpdatedAt = (timestamp: number): string => saoPauloDay(new Date(timestamp));
