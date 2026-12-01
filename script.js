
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

