const EventEmitter = require("events");

const examEvents = new EventEmitter();

examEvents.on("studentRegistered", (student) => {
  console.log("New student registered:", student.name, "-", student.studentId);
});

examEvents.on("studentVerified", (id) => {
  console.log("Student identity & camera verified for DB ID:", id);
});

examEvents.on("linkAccessed", ({ studentId, attempt, status }) => {
  console.log(
    `Exam link opened by ${studentId} | Attempt #${attempt} | ${status}`,
  );
});

examEvents.on("examSubmitted", ({ studentId, totalScore }) => {
  console.log(`Exam submitted by ${studentId} | Total Score: ${totalScore}`);
});

module.exports = examEvents;
