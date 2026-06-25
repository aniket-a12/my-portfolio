 console.log("REPORT JS LOADED");

/* ======================================
   REPORT PDF CMS
====================================== */

function addReport() {

    const title = document.getElementById("reportTitle").value;
    const type = document.getElementById("reportType").value;
    const severity = document.getElementById("reportSeverity").value;
    const description = document.getElementById("reportDescription").value;
    const pdfFile = document.getElementById("reportPDF").files[0];

    if (
        title === "" ||
        type === "" ||
        description === "" ||
        !pdfFile
    ) {
        alert("Please fill all fields and upload PDF");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {

        let reports =
        JSON.parse(localStorage.getItem("reports")) || [];

        reports.push({

            id: Date.now(),

            title: title,

            type: type,

            severity: severity,

            description: description,

            pdf: e.target.result,

            fileName: pdfFile.name,

            date: new Date().toLocaleDateString()

        });

        localStorage.setItem(
            "reports",
            JSON.stringify(reports)
        );

        alert("Report Published Successfully");

        document.getElementById("reportTitle").value = "";
        document.getElementById("reportType").value = "";
        document.getElementById("reportDescription").value = "";
        document.getElementById("reportPDF").value = "";

        loadReports();

    };

    reader.readAsDataURL(pdfFile);

}

function loadReports() {

    const reports =
    JSON.parse(localStorage.getItem("reports")) || [];

    const reportList =
    document.getElementById("reportList");

    if (!reportList) return;

    reportList.innerHTML = "";

    reports.reverse().forEach((report) => {

        reportList.innerHTML += `

        <div class="dash-card">

            <h2>${report.title}</h2>

            <p>${report.type}</p>

            <p>Severity: ${report.severity}</p>

            <p>${report.description}</p>

            <small>${report.date}</small>

            <br><br>

            <button onclick="deleteReport(${report.id})">
                Delete
            </button>

        </div>

        `;

    });

}

function deleteReport(id) {

    let reports =
    JSON.parse(localStorage.getItem("reports")) || [];

    reports =
    reports.filter(
        report => report.id !== id
    );

    localStorage.setItem(
        "reports",
        JSON.stringify(reports)
    );

    loadReports();

}