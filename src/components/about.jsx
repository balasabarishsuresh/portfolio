import { MdOutlineFileDownload } from "react-icons/md";
import { useState } from "react";

export default function About(props) {

    const badges = [
        "Frontend Application Development",
        "REST API Integration",
        "Industrial IoT (IIoT) Solutions",
        "Real-Time Data Acquisition",
        "WebSocket & MQTT Communication",
        "Desktop Application Development",
        "Data Visualization & Dashboards",
        "MVC Architecture"
    ];

    const [downloading, setDownloading] = useState(false);

    const handleDownload = async () => {
        const baseUrl = import.meta.env.BASE_URL || "/";
        const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
        const fileName = "Bala_Sabarish_S_Frontend_Developer.pdf";
        const url = `${normalizedBase}${fileName}`;
        setDownloading(true);
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error("Could not download PDF");
            }

            const blob = await response.blob();
            const objectUrl = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = objectUrl;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();

            link.remove();
            URL.revokeObjectURL(objectUrl);
        } finally {
            setDownloading(false);
        }
    };

    return (
        <div className="container py-3">
            <p className="m-0 f-middle mb-3 fw-semibold">PROFESSIONAL SUMMARY</p>
            <h1 className="m-0 f-dark mb-3 fw-semibold">About</h1>
            <p className="m-0 fs-5 f-std">
                Frontend Developer and Industrial SCADA & IIoT Application Developer with 5 years of experience building applications for industrial production lines and monitoring systems.
                Skilled in React.js, Next.js, Node.js, Express.js, C# WPF, and Electron.js, with real-time communication using WebSocket (Socket.IO), MQTT and data visualization.
                Integrates software with industrial systems for clients including ABB, Schneider, Bosch, Titan (TEAL), and WENDT India.
            </p>
            <p className="m-0 f-middle mb-3 fw-semibold mt-5">CORE COMPETENCIES</p>
            <div className="d-flex flex-wrap py-2 w-100 mt-0">
                {
                    badges.map((e, i) => {
                        return (
                            <span key={i} className="badge badge-bg rounded f-std me-2 my-2 fw-semibold fs-6 py-2">
                                {e}
                            </span>
                        )
                    })
                }
            </div>
            <button
                disabled={downloading}
                className="btn btn-md download-btn theme-bg text-light mt-3 d-flex flex-row align-items-center justify-content-center"
                onClick={handleDownload}
                style={{ width: "fit-content" }}
            >
                <MdOutlineFileDownload className="me-1 fs-5" /> {downloading ? "Downloading..." : "Download Resume"}
            </button>
        </div>
    )
}