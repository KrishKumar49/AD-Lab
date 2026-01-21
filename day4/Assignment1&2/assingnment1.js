dob = new Date(prompt("Enter your date of birth (YYYY-MM-DD): "));
today = new Date();
ageYears = today.getFullYear() - dob.getFullYear();
ageMonths = today.getMonth() - dob.getMonth();
ageDays = today.getDate() - dob.getDate();

if (ageDays < 0) {
    ageMonths--;
    ageDays += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
}

if (ageMonths < 0) {
    ageYears--;
    ageMonths += 12;
}

console.log(`You are ${ageYears} years, ${ageMonths} months, and ${ageDays} days old.`);