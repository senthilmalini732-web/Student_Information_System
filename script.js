// Student Information System
// Frontend demo - No Database

let students = [];
let academics = [];
let attendance = [];
let fees = [];
let documents = [];

// Generate student ID
function generateStudentId() {
  return "STU" + String(students.length + 1).padStart(3, "0");
}

// Find student
function findStudent(id) {
  return students.find(student =>
    student.id.toLowerCase() === id.trim().toLowerCase()
  );
}

// Safe display text
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// Student registration
document.getElementById("studentForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const student = {
    id: generateStudentId(),
    name: document.getElementById("studentName").value.trim(),
    dob: document.getElementById("dob").value,
    gender: document.getElementById("gender").value,
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim(),
    department: document.getElementById("department").value,
    year: document.getElementById("year").value,
    cgpa: document.getElementById("cgpa").value,
    address: document.getElementById("address").value.trim()
  };

  if (students.some(s => s.email.toLowerCase() === student.email.toLowerCase())) {
    document.getElementById("registrationMessage").textContent =
      "This email is already registered.";
    return;
  }

  students.push(student);

  document.getElementById("registrationMessage").textContent =
    "Student registered successfully! Student ID: " + student.id;

  this.reset();
  displayStudents();
  updateDashboard();
});

// Student listing
function displayStudents() {
  const table = document.getElementById("studentTable");
  const search = document.getElementById("searchStudent").value.toLowerCase();
  const department = document.getElementById("filterDepartment").value;

  const filtered = students.filter(student => {
    const matchesSearch =
      student.name.toLowerCase().includes(search) ||
      student.id.toLowerCase().includes(search);

    const matchesDepartment =
      department === "" || student.department === department;

    return matchesSearch && matchesDepartment;
  });

  if (filtered.length === 0) {
    table.innerHTML = '<tr><td colspan="6">No matching students found.</td></tr>';
    return;
  }

  table.innerHTML = filtered.map(student => `
    <tr>
      <td>${escapeHTML(student.id)}</td>
      <td>${escapeHTML(student.name)}</td>
      <td>${escapeHTML(student.department)}</td>
      <td>${escapeHTML(student.year)}</td>
      <td>${escapeHTML(student.phone)}</td>
      <td>
        <button class="danger" onclick="deleteStudent('${escapeHTML(student.id)}')">
          Delete
        </button>
      </td>
    </tr>
  `).join("");
}

document.getElementById("searchStudent").addEventListener("input", displayStudents);
document.getElementById("filterDepartment").addEventListener("change", displayStudents);

// Delete student
function deleteStudent(id) {
  if (!confirm("Do you want to delete this student?")) return;

  students = students.filter(student => student.id !== id);
  academics = academics.filter(record => record.studentId !== id);
  attendance = attendance.filter(record => record.studentId !== id);
  fees = fees.filter(record => record.studentId !== id);
  documents = documents.filter(record => record.studentId !== id);

  displayStudents();
  displayAcademics();
  displayAttendance();
  displayFees();
  displayDocuments();
  updateDashboard();
}

// Student profile
function viewProfile() {
  const id = document.getElementById("profileId").value.trim();
  const student = findStudent(id);
  const result = document.getElementById("profileResult");

  if (!student) {
    result.textContent = "Student not found. Please check the Student ID.";
    return;
  }

  result.innerHTML = `
    <h3>Student Profile</h3>
    <p><b>Student ID:</b> ${escapeHTML(student.id)}</p>
    <p><b>Name:</b> ${escapeHTML(student.name)}</p>
    <p><b>Date of Birth:</b> ${escapeHTML(student.dob)}</p>
    <p><b>Gender:</b> ${escapeHTML(student.gender)}</p>
    <p><b>Contact:</b> ${escapeHTML(student.phone)}</p>
    <p><b>Email:</b> ${escapeHTML(student.email)}</p>
    <p><b>Department:</b> ${escapeHTML(student.department)}</p>
    <p><b>Year:</b> ${escapeHTML(student.year)}</p>
    <p><b>CGPA:</b> ${escapeHTML(student.cgpa || "Not provided")}</p>
    <p><b>Address:</b> ${escapeHTML(student.address)}</p>
  `;
}

// Academic records
document.getElementById("academicForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const id = document.getElementById("academicStudentId").value.trim();
  const student = findStudent(id);

  if (!student) {
    alert("Please register the student first.");
    return;
  }

  const marks = Number(document.getElementById("marks").value);

  let grade;
  if (marks >= 90) grade = "A+";
  else if (marks >= 80) grade = "A";
  else if (marks >= 70) grade = "B";
  else if (marks >= 60) grade = "C";
  else if (marks >= 50) grade = "D";
  else grade = "F";

  academics.push({
    studentId: student.id,
    subject: document.getElementById("subject").value.trim(),
    marks,
    grade
  });

  this.reset();
  displayAcademics();
  updateDashboard();
});

function displayAcademics() {
  const table = document.getElementById("academicTable");

  table.innerHTML = academics.length
    ? academics.map(record => `
      <tr>
        <td>${escapeHTML(record.studentId)}</td>
        <td>${escapeHTML(record.subject)}</td>
        <td>${record.marks}</td>
        <td>${record.grade}</td>
      </tr>
    `).join("")
    : '<tr><td colspan="4">No academic records available.</td></tr>';
}

// Attendance records
document.getElementById("attendanceForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const id = document.getElementById("attendanceStudentId").value.trim();

  if (!findStudent(id)) {
    alert("Student ID not found. Register the student first.");
    return;
  }

  attendance.push({
    studentId: id,
    date: document.getElementById("attendanceDate").value,
    status: document.getElementById("attendanceStatus").value
  });

  this.reset();
  displayAttendance();
  updateDashboard();
});

function displayAttendance() {
  const table = document.getElementById("attendanceTable");

  table.innerHTML = attendance.length
    ? attendance.map(record => `
      <tr>
        <td>${escapeHTML(record.studentId)}</td>
        <td>${escapeHTML(record.date)}</td>
        <td>${escapeHTML(record.status)}</td>
      </tr>
    `).join("")
    : '<tr><td colspan="3">No attendance records available.</td></tr>';
}

// Fee management
document.getElementById("feeForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const id = document.getElementById("feeStudentId").value.trim();

  if (!findStudent(id)) {
    alert("Student ID not found. Register the student first.");
    return;
  }

  fees.push({
    studentId: id,
    amount: Number(document.getElementById("feeAmount").value),
    status: document.getElementById("feeStatus").value
  });

  this.reset();
  displayFees();
  updateDashboard();
});

function displayFees() {
  const table = document.getElementById("feeTable");

  table.innerHTML = fees.length
    ? fees.map(record => `
      <tr>
        <td>${escapeHTML(record.studentId)}</td>
        <td>₹${record.amount.toLocaleString("en-IN")}</td>
        <td>${escapeHTML(record.status)}</td>
      </tr>
    `).join("")
    : '<tr><td colspan="3">No fee records available.</td></tr>';
}

// Student document records
document.getElementById("documentForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const id = document.getElementById("documentStudentId").value.trim();
  const file = document.getElementById("documentFile").files[0];

  if (!findStudent(id)) {
    alert("Student ID not found. Register the student first.");
    return;
  }

  if (!file) {
    alert("Please select a document.");
    return;
  }

  documents.push({
    studentId: id,
    type: document.getElementById("documentType").value,
    fileName: file.name
  });

  this.reset();
  displayDocuments();
  updateDashboard();

  document.getElementById("documentMessage").textContent =
    "Document record added successfully.";
});

function displayDocuments() {
  const list = document.getElementById("documentList");

  list.innerHTML = documents.length
    ? documents.map(doc => `
      <div class="panel">
        <b>${escapeHTML(doc.type)}</b>
        <p>Student ID: ${escapeHTML(doc.studentId)}</p>
        <p>File: ${escapeHTML(doc.fileName)}</p>
      </div>
    `).join("")
    : "<p>No document records available.</p>";
}

// Dashboard statistics
function updateDashboard() {
  document.getElementById("totalStudents").textContent = students.length;
  document.getElementById("totalAttendance").textContent = attendance.length;

  const collected = fees
    .filter(fee => fee.status === "Paid")
    .reduce((sum, fee) => sum + fee.amount, 0);

  document.getElementById("totalFees").textContent =
    "₹" + collected.toLocaleString("en-IN");

  document.getElementById("totalDocuments").textContent = documents.length;
}

// Reports
function generateReport() {
  const paid = fees
    .filter(fee => fee.status === "Paid")
    .reduce((sum, fee) => sum + fee.amount, 0);

  const pending = fees
    .filter(fee => fee.status === "Pending")
    .reduce((sum, fee) => sum + fee.amount, 0);

  document.getElementById("reportResult").innerHTML = `
    <h3>Student Report Summary</h3>
    <p>Total Students: ${students.length}</p>
    <p>Academic Records: ${academics.length}</p>
    <p>Attendance Records: ${attendance.length}</p>
    <p>Paid Fees: ₹${paid.toLocaleString("en-IN")}</p>
    <p>Pending Fees: ₹${pending.toLocaleString("en-IN")}</p>
    <p>Document Records: ${documents.length}</p>
  `;
}

// Demo login
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();

  document.getElementById("loginMessage").textContent =
    "Welcome " + username + "! Demo login successful.";

  this.reset();
});

// Initial dashboard
updateDashboard();
displayStudents();
displayAcademics();
displayAttendance();
displayFees();
displayDocuments();