export function commasToNumber(string) {
	// Remove any existing non-number characters
	let numberString = String(string).replace(/[^\d.]/g, '');
	// Convert from string to number
	return Number(numberString);
}
