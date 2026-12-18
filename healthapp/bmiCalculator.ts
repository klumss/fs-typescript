const calculateBmi = (height: number, weight: number) => {
    const meters = (height / 100);
    const metersqrd = meters * meters;
    const bmi = weight / metersqrd;
    if (bmi < 16) {
        let result = "Underweight (Severe thinness)";
        return result;
    } else if (bmi >= 16 && bmi < 17) {
        let result = "Underweight (Moderate thinness)";
        return result;
    } else if (bmi >= 17 && bmi < 18.5) {
        let result = "Underweight (Mild thinness)";
        return result;
    } else if (bmi >= 18.5 && bmi < 25) {
        let result = "Normal range";
        return result;
    } else if (bmi >= 25 && bmi < 30) {
        let result = "Overweight (Pre-obese)";
        return result;
    } else if (bmi >= 30 && bmi < 35) {
        let result = "Obese (Class I)";
        return result;
    } else if (bmi >= 35 && bmi < 40) {
        let result = "Obese (Class II)";
        return result;
    } else if (bmi > 40) {
        let result = "Obese (Class III)";
        return result;
    }
}

console.log(calculateBmi(180, 74))