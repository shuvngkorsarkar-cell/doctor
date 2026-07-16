/*====================================================
        MediCare Hospital Management System
                    script.js
====================================================*/



/*====================================================
                PART 1
        Navbar & Common Functions
====================================================*/


/*=========================
 Sticky Navbar
=========================*/

const header = document.querySelector(".header");

if (header && !window.location.pathname.includes("dashboard.html")) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.classList.add("sticky");

        } else {

            header.classList.remove("sticky");

        }

    });

}


/*=========================
 Active Navigation
=========================*/

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        this.classList.add("active");

    });

});



/*=========================
 Smooth Scroll
=========================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});



/*=========================
 Helper Functions
=========================*/

function saveData(key, value) {

    localStorage.setItem(key, JSON.stringify(value));

}

function getData(key) {

    return JSON.parse(localStorage.getItem(key));

}

function removeData(key) {

    localStorage.removeItem(key);

}

/*====================================================
                PART 2
        Password & Register System
====================================================*/


/*=========================
 Show / Hide Password
=========================*/

const passwordFields = document.querySelectorAll('input[type="password"]');

passwordFields.forEach(input => {

    const eye = document.createElement("span");

    eye.innerHTML = "👁";

    eye.className = "eye-icon";

    input.parentElement.style.position = "relative";

    input.parentElement.appendChild(eye);

    eye.addEventListener("click", () => {

        if (input.type === "password") {

            input.type = "text";
            eye.innerHTML = "🙈";

        } else {

            input.type = "password";
            eye.innerHTML = "👁";

        }

    });

});


/*=========================
 Register System
=========================*/

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const fullName = this.querySelector('input[placeholder="Full Name"]').value.trim();

        const email = this.querySelector('input[placeholder="Email Address"]').value.trim();

        const phone = this.querySelector('input[placeholder="Phone Number"]').value.trim();

        const dob = this.querySelector('input[type="date"]').value;

        const gender = this.querySelectorAll("select")[0].value;

        const bloodGroup = this.querySelectorAll("select")[1].value;

        const address = this.querySelector("textarea").value.trim();

        const password = this.querySelectorAll('input[type="password"]')[0].value;

        const confirmPassword = this.querySelectorAll('input[type="password"]')[1].value;


        if (password !== confirmPassword) {

            alert("❌ Password does not match!");

            return;

        }

        if (gender === "Select Gender") {

            alert("⚠️ Please select your gender.");

            return;

        }

        if (bloodGroup === "Blood Group") {

            alert("⚠️ Please select your blood group.");

            return;

        }

        const patient = {

            fullName,
            email,
            phone,
            dob,
            gender,
            bloodGroup,
            address,
            password

        };

        saveData("patient", patient);

        alert("✅ Registration Successful!");

        window.location.href = "login.html";

    });

}

/*====================================================
                PART 3
            Login System
====================================================*/


/*=========================
        Login
=========================*/

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = this.querySelector('input[type="email"]').value.trim();

        const password = this.querySelector('input[type="password"]').value.trim();

        const patient = getData("patient");

        if (!patient) {

            alert("❌ No account found!\nPlease register first.");

            window.location.href = "register.html";

            return;

        }

        if (email !== patient.email) {

            alert("❌ Email not found!");

            return;

        }

        if (password !== patient.password) {

            alert("❌ Incorrect password!");

            return;

        }

        /* Login Success */

        saveData("isLoggedIn", true);

        saveData("currentUser", patient);

        alert("✅ Login Successful!");

        window.location.href = "index.html";

    });

}

/*====================================================
                PART 4
      User Menu & Logout System
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const guestMenu = document.getElementById("guestMenu");
    const userMenu = document.getElementById("userMenu");
    const userBtn = document.getElementById("userBtn");
    const dropdownMenu = document.getElementById("dropdownMenu");

    const userName = document.getElementById("userName");
    const dropdownName = document.getElementById("dropdownName");
    const dropdownEmail = document.getElementById("dropdownEmail");

    const logoutBtn = document.getElementById("logoutBtn");

    const isLoggedIn = getData("isLoggedIn");
    const currentUser = getData("currentUser");

    if (isLoggedIn && currentUser) {

        if (guestMenu) guestMenu.style.display = "none";

        if (userMenu) userMenu.style.display = "block";

        if (userName) userName.textContent = currentUser.fullName;

        if (dropdownName) dropdownName.textContent = currentUser.fullName;

        if (dropdownEmail) dropdownEmail.textContent = currentUser.email;

    } else {

        if (guestMenu) guestMenu.style.display = "flex";

        if (userMenu) userMenu.style.display = "none";

    }

    if (userBtn) {

        userBtn.addEventListener("click", () => {

            dropdownMenu.classList.toggle("show");

        });

    }

    window.addEventListener("click", function (e) {

        if (userBtn && !userBtn.contains(e.target) && dropdownMenu && !dropdownMenu.contains(e.target)) {

            dropdownMenu.classList.remove("show");

        }

    });

    if (logoutBtn) {

        logoutBtn.addEventListener("click", () => {

            removeData("isLoggedIn");
            removeData("currentUser");

            alert("✅ Logout Successful!");

            window.location.href = "login.html";

        });

    }

});

/*====================================================
            PART 5
        Patient Dashboard
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /* যদি Dashboard Page না হয় তাহলে Exit */
    if (!window.location.pathname.includes("dashboard.html")) {
        return;
    }

    /* Login Check */
    const isLoggedIn = getData("isLoggedIn");
    const patient = getData("currentUser");

    if (!isLoggedIn || !patient) {

        alert("⚠️ Please Login First!");

        window.location.href = "login.html";

        return;
    }

    /* Profile */

    document.getElementById("patientName").textContent = patient.fullName;
    document.getElementById("patientEmail").textContent = patient.email;

    document.getElementById("fullName").textContent = patient.fullName;
    document.getElementById("email").textContent = patient.email;
    document.getElementById("phone").textContent = patient.phone;
    document.getElementById("dob").textContent = patient.dob;
    document.getElementById("gender").textContent = patient.gender;
    document.getElementById("bloodGroup").textContent = patient.bloodGroup;
    document.getElementById("address").textContent = patient.address;

    /* Appointment Count */

    document.getElementById("appointmentCount").textContent = "0 Upcoming";

    /* ===============================
   Show All Appointments
================================= */

    const appointmentTable = document.querySelector("#appointmentTable tbody");

    if (appointmentTable) {

        const appointments =
            JSON.parse(localStorage.getItem("appointments")) || [];

        const currentUser =
            JSON.parse(localStorage.getItem("currentUser"));

        const myAppointments = appointments.filter(app =>
            app.userEmail === currentUser.email
        );

        appointmentTable.innerHTML = "";

        if (myAppointments.length === 0) {

            appointmentTable.innerHTML = `
        <tr>
            <td colspan="8">No Appointment Found</td>
        </tr>
        `;

        } else {

            myAppointments.forEach((appointment) => {

                appointmentTable.innerHTML += `

            <tr>

                <td>${appointment.id}</td>

                <td>${appointment.patientName}</td>

                <td>${appointment.doctor}</td>

                <td>${appointment.department}</td>

                <td>${appointment.date}</td>

                <td>${appointment.time}</td>

                <td>${appointment.status}</td>

                <td>

                    <button class="cancel-btn"
                    onclick="cancelAppointment('${appointment.id}')">

                        Cancel

                    </button>

                </td>

            </tr>

            `;

            });

        }

        document.getElementById("appointmentCount").textContent =
            myAppointments.length + " Upcoming";

    }
    const patientMedicalTable =
        document.querySelector("#patientMedicalTable tbody");

    if (patientMedicalTable) {

        const medicalRecords =
            JSON.parse(localStorage.getItem("medicalRecords")) || [];

        const myRecords = medicalRecords.filter(record =>
            record.patientEmail === patient.email
        );

        patientMedicalTable.innerHTML = "";

        if (myRecords.length === 0) {

            patientMedicalTable.innerHTML = `
        <tr>
            <td colspan="6">No Medical Records Found</td>
        </tr>
        `;

        } else {

            myRecords.forEach(record => {

                patientMedicalTable.innerHTML += `

<tr>

    <td>${record.id}</td>

    <td>${record.doctor}</td>

    <td>${record.date}</td>

    <td>${record.diagnosis}</td>

    <td>${record.medicine}</td>

    <td>${record.report}</td>

    <td>

        ${record.fileData
                        ?
                        `<button class="view-btn"
                onclick="viewMedicalFile('${record.id}')">
                📄 View
            </button>

            <button class="download-btn"
                onclick="downloadMedicalFile('${record.id}')">
                ⬇ Download
            </button>`
                        :
                        `No File`
                    }

    </td>

</tr>

`;
            });

        }

    }

    /*==============================
    Show My Prescriptions
==============================*/

    const prescriptionTable =
        document.querySelector("#patientPrescriptionTable tbody");

    if (prescriptionTable) {

        const prescriptions =
            JSON.parse(localStorage.getItem("prescriptions")) || [];

        const myPrescriptions = prescriptions.filter(item =>
            item.patientEmail === patient.email
        );

        prescriptionTable.innerHTML = "";

        if (myPrescriptions.length === 0) {

            prescriptionTable.innerHTML = `
        <tr>
            <td colspan="7">No Prescription Found</td>
        </tr>
        `;

        } else {

            myPrescriptions.forEach(item => {

                prescriptionTable.innerHTML += `

            <tr>

                <td>${item.id}</td>

                <td>${item.doctor}</td>

                <td>${item.diagnosis}</td>

                <td>${item.medicine}</td>

                <td>${item.advice}</td>

                <td>${item.date}</td>

                <td>

                ${item.fileData
                        ?
                        `<button class="view-btn"
                    onclick="viewPrescriptionFile('${item.id}')">
                    📄 View
                    </button>

                    <button class="download-btn"
                    onclick="downloadPrescriptionFile('${item.id}')">
                    ⬇ Download
                    </button>`
                        :
                        `No File`
                    }

                </td>

            </tr>

            `;

            });

        }

    }

    const editProfileBtn = document.getElementById("editProfileBtn");
    const editProfileForm = document.getElementById("editProfileForm");

    if (editProfileBtn) {

        editProfileBtn.addEventListener("click", () => {

            editProfileForm.style.display = "block";

            document.getElementById("editFullName").value = patient.fullName;
            document.getElementById("editEmail").value = patient.email;
            document.getElementById("editPhone").value = patient.phone;
            document.getElementById("editDob").value = patient.dob;
            document.getElementById("editGender").value = patient.gender;
            document.getElementById("editBloodGroup").value = patient.bloodGroup;
            document.getElementById("editAddress").value = patient.address;

        });

    }

    const saveProfileBtn = document.getElementById("saveProfileBtn");

    if (saveProfileBtn) {

        saveProfileBtn.addEventListener("click", () => {

            patient.fullName = document.getElementById("editFullName").value;
            patient.email = document.getElementById("editEmail").value;
            patient.phone = document.getElementById("editPhone").value;
            patient.dob = document.getElementById("editDob").value;
            patient.gender = document.getElementById("editGender").value;
            patient.bloodGroup = document.getElementById("editBloodGroup").value;
            patient.address = document.getElementById("editAddress").value;

            localStorage.setItem(
                "currentUser",
                JSON.stringify(patient)
            );

            localStorage.setItem(
                "patient",
                JSON.stringify(patient)
            );

            alert("✅ Profile Updated Successfully!");

            location.reload();

        });

    }

    /* Logout */

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", () => {

            removeData("isLoggedIn");
            removeData("currentUser");

            alert("✅ Logout Successful!");

            window.location.href = "login.html";

        });

    }

});

/*====================================================
        PART-6 : Appointment System
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    // শুধু appointment.html এ চলবে
    if (!window.location.pathname.includes("appointment.html")) {
        return;
    }

    // Login Check
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {

        alert("⚠️ Please Login First!");

        window.location.href = "login.html";

        return;

    }

    // User Data Load
    const patient = JSON.parse(localStorage.getItem("currentUser"));

    /*==============================
     Department Wise Doctors
 ==============================*/

    const departmentSelect =
        document.getElementById("department");

    const doctorSelect =
        document.getElementById("doctor");

    const doctors =
        JSON.parse(localStorage.getItem("doctors")) || [];

    /*==============================
Doctor Preview
==============================*/

    doctorSelect.addEventListener("change", function () {

        const selectedDoctor =
            doctors.find(doc => doc.name === this.value);

        const preview =
            document.getElementById("doctorPreviewCard");

        if (!selectedDoctor) {

            preview.style.display = "none";

            return;

        }

        preview.style.display = "flex";

        document.getElementById("previewDoctorPhoto").src =
            selectedDoctor.photo;

        document.getElementById("previewDoctorName").textContent =
            selectedDoctor.name;

        document.getElementById("previewDoctorSpecialist").textContent =
            selectedDoctor.specialist;

        document.getElementById("previewDoctorDepartment").textContent =
            selectedDoctor.department;

        document.getElementById("previewDoctorEmail").textContent =
            selectedDoctor.email;

        document.getElementById("previewDoctorPhone").textContent =
            selectedDoctor.phone;

    });

    departmentSelect.addEventListener("change", function () {

        const selectedDepartment = this.value;

        doctorSelect.innerHTML =
            `<option value="">Choose Doctor</option>`;

        const filteredDoctors =
            doctors.filter(doctor =>
                doctor.department === selectedDepartment
            );

        filteredDoctors.forEach(doctor => {

            doctorSelect.innerHTML += `

        <option value="${doctor.name}">

            ${doctor.name}

        </option>

        `;

        });

    });

    if (patient) {

        // document.getElementById("patientName").value = patient.fullName;
        // document.getElementById("patientEmail").value = patient.email;
        // document.getElementById("patientPhone").value = patient.phone;

    }

    // Appointment Form
    const appointmentForm = document.getElementById("appointmentForm");

    if (appointmentForm) {

        appointmentForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const appointment = {

                id: "APT-" + Date.now(),

                userEmail: patient.email,

                patientName: document.getElementById("patientName").value,

                patientEmail: document.getElementById("patientEmail").value,

                patientPhone: document.getElementById("patientPhone").value,

                department: document.getElementById("department").value,

                doctor: document.getElementById("doctor").value,

                date: document.getElementById("appointmentDate").value,

                time: document.getElementById("appointmentTime").value,

                // period: document.getElementById("appointmentPeriod").value,

                type: document.getElementById("appointmentType").value,

                problem: document.getElementById("problem").value,

                status: "Pending"

            };

            // পুরানো Appointment বের করা
            let appointments =
                JSON.parse(localStorage.getItem("appointments")) || [];

            // নতুন Appointment যোগ করা
            appointments.push(appointment);

            // Save
            localStorage.setItem(
                "appointments",
                JSON.stringify(appointments)
            );

            alert("✅ Appointment Booked Successfully!");

            appointmentForm.reset();

            // Name Email Phone আবার বসানো
            document.getElementById("patientName").value = patient.fullName;
            document.getElementById("patientEmail").value = patient.email;
            document.getElementById("patientPhone").value = patient.phone;

        });

    }

});


function cancelAppointment(id) {

    if (!confirm("Are you sure you want to cancel this appointment?")) {
        return;
    }

    let appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    appointments = appointments.filter(item => item.id !== id);

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    alert("✅ Appointment Cancelled Successfully!");

    location.reload();

}



/*====================================================
        PART-11 : Admin Dashboard
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    // শুধু admin.html এ চলবে
    if (!window.location.pathname.includes("admin.html")) {
        return;
    }

    const tableBody = document.querySelector("#adminAppointmentTable tbody");

    if (!tableBody) return;

    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];
    document.getElementById("totalAppointments").textContent =
        appointments.length;

    document.getElementById("pendingAppointments").textContent =
        appointments.filter(app => app.status === "Pending").length;

    document.getElementById("approvedAppointments").textContent =
        appointments.filter(app => app.status === "Approved").length;

    document.getElementById("rejectedAppointments").textContent =
        appointments.filter(app => app.status === "Rejected").length;

    tableBody.innerHTML = "";

    if (appointments.length === 0) {

        tableBody.innerHTML = `
        <tr>
            <td colspan="8">No Appointment Found</td>
        </tr>
        `;

        return;
    }

    appointments.forEach((appointment) => {

        tableBody.innerHTML += `

        <tr>

            <td>${appointment.id}</td>

            <td>${appointment.patientName}</td>

            <td>${appointment.doctor}</td>

            <td>${appointment.department}</td>

            <td>${appointment.date}</td>

            <td>${appointment.time}</td>

            <td>${appointment.status}</td>

            <td>

<button class="approve-btn"
onclick="updateAppointmentStatus('${appointment.id}','Approved')">
Approve
</button>

<button class="reject-btn"
onclick="updateAppointmentStatus('${appointment.id}','Rejected')">
Reject
</button>

<button class="delete-btn"
onclick="deleteAppointment('${appointment.id}')">
Delete
</button>

</td>

        </tr>

        `;

    });

});

// ================= Admin Actions =================

function updateAppointmentStatus(id, status) {

    let appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    appointments = appointments.map(app => {

        if (app.id === id) {

            app.status = status;

        }

        return app;

    });

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    location.reload();

}


function deleteAppointment(id) {

    let appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    appointments = appointments.filter(app => app.id !== id);

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    location.reload();

}

/*====================================================
        PART-12 : Medical Records
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    // শুধু admin.html এ চলবে
    if (!window.location.pathname.includes("admin.html")) {
        return;
    }

    const medicalForm = document.getElementById("medicalRecordForm");

    if (medicalForm) {

        medicalForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const fileInput = document.getElementById("recordFile");
            const file = fileInput.files[0];

            if (!file) {
                alert("⚠️ Please select a PDF file!");
                return;
            }

            const reader = new FileReader();

            reader.onload = function () {

                const record = {

                    id: "MR-" + Date.now(),

                    patientName: document.getElementById("recordPatientName").value,

                    patientEmail: document.getElementById("recordPatientEmail").value,

                    doctor: document.getElementById("recordDoctor").value,

                    date: document.getElementById("recordDate").value,

                    diagnosis: document.getElementById("recordDiagnosis").value,

                    medicine: document.getElementById("recordMedicine").value,

                    report: document.getElementById("recordReport").value,

                    fileName: file.name,

                    fileData: reader.result

                };

                let medicalRecords =
                    JSON.parse(localStorage.getItem("medicalRecords")) || [];

                medicalRecords.push(record);

                localStorage.setItem(
                    "medicalRecords",
                    JSON.stringify(medicalRecords)
                );

                alert("✅ Medical Record Saved Successfully!");

                medicalForm.reset();

            };

            reader.readAsDataURL(file);

        });

    }

    // ================= Show Medical Records =================

    const medicalTable =
        document.querySelector("#medicalRecordTable tbody");

    if (medicalTable) {

        const medicalRecords =
            JSON.parse(localStorage.getItem("medicalRecords")) || [];

        medicalTable.innerHTML = "";

        if (medicalRecords.length === 0) {

            medicalTable.innerHTML = `
            <tr>
                <td colspan="8">No Medical Records Found</td>
            </tr>
            `;

        } else {

            medicalRecords.forEach(record => {

                medicalTable.innerHTML += `

                <tr>

                    <td>${record.id}</td>

                    <td>${record.patientName}</td>

                    <td>${record.doctor}</td>

                    <td>${record.date}</td>

                    <td>${record.diagnosis}</td>

                    <td>${record.medicine}</td>

                    <td>${record.report}</td>

<td>
    ${record.fileData
                        ?
                        `<button class="view-btn"
            onclick="viewMedicalFile('${record.id}')">
            📄 View
        </button>

        <button class="download-btn"
            onclick="downloadMedicalFile('${record.id}')">
            ⬇ Download
        </button>`
                        :
                        "No File"
                    }
</td>

<td>
    <button class="delete-btn"
        onclick="deleteMedicalRecord('${record.id}')">
        Delete
    </button>
</td>

</tr>

                `;

            });

        }

    }

});

// ================= View PDF =================

function viewMedicalFile(id) {

    const medicalRecords =
        JSON.parse(localStorage.getItem("medicalRecords")) || [];

    const record =
        medicalRecords.find(item => item.id === id);

    if (!record || !record.fileData) {

        alert("No PDF Found!");

        return;

    }

    window.open(record.fileData, "_blank");

}

// ================= Download PDF =================

function downloadMedicalFile(id) {

    const medicalRecords =
        JSON.parse(localStorage.getItem("medicalRecords")) || [];

    const record =
        medicalRecords.find(item => item.id === id);

    if (!record || !record.fileData) {

        alert("No PDF Found!");

        return;

    }

    const link = document.createElement("a");

    link.href = record.fileData;

    link.download =
        record.fileName || "Medical_Report.pdf";

    link.click();

}

// ================= Delete Record =================

function deleteMedicalRecord(id) {

    if (!confirm("Delete this medical record?")) {
        return;
    }

    let medicalRecords =
        JSON.parse(localStorage.getItem("medicalRecords")) || [];

    medicalRecords =
        medicalRecords.filter(record => record.id !== id);

    localStorage.setItem(
        "medicalRecords",
        JSON.stringify(medicalRecords)
    );

    alert("✅ Medical Record Deleted!");

    location.reload();

}

/*====================================================
        PART-13 : Forgot Password
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    // শুধু forgot-password.html এ চলবে
    if (!window.location.pathname.includes("forgot-password.html")) {
        return;
    }

    const forgotForm = document.getElementById("forgotPasswordForm");

    if (!forgotForm) return;

    forgotForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email =
            document.getElementById("forgotEmail").value.trim();

        const patient =
            JSON.parse(localStorage.getItem("patient"));

        if (!patient) {

            alert("❌ No Account Found!");

            return;

        }

        if (email !== patient.email) {

            alert("❌ Email Not Registered!");

            return;

        }

        // 6 Digit OTP Generate
        const otp =
            Math.floor(100000 + Math.random() * 900000);

        localStorage.setItem("resetOTP", otp);
        localStorage.setItem("resetEmail", email);

        alert("✅ OTP Generated : " + otp);

        window.location.href = "verify-otp.html";

    });

});

/*====================================================
        PART-14 : Verify OTP
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    if (!window.location.pathname.includes("verify-otp.html")) {
        return;
    }

    const otpForm = document.getElementById("verifyOTPForm");

    if (!otpForm) return;

    otpForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const enteredOTP =
            document.getElementById("otpInput").value.trim();

        const savedOTP =
            localStorage.getItem("resetOTP");

        if (enteredOTP === savedOTP) {

            localStorage.setItem("otpVerified", "true");

            alert("✅ OTP Verified Successfully!");

            window.location.href = "reset-password.html";

        } else {

            alert("❌ Invalid OTP!");

        }

    });

});

/*====================================================
        PART-15 : Reset Password
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    if (!window.location.pathname.includes("reset-password.html")) {
        return;
    }

    if (localStorage.getItem("otpVerified") !== "true") {

        alert("⚠️ Verify OTP First!");

        window.location.href = "forgot-password.html";

        return;

    }

    const resetForm =
        document.getElementById("resetPasswordForm");

    if (!resetForm) return;

    resetForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const newPassword =
            document.getElementById("newPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (newPassword !== confirmPassword) {

            alert("❌ Password does not match!");

            return;

        }

        let patient =
            JSON.parse(localStorage.getItem("patient"));

        patient.password = newPassword;

        localStorage.setItem(
            "patient",
            JSON.stringify(patient)
        );

        // Current User update (যদি login থাকে)
        const currentUser =
            JSON.parse(localStorage.getItem("currentUser"));

        if (currentUser) {

            currentUser.password = newPassword;

            localStorage.setItem(
                "currentUser",
                JSON.stringify(currentUser)
            );

        }

        // OTP Remove
        localStorage.removeItem("resetOTP");
        localStorage.removeItem("resetEmail");
        localStorage.removeItem("otpVerified");

        alert("✅ Password Reset Successfully!");

        window.location.href = "login.html";

    });

});

function viewMedicalFile(id) {

    const medicalRecords =
        JSON.parse(localStorage.getItem("medicalRecords")) || [];

    const record =
        medicalRecords.find(item => item.id === id);

    if (!record || !record.fileData) {

        alert("No File Found!");

        return;

    }

    window.open(record.fileData, "_blank");

}



/*====================================================
        PART-13 : Doctor Management
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    // শুধু admin.html এ চলবে
    if (!window.location.pathname.includes("admin.html")) {
        return;
    }

    const doctorForm = document.getElementById("doctorForm");

    const doctorPhoto =
        document.getElementById("doctorPhoto");

    const doctorPreview =
        document.getElementById("doctorPreview");

    const photoFileName =
        document.getElementById("photoFileName");

    doctorPhoto.addEventListener("change", function () {

        const file = this.files[0];

        if (!file) return;

        photoFileName.textContent = file.name;

        const reader = new FileReader();

        reader.onload = function (e) {

            doctorPreview.src = e.target.result;

            doctorPreview.style.display = "block";

        };

        reader.readAsDataURL(file);

    });

    if (!doctorForm) return;

    doctorForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const file = doctorPhoto.files[0];

        if (!file) {

            alert("Select Doctor Photo");

            return;

        }

        const reader = new FileReader();

        reader.onload = function (e) {

            const doctor = {

                id: "DOC-" + Date.now(),

                name: document.getElementById("doctorName").value,

                department: document.getElementById("doctorDepartment").value,

                specialist: document.getElementById("doctorSpecialist").value,

                email: document.getElementById("doctorEmail").value,

                phone: document.getElementById("doctorPhone").value,

                password: document.getElementById("doctorPassword").value,

                photo: e.target.result

            };

            let doctors =
                JSON.parse(localStorage.getItem("doctors")) || [];

            doctors.push(doctor);

            localStorage.setItem(
                "doctors",
                JSON.stringify(doctors)
            );

            alert("✅ Doctor Added Successfully!");

            doctorForm.reset();

            doctorPreview.style.display = "none";

            photoFileName.textContent = "No file selected";

        };

        reader.readAsDataURL(file);

    });

});



/*====================================================
        PART-14 : Doctors Page
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    if (!window.location.pathname.includes("doctors.html")) {
        return;
    }

    const container = document.getElementById("doctorContainer");

    if (!container) return;

    const doctors =
        JSON.parse(localStorage.getItem("doctors")) || [];

    container.innerHTML = "";

    if (doctors.length === 0) {

        container.innerHTML = `
            <h3 style="text-align:center;color:#777;">
                No Doctor Available
            </h3>
        `;

        return;
    }

    doctors.forEach(doctor => {

        container.innerHTML += `

        <div class="doctor-card">

            <img src="${doctor.photo}" alt="${doctor.name}">

            <h3>${doctor.name}</h3>

            <p>${doctor.specialist}</p>

            <span>${doctor.department}</span>

            <div class="rating">

                📧 ${doctor.email}<br>

                📞 ${doctor.phone}

            </div>

            <button onclick="window.location.href='appointment.html'">
                Book Appointment
            </button>

        </div>

        `;

    });

});

/*====================================================
        PART-16 : Doctor Login
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    // শুধু doctor-login.html এ চলবে
    if (!window.location.pathname.includes("doctor-login.html")) {
        return;
    }

    const loginForm =
        document.getElementById("doctorLoginForm");

    if (!loginForm) return;

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email =
            document.getElementById("doctorLoginEmail").value.trim();

        const password =
            document.getElementById("doctorLoginPassword").value.trim();

        const doctors =
            JSON.parse(localStorage.getItem("doctors")) || [];

        const doctor =
            doctors.find(item =>
                item.email === email &&
                item.password === password
            );

        if (!doctor) {

            alert("❌ Invalid Email or Password!");

            return;

        }

        localStorage.setItem(
            "doctorLoggedIn",
            "true"
        );

        localStorage.setItem(
            "currentDoctor",
            JSON.stringify(doctor)
        );

        alert("✅ Doctor Login Successful!");

        window.location.href = "doctor-dashboard.html";

    });

});

/*====================================================
        PART-17 : Doctor Dashboard
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    // শুধু doctor-dashboard.html এ চলবে
    if (!window.location.pathname.includes("doctor-dashboard.html")) {
        return;
    }

    // Login Check
    const isLoggedIn =
        localStorage.getItem("doctorLoggedIn");

    const doctor =
        JSON.parse(localStorage.getItem("currentDoctor"));

    if (!isLoggedIn || !doctor) {

        alert("⚠️ Please Login First!");

        window.location.href = "doctor-login.html";

        return;

    }

    // Doctor Information
    document.getElementById("doctorName").textContent =
        doctor.name;

    document.getElementById("doctorDepartment").textContent =
        doctor.department;

    document.getElementById("doctorWelcomeName").textContent =
        doctor.name;

    if (doctor.photo) {

        document.getElementById("doctorProfilePhoto").src =
            doctor.photo;

    }

    // Appointment Count
    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    const myAppointments =
        appointments.filter(app =>
            app.doctor === doctor.name
        );

    document.getElementById("doctorAppointmentCount").textContent =
        myAppointments.length;

        /*==============================
    Dashboard Live Counts
==============================*/

// Total Patients
const totalPatients =
    [...new Set(myAppointments.map(app => app.patientEmail))];

document.getElementById("doctorPatientCount").textContent =
    totalPatients.length;


// Total Prescriptions
const prescriptions =
    JSON.parse(localStorage.getItem("prescriptions")) || [];

const myPrescriptionCount =
    prescriptions.filter(item =>
        item.doctor === doctor.name
    );

document.getElementById("doctorRecordCount").textContent =
    myPrescriptionCount.length;

    // Patient Count
    const patients =
        [...new Set(myAppointments.map(app => app.patientEmail))];

    document.getElementById("doctorPatientCount").textContent =
        patients.length;

    // Medical Record Count
    const medicalRecords =
        JSON.parse(localStorage.getItem("medicalRecords")) || [];

    const myRecords =
        medicalRecords.filter(record =>
            record.doctor === doctor.name
        );

    document.getElementById("doctorRecordCount").textContent =
        myRecords.length;

    /*==============================
Doctor Appointment Table
==============================*/

    const appointmentTable =
        document.querySelector("#doctorAppointmentTable tbody");

    if (appointmentTable) {

        appointmentTable.innerHTML = "";

        if (myAppointments.length === 0) {

            appointmentTable.innerHTML = `

        <tr>

            <td colspan="8">

                No Appointment Found

            </td>

        </tr>

        `;

        } else {

            myAppointments.forEach(app => {

                appointmentTable.innerHTML += `

            <tr>

                <td>${app.id}</td>

                <td>${app.patientName}</td>

                <td>${app.patientEmail}</td>

                <td>${app.patientPhone}</td>

                <td>${app.department}</td>

                <td>${app.date}</td>

                <td>${app.time}</td>

                <td>${app.status}</td>

            </tr>

            `;

            });

        }

    }

    /*==============================
    Doctor Prescription Table
==============================*/

const doctorPrescriptionTable =
    document.querySelector("#doctorPrescriptionTable tbody");

if (doctorPrescriptionTable) {

    const prescriptions =
        JSON.parse(localStorage.getItem("prescriptions")) || [];

    const myPrescriptions =
        prescriptions.filter(item =>
            item.doctor === doctor.name
        );

    doctorPrescriptionTable.innerHTML = "";

    if (myPrescriptions.length === 0) {

        doctorPrescriptionTable.innerHTML = `
        <tr>
            <td colspan="6">No Prescription Found</td>
        </tr>
        `;

    } else {

        myPrescriptions.forEach(item => {

            doctorPrescriptionTable.innerHTML += `

            <tr>

                <td>${item.id}</td>

                <td>${item.patientEmail}</td>

                <td>${item.diagnosis}</td>

                <td>${item.medicine}</td>

                <td>${item.date}</td>

                <td>

                ${
                    item.fileData
                    ?
                    `<button class="view-btn"
                        onclick="viewPrescriptionFile('${item.id}')">
                        📄 View
                    </button>

                    <button class="download-btn"
                        onclick="downloadPrescriptionFile('${item.id}')">
                        ⬇ Download
                    </button>`
                    :
                    `No File`
                }

                </td>

            </tr>

            `;

        });

    }

}

    // Logout
    document.getElementById("doctorLogoutBtn")
        .addEventListener("click", () => {

            localStorage.removeItem("doctorLoggedIn");
            localStorage.removeItem("currentDoctor");

            alert("✅ Logout Successful!");

            window.location.href = "doctor-login.html";

        });

});

/*====================================================
        PART-18 : Save Doctor Prescription
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    // শুধু doctor-dashboard.html এ চলবে
    if (!window.location.pathname.includes("doctor-dashboard.html")) {
        return;
    }

    const prescriptionForm =
        document.getElementById("doctorPrescriptionForm");

    if (!prescriptionForm) return;

    prescriptionForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const fileInput =
            document.getElementById("prescriptionFile");

        const file = fileInput.files[0];

        const reader = new FileReader();

        reader.onload = function () {

            const currentDoctor =
                JSON.parse(localStorage.getItem("currentDoctor"));

            const prescription = {

                id: "PR-" + Date.now(),

                patientEmail:
                    document.getElementById("prescriptionPatientEmail").value,

                doctor:
                    currentDoctor.name,

                diagnosis:
                    document.getElementById("prescriptionDiagnosis").value,

                medicine:
                    document.getElementById("prescriptionMedicine").value,

                advice:
                    document.getElementById("prescriptionAdvice").value,

                date:
                    document.getElementById("prescriptionDate").value,

                fileName:
                    file ? file.name : "",

                fileData:
                    file ? reader.result : ""

            };

            let prescriptions =
                JSON.parse(localStorage.getItem("prescriptions")) || [];

            prescriptions.push(prescription);

            localStorage.setItem(
                "prescriptions",
                JSON.stringify(prescriptions)
            );

            alert("✅ Prescription Saved Successfully!");

            prescriptionForm.reset();

        };

        if (file) {

            reader.readAsDataURL(file);

        } else {

            reader.onload();

        }

    });

});

/*==============================
    View Prescription
==============================*/

function viewPrescriptionFile(id) {

    const prescriptions =
        JSON.parse(localStorage.getItem("prescriptions")) || [];

    const prescription =
        prescriptions.find(item => item.id === id);

    if (!prescription || !prescription.fileData) {

        alert("No File Found!");

        return;

    }

    window.open(prescription.fileData, "_blank");

}


/*==============================
    Download Prescription
==============================*/

function downloadPrescriptionFile(id) {

    const prescriptions =
        JSON.parse(localStorage.getItem("prescriptions")) || [];

    const prescription =
        prescriptions.find(item => item.id === id);

    if (!prescription || !prescription.fileData) {

        alert("No File Found!");

        return;

    }

    const link = document.createElement("a");

    link.href = prescription.fileData;

    link.download =
        prescription.fileName || "Prescription.pdf";

    link.click();

}

