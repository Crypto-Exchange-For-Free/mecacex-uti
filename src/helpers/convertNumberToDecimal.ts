const convertNumberToDecimal = (number: number) => {
    // Check if the number is in scientific notation
    if (number.toString().includes('e')) {
        // Convert scientific notation to full decimal string
        const [base, exponent] = number.toString().split('e');
        const decimalPlaces = Math.abs(Number(exponent));
        // Convert the base to the correct decimal precision
        const numberAfterZero = base.replace('.', ''); // 0.00000123 => 123
        const fullNumber = `0.${'0'.repeat(decimalPlaces - 1)}${numberAfterZero}`;
        return fullNumber;
    }
    // If the number is not in scientific notation, just return as string
    return number.toString();
};

export default convertNumberToDecimal;
