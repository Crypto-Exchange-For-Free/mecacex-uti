export function keyBy<T extends Record<string, any>, K extends keyof T>(collection: T[], keyProperty: K): Record<T[K], T> {
	return collection.reduce((result, item) => {
		const key = item[keyProperty];
		result[key] = item;
		return result;
	}, {} as Record<T[K], T>);
}
