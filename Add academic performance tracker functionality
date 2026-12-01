
// STUDENT UTILITY HUB
// GPA CALCULATOR VERSION 2

const courseList = document.getElementById("course-list");
const addCourseButton = document.getElementById("add-course");
const calculateButton = document.getElementById("calculate-gpa");
const gpaResult = document.getElementById("gpa-result");
const gpaSummary = document.getElementById("gpa-summary");

// Five-point grading scale
const gradePoints = {
  A: 5,
  B: 4,
  C: 3,
  D: 2,
  E: 1,
  F: 0
};

// Create a new course row
function addCourse() {
  const row = document.createElement("div");
  row.className = "course-row";

  const name = document.createElement("input");
  name.type = "text";
  name.placeholder = "Course name (e.g. ENG 301)";
  name.className = "course-name";
  name.setAttribute("aria-label", "Course name");

  const units = document.createElement("input");
  units.type = "number";
  units.placeholder = "Credit units";
  units.min = "1";
  units.step = "1";
  units.className = "course-units";
  units.setAttribute("aria-label", "Credit units");

  const grade = document.createElement("select");
  grade.className = "course-grade";
  grade.setAttribute("aria-label", "Course grade");

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select grade";
  grade.appendChild(placeholder);

  Object.keys(gradePoints).forEach(letter => {
    const option = document.createElement("option");
    option.value = letter;
    option.textContent = letter;
    grade.appendChild(option);
  });

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Remove";
  removeButton.className = "remove-course";

  removeButton.addEventListener("click", function() {
    row.remove();
    gpaResult.textContent = "Course removed. Calculate again.";
    gpaSummary.textContent = "";
  });

  row.appendChild(name);
  row.appendChild(units);
  row.appendChild(grade);
  row.appendChild(removeButton);

  courseList.appendChild(row);
}

// Add course button
addCourseButton.addEventListener("click", addCourse);

// Calculate GPA
calculateButton.addEventListener("click", function() {

  const rows = document.querySelectorAll(".course-row");

  if (rows.length === 0) {
    gpaResult.textContent = "Please add at least one course.";
    gpaSummary.textContent = "";
    return;
  }

  let totalUnits = 0;
  let totalPoints = 0;
  let validCourses = 0;

  for (const row of rows) {

    const name = row.querySelector(".course-name").value.trim();
    const units = Number(row.querySelector(".course-units").value);
    const grade = row.querySelector(".course-grade").value;

    if (!name || !Number.isInteger(units) || units <= 0 || !grade) {
      gpaResult.textContent =
        "Please complete every course name, credit unit and grade correctly.";
      gpaSummary.textContent = "";
      return;
    }

    const points = gradePoints[grade];

    totalUnits += units;
    totalPoints += units * points;
    validCourses++;
  }

  const gpa = totalPoints / totalUnits;

  gpaResult.textContent =
    "Your GPA is " + gpa.toFixed(2) + " / 5.00";

  gpaSummary.textContent =
    "Courses: " + validCourses +
    " | Total credit units: " + totalUnits +
    " | Total weighted points: " + totalPoints;
});

// Start with one empty course
addCourse();

// CGPA Calculator
const calculateCGPAButton = document.getElementById("calculate-cgpa");
const cgpaResult = document.getElementById("cgpa-result");

calculateCGPAButton.addEventListener("click", function () {
    const previousCGPA = document.getElementById("previous-cgpa").value.trim();
    const previousUnits = document.getElementById("previous-units").value.trim();
    const currentGPA = document.getElementById("current-gpa").value.trim();
    const currentUnits = document.getElementById("current-units").value.trim();

    if (
        previousCGPA === "" ||
        previousUnits === "" ||
        currentGPA === "" ||
        currentUnits === ""
    ) {
        cgpaResult.textContent = "Please complete all fields.";
        return;
    }

    const prevCGPA = Number(previousCGPA);
    const prevUnits = Number(previousUnits);
    const currGPA = Number(currentGPA);
    const currUnits = Number(currentUnits);

    if (
        !Number.isFinite(prevCGPA) ||
        !Number.isInteger(prevUnits) ||
        !Number.isFinite(currGPA) ||
        !Number.isInteger(currUnits) ||
        prevCGPA < 0 || prevCGPA > 5 ||
        prevUnits < 0 ||
        currGPA < 0 || currGPA > 5 ||
        currUnits < 1
    ) {
        cgpaResult.textContent = "Please enter valid values.";
        return;
    }

    const totalUnits = prevUnits + currUnits;

    const totalPoints =
        (prevCGPA * prevUnits) +
        (currGPA * currUnits);

    const cgpa = totalPoints / totalUnits;

    cgpaResult.textContent =
        "Your CGPA is " + cgpa.toFixed(2) + " / 5.00";
});

// ACADEMIC PERFORMANCE TRACKER

const semesterName = document.getElementById("semester-name");
const semesterGPA = document.getElementById("semester-gpa");
const semesterUnits = document.getElementById("semester-units");
const addSemesterButton = document.getElementById("add-semester");
const semesterHistory = document.getElementById("semester-history");
const performanceSummary = document.getElementById("performance-summary");

// Load saved semester records
let semesters = [];

try {
    semesters = JSON.parse(
        localStorage.getItem("academicSemesters")
    ) || [];
} catch (error) {
    semesters = [];
}

// Display semester records
function displaySemesters() {
    semesterHistory.innerHTML = "";

    let totalUnits = 0;
    let totalPoints = 0;

    semesters.forEach((semester, index) => {
        totalUnits += semester.units;
        totalPoints += semester.gpa * semester.units;

        const record = document.createElement("div");
        record.className = "semester-record";

        const heading = document.createElement("h4");
        heading.textContent = semester.name;

        const details = document.createElement("p");
        details.textContent =
            "GPA: " + semester.gpa.toFixed(2) +
            " | Credit Units: " + semester.units;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.type = "button";

        removeButton.addEventListener("click", function() {
            semesters.splice(index, 1);
            saveSemesters();
            displaySemesters();
        });

        record.appendChild(heading);
        record.appendChild(details);
        record.appendChild(removeButton);

        semesterHistory.appendChild(record);
    });

    if (totalUnits > 0) {
        const cumulativeGPA = totalPoints / totalUnits;

        performanceSummary.textContent =
            "Overall CGPA: " + cumulativeGPA.toFixed(2) +
            " / 5.00 | Total Credit Units: " + totalUnits;
    } else {
        performanceSummary.textContent =
            "No semester records yet.";
    }
}

// Save records to browser storage
function saveSemesters() {
    localStorage.setItem(
        "academicSemesters",
        JSON.stringify(semesters)
    );
}

// Add a new semester
addSemesterButton.addEventListener("click", function() {
    const name = semesterName.value.trim();
    const gpa = Number(semesterGPA.value);
    const units = Number(semesterUnits.value);

    if (
        !name ||
        semesterGPA.value === "" ||
        semesterUnits.value === "" ||
        !Number.isFinite(gpa) ||
        !Number.isInteger(units) ||
        gpa < 0 ||
        gpa > 5 ||
        units < 1
    ) {
        performanceSummary.textContent =
            "Please enter a valid semester, GPA and credit units.";
        return;
    }

    semesters.push({
        name: name,
        gpa: gpa,
        units: units
    });

    saveSemesters();
    displaySemesters();

    semesterName.value = "";
    semesterGPA.value = "";
    semesterUnits.value = "";
});

// Display previously saved records
displaySemesters();


