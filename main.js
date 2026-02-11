const students = [
  { name: "Andi", score: 85 },
  { name: "Budi", score: 72 },
  { name: "Cici", score: 90 },
  { name: "Doni", score: 60 },
  { name: "Eka", score: 75 },
];

students.sort((a, b) => b.score - a.score);

console.log("Dumbways Leaderboard");

for (let s of students) {
  let huruf = "D";
  if (s.score >= 85) huruf = "A"; 
  else if (s.score >= 70) huruf = "B"; 
  else if (s.score >= 60) huruf = "C"; 

  console.log(s.name + " - " + s.score + " (" + huruf + ")");
}