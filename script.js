
const gradePoints = {
  A: 5,
  B: 4,
  C: 3,
  D: 2,
  E: 1,
  F: 0
};

const courseList = document.getElementById("course-list");
const addButton = document.getElementById("add-course");
const calculateButton = document.getElementById("calculate-gpa");
const result = document.getElementById("gpa-result");

function addCourse() {
  const course = document.createElement("div");
  course.className = "course-row";

  course.innerHTML = `
    <input
      type="number"
      class="course-units"
      placeholder="Units"
      min="1"
      max="30"
      step="1"
    >

    <select class="course-grade">
      <option value="">Select grade</option>
      <option value="A">A</option>
      <option value="B">B</option>
      <option value="C">C</option>
      <option value="D">D</option>
      <option value="E">E</option>
      <option value="F">F</option>
    </select>

    <button type="button" class="remove-course">
      Remove
    </button>
  `;

  courseList.appendChild(course);
}

addButton.addEventListener("click", addCourse);

courseList.addEventListener("click", function(event) {
  if (event.target.classList.contains("remove-course")) {
    event.target.parentElement.remove();
  }
});

calculateButton.addEventListener("click", function() {
  const courses = document.querySelectorAll(".course-row");

  let totalPoints = 0;
  let totalUnits = 0;

  if (courses.length === 0) {
    result.textContent = "Add at least one course.";
    return;
  }

  for (const course of courses) {
    const units = Number(
      course.querySelector(".course-units").value
    );

    const grade = course.querySelector(".course-grade").value;

    if (
      !Number.isInteger(units) ||
      units < 1 ||
      units > 30 ||
      grade === ""
    ) {
      result.textContent =
        "Please enter valid units and select every grade.";
      return;
    }

    totalPoints += units * gradePoints[grade];
    totalUnits += units;
  }

  const gpa = totalPoints / totalUnits;

  result.textContent =
    "Your GPA is " + gpa.toFixed(2) +
    " / 5.00";
});

// Start with one course row.
addCourse();
