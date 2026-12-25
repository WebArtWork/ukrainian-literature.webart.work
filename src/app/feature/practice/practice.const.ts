import { Rank } from '@wawjs/edu-practice';

/** A learner starts at 1000; questions are rated 1200, 1500 and 1800 by level. */
export const RANKS: Rank[] = [
	{ name: 'Beginner', nameUa: 'Новачок', from: 0 },
	{ name: 'Reader', nameUa: 'Читач', from: 1100 },
	{ name: 'Bookworm', nameUa: 'Книголюб', from: 1250 },
	{ name: 'Connoisseur', nameUa: 'Знавець', from: 1450 },
	{ name: 'Critic', nameUa: 'Критик', from: 1650 },
	{ name: 'Literary scholar', nameUa: 'Літературознавець', from: 1850 },
];
