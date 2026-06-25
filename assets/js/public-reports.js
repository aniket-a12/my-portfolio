 /* ======================================
   PUBLIC REPORTS LOADER
====================================== */

function showReports() {

    const reports =
    JSON.parse(localStorage.getItem("reports")) || [];

    const container =
    document.getElementById("publicReports");

    if (!container) return;

    container.innerHTML = "";

    if (reports.length === 0) {

        container.innerHTML = `
        <div class="card">
            <h2>No Reports Available</h2>
            <p>Upload reports from admin panel.</p>
        </div>
        `;

        return;
    }

    reports.reverse().forEach((report) => {

        const severityClass =
        report.severity.toLowerCase();

        container.innerHTML += `
        <div class="card report-card">

            <div class="report-type">
                ${report.type}
            </div>

            <h2>
                ${report.title}
            </h2>

            <p>
                ${report.description}
            </p>

            <div class="severity ${severityClass}">
                ${report.severity}
            </div>

            <div class="blog-meta">
                ${report.date}
            </div>

            <div class="report-buttons">

                <button onclick="viewPDF('${report.pdf}')">
                    View PDF
                </button>

                <button onclick="downloadPDF('${report.pdf}','${report.fileName}')">
                    Download
                </button>

            </div>

        </div>
        `;

    });

}

function viewPDF(pdfData){

    const win =
    window.open();

    win.document.write(`

    <iframe
    src="${pdfData}"
    width="100%"
    height="100%"
    style="
    position:fixed;
    top:0;
    left:0;
    width:100%;
    height:100%;
    border:none;
    ">
    </iframe>

    `);

}

function downloadPDF(pdfData, fileName) {

    const link =
    document.createElement("a");

    link.href = pdfData;

    link.download =
    fileName || "report.pdf";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

}

document.addEventListener(
    "DOMContentLoaded",
    showReports
);