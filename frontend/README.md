<!--

Project Title: Online Examination Portal
1. Project Overview
The main objective of this project is to develop a secure Online Examination Portal where students can register, log in, complete identity verification, and attend examinations through individually generated examination links.
The system consists of two main modules:
1. Student Dashboard (User Module)
2. Admin Dashboard (Admin Module)
The portal ensures that only registered and verified students can access the examination. Each student receives a unique examination link that can be opened a maximum of two times. From the third attempt onwards, the link will be blocked.
2. Project Workflow
Student Examination Workflow
1. Student Registration
   First-time students must register by providing their details, such as name, email, password, and student ID.
2. Student Login
   Registered students must log in using their email and password.
3. Camera and ID Card Verification
   After login, the student must complete the following verification steps:
   - Camera access and camera functionality check.
   - Student ID card photo upload.
   The student cannot proceed without completing verification.
4. Unique Examination Link Generation
   After successful verification, the system generates a unique examination link for each student.
   - Each student receives an individual link.
   - The link is valid for a maximum of two openings.
   - The third opening attempt must be blocked.
5. Examination Access
   The student clicks the generated link and enters the examination portal.
6. Three Examination Sections
   The examination contains three sections:
   - Section A – Aptitude
   - Section B – Reasoning
   - Section C – Logical Thinking
7. Examination Submission
   After completing all three sections, the student clicks the Submit button.
8. Final Step
   Successful Submission Message
   Display the message:
   "Your examination has been submitted successfully!"
   This confirmation should be visible only to the student who submitted the examination.
3. Admin Dashboard Module
The admin dashboard allows the administrator to manage and monitor the entire examination process.

Admin Dashboard Features:
1. Admin Login with authentication.
2. View all registered students.
3. View student registration details.
4. View uploaded student ID card photos.
5. Check student camera verification status.
6. Generate individual examination links for verified students.
7. View generated links and their status.
8. Monitor how many times each examination link has been opened.
9. Identify links that have reached the maximum opening limit.
10. View examination completion status.
11. View submitted examination details and student scores.
12. View the list of students who have completed or not completed the examination.
. Student Dashboard Module
After successful login, students should be able to access their individual dashboard.

Student Dashboard Features:
1. View personal profile details.
2. Complete camera verification.
3. Upload student ID card photo.
4. View verification status.
5. Access their individually generated examination link.
6. View examination instructions.
7. Attend Aptitude, Reasoning, and Logical Thinking sections.
8. Submit the examination.
9. View the successful submission confirmation.
Important: Students must not be able to access the admin dashboard or other students' information
5. Examination Link Security
This is one of the most important features of the project.
Link opening attempt	System response
First time	Allow access
Second time	Allow access
Third time	Block access
Further attempts	Display link expired message

Additional security requirements:
- Every student must have a unique link.
- One student's link must not work for another student.
- Link opening count must be maintained in the database.
- Link access must be validated by the backend, not just the frontend.
- Students must not be able to modify their link opening count.

 -->
