const API_URL = "http://localhost:5000";


// ==========================================
// ELEMENTS
// ==========================================

const employeeTableBody =
    document.getElementById("employeeTableBody");

const totalEmployees =
    document.getElementById("totalEmployees");

const itEmployees =
    document.getElementById("itEmployees");

const hrEmployees =
    document.getElementById("hrEmployees");

const totalPayroll =
    document.getElementById("totalPayroll");

const addEmployeeBtn =
    document.getElementById("addEmployeeBtn");

const cancelBtn =
    document.getElementById("cancelBtn");

const cancelFormBtn =
    document.getElementById("cancelFormBtn");

const employeeFormSection =
    document.getElementById("employeeFormSection");

const employeeForm =
    document.getElementById("employeeForm");

const formTitle =
    document.getElementById("formTitle");

const searchInput =
    document.getElementById("searchInput");

const departmentFilter =
    document.getElementById("departmentFilter");

const emptyState =
    document.getElementById("emptyState");


let editingEmployeeId = null;

let allEmployees = [];


// ==========================================
// LOAD EMPLOYEES
// ==========================================

async function loadEmployees() {

    try {

        const response =
            await fetch(`${API_URL}/employees`);

        if (!response.ok) {
            throw new Error("Failed to fetch employees");
        }

        allEmployees =
            await response.json();

        displayEmployees(allEmployees);

        updateDashboard(allEmployees);

    }

    catch (error) {

        console.error(error);

        alert(
            "Could not connect to the backend."
        );

    }

}


// ==========================================
// DISPLAY EMPLOYEES
// ==========================================

function displayEmployees(employees) {

    employeeTableBody.innerHTML = "";


    if (employees.length === 0) {

        emptyState.classList.remove("hidden");

        return;

    }


    emptyState.classList.add("hidden");


    employees.forEach(employee => {

        const row =
            document.createElement("tr");


        const firstLetter =
            employee.name
                ? employee.name.charAt(0).toUpperCase()
                : "?";


        row.innerHTML = `

            <td>

                <div class="employee-info">

                    <div class="employee-avatar">
                        ${firstLetter}
                    </div>

                    <div>

                        <div class="employee-name">
                            ${employee.name}
                        </div>

                        <div class="employee-id">
                            ${employee.employee_id}
                        </div>

                    </div>

                </div>

            </td>


            <td>

                <span class="department-badge">
                    ${employee.department}
                </span>

            </td>


            <td>
                ${employee.designation}
            </td>


            <td class="email">
                ${employee.email}
            </td>


            <td class="salary">
                ₹${Number(employee.salary).toLocaleString("en-IN")}
            </td>


            <td>

                <div class="action-buttons">

                    <button
                        class="edit-btn"
                        onclick="editEmployee(${employee.id})"
                    >
                        ✏ Edit
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteEmployee(${employee.id})"
                    >
                        🗑 Delete
                    </button>

                </div>

            </td>

        `;


        employeeTableBody.appendChild(row);

    });

}


// ==========================================
// DASHBOARD
// ==========================================

function updateDashboard(employees) {

    totalEmployees.textContent =
        employees.length;


    const itCount =
        employees.filter(
            employee =>
                employee.department === "IT"
        ).length;


    const hrCount =
        employees.filter(
            employee =>
                employee.department === "HR"
        ).length;


    const payroll =
        employees.reduce(
            (total, employee) =>
                total + Number(employee.salary || 0),
            0
        );


    itEmployees.textContent =
        itCount;


    hrEmployees.textContent =
        hrCount;


    totalPayroll.textContent =
        `₹${payroll.toLocaleString("en-IN")}`;

}


// ==========================================
// OPEN ADD FORM
// ==========================================

addEmployeeBtn.addEventListener(
    "click",
    () => {

        editingEmployeeId = null;

        formTitle.textContent =
            "Add Employee";

        employeeForm.reset();

        employeeFormSection
            .classList
            .remove("hidden");

    }
);


// ==========================================
// CLOSE FORM
// ==========================================

function closeForm() {

    employeeForm.reset();

    editingEmployeeId = null;

    employeeFormSection
        .classList
        .add("hidden");

}


cancelBtn.addEventListener(
    "click",
    closeForm
);


cancelFormBtn.addEventListener(
    "click",
    closeForm
);


// ==========================================
// ADD / UPDATE
// ==========================================

employeeForm.addEventListener(
    "submit",
    async event => {

        event.preventDefault();


        const employee = {

            employee_id:
                document
                    .getElementById("employee_id")
                    .value.trim(),

            name:
                document
                    .getElementById("name")
                    .value.trim(),

            email:
                document
                    .getElementById("email")
                    .value.trim(),

            department:
                document
                    .getElementById("department")
                    .value,

            designation:
                document
                    .getElementById("designation")
                    .value.trim(),

            salary:
                document
                    .getElementById("salary")
                    .value,

            joining_date:
                document
                    .getElementById("joining_date")
                    .value

        };


        try {

            let response;


            if (editingEmployeeId) {

                response =
                    await fetch(
                        `${API_URL}/employees/${editingEmployeeId}`,
                        {
                            method: "PUT",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(employee)
                        }
                    );

            }

            else {

                response =
                    await fetch(
                        `${API_URL}/employees`,
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(employee)
                        }
                    );

            }


            const result =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    result.message ||
                    "Operation failed"
                );

            }


            alert(
                editingEmployeeId
                    ? "Employee updated successfully!"
                    : "Employee added successfully!"
            );


            closeForm();

            await loadEmployees();

        }


        catch (error) {

            console.error(error);

            alert(error.message);

        }

    }
);


// ==========================================
// EDIT EMPLOYEE
// ==========================================

async function editEmployee(id) {

    try {

        const response =
            await fetch(
                `${API_URL}/employees/${id}`
            );


        if (!response.ok) {

            throw new Error(
                "Employee not found"
            );

        }


        const employee =
            await response.json();


        editingEmployeeId =
            employee.id;


        formTitle.textContent =
            "Edit Employee";


        document
            .getElementById("employee_id")
            .value =
                employee.employee_id;


        document
            .getElementById("name")
            .value =
                employee.name;


        document
            .getElementById("email")
            .value =
                employee.email;


        document
            .getElementById("department")
            .value =
                employee.department;


        document
            .getElementById("designation")
            .value =
                employee.designation;


        document
            .getElementById("salary")
            .value =
                employee.salary;


        document
            .getElementById("joining_date")
            .value =
                employee.joining_date
                    ? employee.joining_date.substring(0, 10)
                    : "";


        employeeFormSection
            .classList
            .remove("hidden");

    }


    catch (error) {

        console.error(error);

        alert(
            "Could not load employee details."
        );

    }

}


// ==========================================
// DELETE EMPLOYEE
// ==========================================

async function deleteEmployee(id) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this employee?"
        );


    if (!confirmed) {
        return;
    }


    try {

        const response =
            await fetch(
                `${API_URL}/employees/${id}`,
                {
                    method: "DELETE"
                }
            );


        const result =
            await response.json();


        if (!response.ok) {

            throw new Error(
                result.message ||
                "Failed to delete employee"
            );

        }


        alert(
            "Employee deleted successfully!"
        );


        await loadEmployees();

    }


    catch (error) {

        console.error(error);

        alert(error.message);

    }

}


// ==========================================
// SEARCH
// ==========================================

function filterEmployees() {

    const searchTerm =
        searchInput
            .value
            .toLowerCase()
            .trim();


    const department =
        departmentFilter.value;


    const filtered =
        allEmployees.filter(employee => {

            const matchesSearch =

                employee.name
                    .toLowerCase()
                    .includes(searchTerm)

                ||

                employee.email
                    .toLowerCase()
                    .includes(searchTerm)

                ||

                employee.employee_id
                    .toLowerCase()
                    .includes(searchTerm);


            const matchesDepartment =

                department === "all"

                ||

                employee.department ===
                    department;


            return (
                matchesSearch &&
                matchesDepartment
            );

        });


    displayEmployees(filtered);

}


searchInput.addEventListener(
    "input",
    filterEmployees
);


departmentFilter.addEventListener(
    "change",
    filterEmployees
);


// ==========================================
// INITIAL LOAD
// ==========================================

loadEmployees();