import { formatNumber } from './formatNumber';
import _toString from 'lodash/toString';
import millify from 'millify';
import toNumber from 'lodash/toNumber';

interface formatNumberStandardParams {
	value: any;
	milestone?: number;
	precision?: number;
}

/**
 * It takes a number, a milestone, and a precision, and returns a formatted number with the precision,
 * or a formatted number with the precision and a suffix if the number is greater than the milestone
 * @param {number} value - number - the number to format
 * @param {number} milestone - The number at which the formatting changes.
 * @param {number} precision - number of decimal places to show
 * @returns A function that takes 3 parameters and returns a string.
 */

export const formatNumberByMilestone = (value: number, milestone: number, precision: number = 0) => {
	if (value < milestone) {
		return formatNumber(_toString(value), precision);
	}
	return millify(toNumber(value), {
		precision,
	});
};
export const formatNumberStandard = (params: formatNumberStandardParams | number) => {
	if (typeof params === 'number') {
		return formatNumberByMilestone(params, 11_000, 2);
	}
	const { value, milestone = 1_000, precision = 6 } = params;
	return formatNumberByMilestone(value, milestone, precision);
};
