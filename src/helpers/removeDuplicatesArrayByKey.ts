import _toLower from 'lodash/toLower';
export function removeDuplicatesArrayByKey<T>(array: T[], key: string): T[] {
	const ArrayChecks: any[] = [];
	const newArr: T[] = [];
	for (let i = 0; i < array.length; i++) {
		if (!ArrayChecks.find(item => _toLower(array[i][key]).includes(_toLower(item)))) {
			ArrayChecks.push(_toLower(array[i][key]));
			newArr.push(array[i]);
		}
	}
	return newArr;
}
