
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. GPA CALCULATOR
    // ==========================================

    const courseList = document.getElementById("course-list");
    const addCourseButton = document.getElementById("add-course");
    const calculateGpaButton = document.getElementById("calculate-gpa");
    const gpaResult = document.getElementById("gpa-result");
    const gpaSummary = document.getElementById("gpa-summary");

    const gradePoints = {
        A: 5,
        B: 4,
        C: 3,
        D: 2,
        E: 1,
        F: 0
    };

    function addCourseRow() {
        const row = document.createElement("div");
        row.className = "course-row";

        const courseLabel = document.createElement("label");
        courseLabel.textContent = "Course Code";

        const courseInput = document.createElement("input");
        courseInput.type = "text";
        courseInput.placeholder = "e.g. ENG 301";
        courseInput.className = "course-name";
        courseInput.setAttribute("aria-label", "Course code");

        courseLabel.appendChild(courseInput);

        const unitLabel = document.createElement("label");
        unitLabel.textContent = "Credit Units";

        const unitInput = document.createElement("input");
        unitInput.type = "number";
        unitInput.min = "1";
        unitInput.step = "1";
        unitInput.placeholder = "e.g. 3";
        unitInput.className = "course-units";
        unitInput.setAttribute("aria-label", "Course credit units");

        unitLabel.appendChild(unitInput);

        const gradeLabel = document.createElement("label");
        gradeLabel.textContent = "Grade";

        const gradeSelect = document.createElement("select");
        gradeSelect.className = "course-grade";
        gradeSelect.setAttribute("aria-label", "Course grade");

        const defaultOption = document.createElement("option");
        defaultOption.value = "";
        defaultOption.textContent = "Select grade";
        gradeSelect.appendChild(defaultOption);

        Object.keys(gradePoints).forEach(function (grade) {
            const option = document.createElement("option");
            option.value = grade;
            option.textContent = grade;
            gradeSelect.appendChild(option);
        });

        gradeLabel.appendChild(gradeSelect);

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove Course";
        removeButton.className = "remove-course";

        removeButton.addEventListener("click", function () {
            row.remove();
        });

        row.appendChild(courseLabel);
        row.appendChild(unitLabel);
        row.appendChild(gradeLabel);
        row.appendChild(removeButton);

        courseList.appendChild(row);
    }

    if (addCourseButton && courseList) {
        addCourseButton.addEventListener("click", addCourseRow);

        // Start with one course row.
        addCourseRow();
    }

    if (calculateGpaButton) {
        calculateGpaButton.addEventListener("click", function () {

            const rows = document.querySelectorAll(".course-row");

            let totalPoints = 0;
            let totalUnits = 0;
            let valid = true;

            if (rows.length === 0) {
                gpaResult.textContent = "Please add at least one course.";
                gpaSummary.textContent = "";
                return;
            }

            rows.forEach(function (row) {

                const unitsInput = row.querySelector(".course-units");
                const gradeInput = row.querySelector(".course-grade");

                const units = Number(unitsInput.value);
                const grade = gradeInput.value;

                if (
                    unitsInput.value.trim() === "" ||
                    !Number.isInteger(units) ||
                    units <= 0 ||
                    !Object.prototype.hasOwnProperty.call(gradePoints, grade)
                ) {
                    valid = false;
                    return;
                }

                totalUnits += units;
                totalPoints += units * gradePoints[grade];
            });

            if (!valid || totalUnits === 0) {
                gpaResult.textContent =
                    "Please enter valid credit units and select a grade for every course.";
                gpaSummary.textContent = "";
                return;
            }

            const gpa = totalPoints / totalUnits;

            gpaResult.textContent = "Your GPA is " + gpa.toFixed(2) + " / 5.00";

            gpaSummary.textContent =
                "Total Grade Points: " + totalPoints +
                " | Total Credit Units: " + totalUnits;
        });
    }


    // ==========================================
    // 2. CGPA CALCULATOR
    // ==========================================

    const calculateCgpaButton = document.getElementById("calculate-cgpa");

    if (calculateCgpaButton) {

        calculateCgpaButton.addEventListener("click", function () {

            const previousCgpaInput = document.getElementById("previous-cgpa");
            const previousUnitsInput = document.getElementById("previous-units");
            const currentGpaInput = document.getElementById("current-gpa");
            const currentUnitsInput = document.getElementById("current-units");
            const cgpaResult = document.getElementById("cgpa-result");

            const previousCgpa = Number(previousCgpaInput.value);
            const previousUnits = Number(previousUnitsInput.value);
            const currentGpa = Number(currentGpaInput.value);
            const currentUnits = Number(currentUnitsInput.value);

            const fieldsMissing =
                previousCgpaInput.value.trim() === "" ||
                previousUnitsInput.value.trim() === "" ||
                currentGpaInput.value.trim() === "" ||
                currentUnitsInput.value.trim() === "";

            if (fieldsMissing) {
                cgpaResult.textContent = "Please complete all fields.";
                return;
            }

            if (
                !Number.isFinite(previousCgpa) ||
                !Number.isFinite(currentGpa) ||
                previousCgpa < 0 ||
                previousCgpa > 5 ||
                currentGpa < 0 ||
                currentGpa > 5
            ) {
                cgpaResult.textContent =
                    "CGPA and GPA must be between 0.00 and 5.00.";
                return;
            }

            if (
                !Number.isInteger(previousUnits) ||
                previousUnits < 0 ||
                !Number.isInteger(currentUnits) ||
                currentUnits <= 0
            ) {
                cgpaResult.textContent =
                    "Enter valid credit units. Previous units can be zero, but current units must be greater than zero.";
                return;
            }

            if (previousUnits === 0 && previousCgpa !== 0) {
                cgpaResult.textContent =
                    "Previous CGPA must be zero when previous credit units are zero.";
                return;
            }

            const totalPreviousPoints = previousCgpa * previousUnits;
            const totalCurrentPoints = currentGpa * currentUnits;

            const totalUnits = previousUnits + currentUnits;

            const newCgpa =
                (totalPreviousPoints + totalCurrentPoints) / totalUnits;

            cgpaResult.textContent =
                "Your Updated CGPA is " + newCgpa.toFixed(2) + " / 5.00";

        });
    }


    // ==========================================
    // 3. ACADEMIC PERFORMANCE TRACKER
    // ==========================================

    const addSemesterButton = document.getElementById("add-semester");
    const semesterNameInput = document.getElementById("semester-name");
    const semesterGpaInput = document.getElementById("semester-gpa");
    const semesterUnitsInput = document.getElementById("semester-units");

    const performanceSummary =
        document.getElementById("performance-summary");

    const semesterHistory =
        document.getElementById("semester-history");

    const STORAGE_KEY = "studentUtilityHubSemesters";

    let semesters = [];

    // Load saved records from the browser.
    try {
        const savedRecords = localStorage.getItem(STORAGE_KEY);

        if (savedRecords) {
            const parsedRecords = JSON.parse(savedRecords);

            if (Array.isArray(parsedRecords)) {
                semesters = parsedRecords.filter(function (semester) {
                    return (
                        semester &&
                        typeof semester.name === "string" &&
                        Number.isFinite(semester.gpa) &&
                        semester.gpa >= 0 &&
                        semester.gpa <= 5 &&
                        Number.isInteger(semester.units) &&
                        semester.units > 0
                    );
                });
            }
        }
    } catch (error) {
        semesters = [];
        console.error("Could not load saved semester records:", error);
    }

    function saveSemesters() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(semesters));
            return true;
        } catch (error) {
            console.error("Could not save semester records:", error);
            performanceSummary.textContent =
                "Your browser could not save the records. Check your browser storage settings.";
            return false;
        }
    }

    function renderSemesters() {

        semesterHistory.innerHTML = "";

        if (semesters.length === 0) {
            semesterHistory.textContent = "No semester records yet.";
            performanceSummary.textContent = "No semester records yet.";
            return;
        }

        let totalGradePoints = 0;
        let totalCreditUnits = 0;

        semesters.forEach(function (semester, index) {

            totalGradePoints += semester.gpa * semester.units;
            totalCreditUnits += semester.units;

            const record = document.createElement("div");
            record.className = "semester-record";

            const name = document.createElement("h4");
            name.textContent = semester.name;

            const details = document.createElement("p");
            details.textContent =
                "GPA: " + semester.gpa.toFixed(2) +
                " | Credit Units: " + semester.units;

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.textContent = "Remove";
            removeButton.className = "remove-course";

            removeButton.addEventListener("click", function () {

                const confirmed = window.confirm(
                    "Are you sure you want to remove this semester record?"
                );

                if (!confirmed) {
                    return;
                }

                semesters.splice(index, 1);

                if (saveSemesters()) {
                    renderSemesters();
                }
            });

            record.appendChild(name);
            record.appendChild(details);
            record.appendChild(removeButton);

            semesterHistory.appendChild(record);
        });

        const overallCgpa = totalGradePoints / totalCreditUnits;

        performanceSummary.textContent =
            "Overall CGPA: " + overallCgpa.toFixed(2) + " / 5.00" +
            " | Total Credit Units: " + totalCreditUnits +
            " | Semesters Recorded: " + semesters.length;
    }

    if (addSemesterButton) {

        addSemesterButton.addEventListener("click", function () {

            const name = semesterNameInput.value.trim();
            const gpaValue = semesterGpaInput.value.trim();
            const unitsValue = semesterUnitsInput.value.trim();

            const gpa = Number(gpaValue);
            const units = Number(unitsValue);

            if (!name || gpaValue === "" || unitsValue === "") {
                performanceSummary.textContent =
                    "Please complete all three fields.";
                return;
            }

            if (!Number.isFinite(gpa) || gpa < 0 || gpa > 5) {
                performanceSummary.textContent =
                    "Semester GPA must be between 0.00 and 5.00.";
                return;
            }

            if (!Number.isInteger(units) || units <= 0) {
                performanceSummary.textContent =
                    "Credit units must be a whole number greater than zero.";
                return;
            }

            semesters.push({
                name: name,
                gpa: gpa,
                units: units
            });

            if (saveSemesters()) {

                semesterNameInput.value = "";
                semesterGpaInput.value = "";
                semesterUnitsInput.value = "";

                renderSemesters();

            } else {
                semesters.pop();
            }

        });
    }

    // Display saved records when the page opens.
    if (semesterHistory && performanceSummary) {
        renderSemesters();
    }

});
