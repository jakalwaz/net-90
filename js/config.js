// Every tunable number in the game lives here.
export const LAST_DAY = 7;

export const MONEY = Object.freeze({
  start: 250,
  nightlyBills: 50,
  rent: 1100,
  haggleCost: 40, // knocked off the fee for each clean line you flag
  comfortable: 3500, // finishing cash for the good ending
});

export const RENT_DAYS = Object.freeze([3, 5, 7]);

export const TRUST = Object.freeze({ start: 80, max: 100, goodPost: 2 });

// Flag more clean lines than this and the brand walks.
export const MAX_FALSE_FLAGS = 2;

// Rights deals signed before the "your face lives on" ending kicks in.
export const CURSED_DEALS = 2;

export const GRADE = Object.freeze({ right: 'right', partial: 'partial', wrong: 'wrong' });

export const TIMING = Object.freeze({ stampMs: 750, dragThresholdPx: 6 });

export const SAVE_KEY = 'net90-save';
export const SAVE_VERSION = 1;
