import { MdWork } from "react-icons/md";

export default function Experience(props) {

    const list = [
        {
            company: "Hawfinch Technologies Private Limited",
            duration: "December 2021 – Present",
            role: "Frontend Developer | Industrial SCADA & IIoT Application Developer",
            location: "Hosur, Tamil Nadu, India",
            highlights: [
                "Developed and maintained frontend applications for industrial automation and IIoT clients.",
                "Built responsive frontends using React.js, Next.js, Redux, and Bootstrap with MVC architecture and view model patterns.",
                "REST API integrations using Node.js and Express.js with MySQL, MSSQL, PostgreSQL, and Redis.",
                "Implemented real-time communication using WebSocket (Socket.IO) and MQTT for data ingestion and transactions.",
                "Developed desktop applications using C#, WPF, XAML, and Electron.js.",
                "Real-time data acquisition.",
                "Engineered interactive dashboards, canvas-based interfaces with ROI support, graph visualizations, and Excel and PDF reports."
            ]
        }
    ]

    return (
        <div className="container py-3 mb-3">
            <p className="m-0 f-middle mb-3 fw-semibold">PROFESSIONAL EXPERIENCE</p>
            <h1 className="m-0 f-dark mb-3 fw-semibold">Experience</h1>
            {
                list?.map((e, i) => {
                    return (
                        <div className="border rounded-2 w-100 px-4 py-3 mb-3" key={i}>
                            <div className="w-100 align-items-center d-flex flex-wrap">
                                <h3 className="m-0 f-dark mb-3 fw-semibold mt-2 me-auto d-flex align-items-center"><MdWork className="me-1 fs-3 p-0 m-0" />{e?.company}</h3>
                                <p className="m-0 fs-5 f-middle mb-3 fw-semibold">{e?.duration}</p>
                            </div>
                            <h5 className="m-0 f-std mb-2">{e?.role}</h5>
                            <h6 className="m-0 f-std mb-4">{e?.location}</h6>
                            <ul>
                                {
                                    e?.highlights?.map((p, pI) => {
                                        return (
                                            <li key={pI} className="fs-6">{p}</li>
                                        )
                                    })
                                }
                            </ul>
                        </div>
                    )
                })
            }
        </div>
    )
}