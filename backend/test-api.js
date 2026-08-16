const http = require("http");

const employee = JSON.stringify({
    employee_id: "EMP001",
    name: "Rahul Sharma",
    email: "rahul@example.com",
    department: "IT",
    designation: "Software Engineer",
    salary: 60000,
    joining_date: "2026-08-16"
});

const options = {
    hostname: "localhost",
    port: 5000,
    path: "/employees",
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(employee)
    }
};

const request = http.request(options, (response) => {
    let data = "";

    response.on("data", (chunk) => {
        data += chunk;
    });

    response.on("end", () => {
        console.log("Response:", data);
    });
});

request.on("error", (error) => {
    console.error("Error:", error.message);
});

request.write(employee);
request.end();