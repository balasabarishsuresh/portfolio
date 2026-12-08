import { MdWork } from "react-icons/md";

export default function Experience(props) {

    const points = [
        "Developed and maintained frontend applications for industrial automation and IIoT clients.",
        "Built responsive frontends using React.js, Next.js, Redux, and Bootstrap with MVC architecture and view model patterns.",
        "REST API integrations using Node.js and Express.js with MySQL, MSSQL, PostgreSQL, and Redis.",
        "Implemented real-time communication using WebSocket (Socket.IO) and MQTT for data ingestion and transactions.",
        "Developed desktop applications using C#, WPF, XAML, and Electron.js.",
        "Real-time data acquisition.",
        "Engineered interactive dashboards, canvas-based interfaces with ROI support, graph visualizations, and Excel and PDF reports."
    ]

    return (
        <div className="container py-3 mb-3">
            <p className="m-0 f-middle mb-3 fw-semibold">PROFESSIONAL EXPERIENCE</p>
            <h1 className="m-0 f-dark mb-3 fw-semibold">Experience</h1>
            <div className="border rounded-2 w-100 px-4 py-3">
                <div className="w-100 align-items-center d-flex flex-wrap">
                    <h3 className="m-0 f-dark mb-3 fw-semibold mt-2 me-auto d-flex align-items-center"><MdWork className="me-1 fs-3 p-0 m-0"/>Hawfinch Technologies Private Limited</h3>
                    <p className="m-0 fs-5 f-middle mb-3 fw-semibold">December 2021 – Present</p>
                </div>
                <h5 className="m-0 f-std mb-4">Frontend Developer | Industrial Automation & IIoT Engineer · Tamil Nadu, India</h5>
                <ul>
                    {
                        points?.map((p, pI) => {
                            return (
                                <li key={pI} className="fs-6">{p}</li>
                            )
                        })
                    }
                </ul>
            </div>
        </div>
    )
}