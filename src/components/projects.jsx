export default function Projects(props) {

    const internalProj = [
        {
            title: "Energy Monitoring System",
            techs: [
                "React.js",
                "Next.js",
                "Redux",
                "Bootstrap",
                "API Client",
                "Electron.js",
                "WebSocket"
            ]
        },
        {
            title: "Overall Equipment Effectiveness (OEE)",
            techs: [
                "React.js",
                "Next.js",
                "Redux",
                "Bootstrap",
                "API Client",
                "WebSocket"
            ]
        }
        ,
        {
            title: "Human Resource Management System",
            techs: [
                "React.js",
                "Tailwind CSS",
                "Redux",
                "Bootstrap",
                "API Client",
                "WebSocket"
            ]
        }
    ]

    const clientProj = {
        "1. ABB": {
            title: "EMAX 6.2 Production Line",
            techs: [
                "React.js",
                "Next.js",
                "Redux",
                "Bootstrap",
                "Electron.js",
                "WebSocket"
            ]
        },
        "2. SCHNEIDER": {
            title: "LC1E Production Line",
            techs: [
                "C#",
                "WPF",
                "XAML",
                "MSSQL",
                "Microsoft Access"
            ]
        },
        "3. BOSCH": {
            title: "Smart Operator Assistant System",
            techs: [
                "React.js",
                "Next.js",
                "Redux",
                "Bootstrap",
                "Electron.js",
                "API Client",
                "WebSocket",
                "ROI"
            ]
        },
        "4. Titan (TEAL)": {
            title: "Condition-Based Monitoring",
            techs: [
                "React.js",
                "Bootstrap",
                "API Client",
                "Excel Generation",
                "PDF Generation"
            ]
        },
        "5. Titan (TEAL)": {
            title: "Latch Relay HV Testing and Side Printing",
            techs: [
                "Node.js",
                "Express.js",
                "MSSQL",
                "Prisma ORM",
                "Redis",
                "React.js",
                "Bootstrap",
                "API Client",
                "Excel Generation",
                "PDF Generation"
            ]
        },
        "6. WENDT INDIA": {
            title: "Fire Alert System",
            techs: [
                "Node.js",
                "Express.js",
                "MySQL",
                "Redis",
                "React.js",
                "Redux",
                "Bootstrap",
                "Electron.js",
                "MQTT",
                "GSM Alert Notifications"
            ]
        }
    }

    return (
        <div className="container py-3">
            <p className="m-0 f-middle mb-3 fw-semibold">PROJECT HIGHLIGHTS</p>
            <h1 className="m-0 f-dark mb-3 fw-semibold">Client Projects</h1>
            <div className="w-100 row">
                {
                    Object?.keys(clientProj)?.map((e, i) => {
                        return (
                            <div className="col-md-6 px-2 py-2" key={i}>
                                <div className="w-100 border px-3 py-3 rounded-2" style={{ minHeight: "16rem" }}>
                                    <p className="m-0 f-middle fs-5 mb-1 fw-bold">{e}</p>
                                    <p className="m-0 f-std fs-4 mb-3 fw-semibold">{clientProj?.[e]?.title}</p>
                                    <p className="m-0 f-dark mb-1 fw-semibold">Technology Used</p>
                                    {
                                        clientProj?.[e]?.techs?.map((t, tI) => {
                                            return (
                                                <span key={tI} className="badge badge-bg rounded fw-semibold f-std me-2 my-2 fs-6 py-2">
                                                    {t}
                                                </span>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                        )
                    })
                }
            </div>
            <h3 className="m-0 f-dark mb-3 mt-5 fw-semibold">Internal Projects</h3>
            <div className="w-100 row">
                {
                    internalProj?.map((e, i) => {
                        return (
                            <div className="col-md-6 px-2 py-2" key={i}>
                                <div className="w-100 border px-3 py-3 rounded-2" style={{ minHeight: "13rem" }}>
                                    <p className="m-0 f-std fs-4 mb-3 fw-semibold">{e?.title}</p>
                                    <p className="m-0 f-dark mb-1 fw-semibold">Technology Used</p>
                                    {
                                        e?.techs?.map((t, tI) => {
                                            return (
                                                <span key={tI} className="badge badge-bg rounded f-std me-2 my-2 fw-semibold fs-6 py-2">
                                                    {t}
                                                </span>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                        )
                    })
                }
            </div>

        </div>
    )
}