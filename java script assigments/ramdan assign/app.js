
let nextRamadan = new Date("feb 17, 2026");

let today = new Date();

let diff = nextRamadan - today;

let days = Math.floor(diff / (1000 * 60 * 60 * 24));

let weeks = Math.floor(days / 7);

let months = Math.floor(days / 30);

console.log("Remaning Month -->" + months)
console.log("Remaning Weeks -->" + weeks)
console.log("Remaning Days -->" + days)

