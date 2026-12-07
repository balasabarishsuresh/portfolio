export default function Skills(props) {

    const skillSets = {
        "Frontend": [
            "React.js", "Next.js", "Redux", "Javascript", "Bootstrap", "Tailwind CSS"
        ],
        "Backend": [
            "Node.js", "Express.js", "Prisma ORM"
        ],
        "Desktop Application Development": [
            "C#", "WPF", "XAML", ".NET", "Electron.js"
        ],
        "Databases": [
            "MySQL", "Microsoft SQL Server (MSSQL)", "Redis", "Microsoft Access"
        ],
        "Communication": [
            "REST APIs", "WebSocket", "MQTT", "TCP/IP"
        ],
        "Tools & Development": [
            "Git", "GitLab", "Docker", "Jest", "Postman", "Figma"
        ],
        "Operating Systems": ["Windows", "Linux"]
    }

    return (
        <div className="container py-3 px-2">
            <p className="m-0 f-middle mb-3 fw-semibold">TECHNICAL SKILLS</p>
            <h1 className="m-0 f-dark mb-5 fw-semibold">Technology Stack</h1>
            {
                Object?.keys(skillSets)?.map((e, i) => {
                    return (
                        <div className="border-top d-flex w-100" key={i}>
                            <div className="d-flex flex-wrap py-4" style={{ width: "35%" }}>
                                <p className="m-0 f-dark fs-6 fw-semibold">{e}</p>
                            </div>
                            <div className="d-flex flex-wrap align-items-center" style={{ width: "65%" }}>
                                {
                                    skillSets?.[e]?.map((s, sI) => {
                                        return (
                                            <span key={sI} className="badge badge-bg rounded f-std me-2 my-2 fs-6 fw-semibold py-2">
                                                {s}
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
    )
}