import { useEffect, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import schneider from "../assets/schneider.svg";
import bosch from "../assets/bosch.png";
import hawfinch from "../assets/hawfinch.png";
import teal from "../assets/TEAL.png";
import abb from "../assets/ABB.png";
import wendt from "../assets/wendt.jpg";

export default function Projects(props) {

    const [show, setShow] = useState(false);
    const [pick, setPick] = useState({});
    const [type, setType] = useState("");
    const [disableNxt, setDisableNxt] = useState(false);
    const [disablePrev, setDisablePrev] = useState(false);

    const onSelect = (t, e) => {
        setShow(true);
        setPick(e);
        setType(t);
    }

    const close = () => {
        setShow(false);
        setPick({});
        setType("");
        setDisableNxt(false);
        setDisablePrev(false);
    }

    const internalProj = [
        {
            logo: hawfinch,
            title: "Energy Monitoring System",
            client: "Hawfinch Technologies Private Limited",
            objective: "An industrial application designed to monitor and track real-time energy consumption of machines and equipment. It collects energy data and displays parameters such as voltage, current, power, and energy consumption through dashboards and reports, helping industries analyze and optimize energy usage.",
            responsibility: "Developed responsive user interfaces and interactive dashboards using React.js and Next.js. Integrated REST APIs and WebSocket communication for real-time energy data updates, implemented state management using Redux, and developed desktop application functionality using Electron.js.",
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
            logo: hawfinch,
            title: "Overall Equipment Effectiveness (OEE)",
            client: "Hawfinch Technologies Private Limited",
            objective: "An industrial monitoring application designed to track machine performance and production efficiency in real time. It monitors machine status, production count, downtime, and quality data to calculate OEE based on Availability, Performance, and Quality.",
            responsibility: "Developed responsive dashboards and machine monitoring interfaces using React.js and Next.js. Integrated REST APIs and WebSocket communication to display real-time machine status, production counts, and downtime information. Implemented Redux for centralized state management and created interactive data visualization components.",
            techs: [
                "React.js",
                "Next.js",
                "Redux",
                "Bootstrap",
                "API Client",
                "WebSocket"
            ]
        },
        {
            logo: hawfinch,
            title: "Human Resource Management System",
            client: "Hawfinch Technologies Private Limited",
            objective: "A web-based application developed to manage and streamline employee-related activities within an organization. It provides features for employee management, attendance tracking, leave management, and employee information, helping simplify daily HR operations.",
            responsibility: "Developed responsive and reusable UI components using React.js and Tailwind CSS. Integrated REST APIs to manage employee information, attendance, and leave-related operations. Implemented Redux for application state management and WebSocket communication for real-time data updates.",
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

    const clientProj = [{
        logo: abb,
        client: "ABB",
        title: "EMAX 6.2 Production Line",
        objective: "This project is developed for monitoring and managing the ACB production process. The system tracks production activities, process status, and visualize real-time production information. In this my responsibilities was  Responsive interface development, API integration, WebSocket communication, and real-time data updates. The application helps operators and management monitor production activities efficiently.",
        responsibility: "I worked on frontend and backend development, API integration, WebSocket communication, and real-time data updates. The application helps operators and management monitor production activities efficiently.",
        techs: [
            "React.js",
            "Next.js",
            "Redux",
            "Bootstrap",
            "Electron.js",
            "WebSocket"
        ]
    }, {
        logo: schneider,
        client: "Schneider",
        title: "LC1E Production Line",
        objective: "A desktop-based industrial application developed to support and monitor the MCB breaker assembly process across multiple production stations. The application manages production activities at the Test Bench Station, Laser Marking Station, and Packing Station, ensuring smooth workflow, production tracking, and data management.",
        responsibility: "My responsibility was completely focused on software development, including UI development, application logic, database integration, and implementing production workflows using C# and WPF.",
        techs: [
            "C#",
            "WPF",
            "XAML",
            "MSSQL",
            "Microsoft Access"
        ]
    }, {
        logo: bosch,
        client: "Bosch",
        title: "Smart Operator Assistant System",
        objective: "This project is designed for automated vision inspection in production lines. The system compares the captured images against pre-trained reference images to identify whether the produced part is OK or NOK. In this my responsibility was developing the application interface, integrating backend APIs, handling communication between the vision system and application, and displaying inspection results to operators.",
        responsibility: "My responsibility was developing the application interface, integrating backend APIs, handling communication between the vision system and application, and displaying inspection results to operators.",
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
    }, {
        logo: teal,
        client: "Titan Engineering Automation Limited (TEAL)",
        title: "Condition-Based Monitoring",
        objective: " This project focuses on monitoring industrial equipment conditions by collecting more than 700 sensor parameters. These parameters are used to understand equipment operating conditions and identify abnormal variations. In this My responsibility involved developing the monitoring dashboard, integrating backend services, handling sensor data, and displaying real-time parameter values for monitoring and analysis",
        responsibility: "My responsibility involved developing the monitoring dashboard, integrating backend services, handling sensor data, and displaying real-time parameter values for monitoring and analysis.",
        techs: [
            "React.js",
            "Bootstrap",
            "API Client",
            "Excel Generation",
            "PDF Generation"
        ]
    }, {
        logo: teal,
        client: "Titan Engineering Automation Limited (TEAL)",
        title: "Latch Relay HV Testing and Side Printing",
        objective: "This project is related to latch relay manufacturing. It involves high-voltage testing and side-printing operations as part of the production process. The application helps manage and monitor these activities, capture testing results, and maintain production-related information.",
        responsibility: "My contribution involved application development, UI implementation, backend integration, and handling production process data",
        techs: [
            "Node.js",
            "Express.js",
            "MSSQL",
            "Prisma ORM",
            "Redis",
            "React.js",
            "Bootstrap",
            "API Client"
        ]
    }, {
        logo: wendt,
        client: "Wendt India",
        title: "Fire Alert System",
        objective: " This project is developed to monitor fire alarm conditions across different locations within an industrial facility. In this handled MQTT communication to receive alarm information from connected edge devices from fire alarm panels. The application displays real-time fire alarm information using visual mapping. My responsibility included developing the application interfaces, MQTT integration, real-time communication, and visual mapping.",
        responsibility: "My responsibility included developing the frontend and backend, MQTT integration, real-time communication, and implementing the visual mapping functionality.",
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
    ]

    const next = (title) => {
        const c = ((type === "client" ? clientProj : internalProj)?.findIndex((x, i) => x?.title === title) + 1);
        setPick(
            (type === "client" ? clientProj : internalProj)?.[c]
        );
    }

    const previous = (title) => {
        const c = ((type === "client" ? clientProj : internalProj)?.findIndex((x, i) => x?.title === title) - 1);
        setPick(
            (type === "client" ? clientProj : internalProj)?.[(c)]
        )
    }

    useEffect(() => {
        const data = (type === "client" ? clientProj : internalProj);
        const index = data?.findIndex((x, i) => x?.title === pick?.title);
        if (index === 0) {
            setDisablePrev(true);
            setDisableNxt(false);
        } else if ((data?.length - 1) === index) {
            setDisablePrev(false);
            setDisableNxt(true);
        } else {
            setDisablePrev(false);
            setDisableNxt(false);
        }

    }, [JSON?.stringify(pick)])

    return (
        <div className="container py-3">
            <p className="m-0 f-middle mb-3 fw-semibold">PROJECT HIGHLIGHTS</p>
            <h1 className="m-0 f-dark mb-3 fw-semibold">Client Projects</h1>
            <div className="w-100 row mx-0">
                {
                    clientProj?.map((e, i) => {
                        return (
                            <div className="col-md-4 px-2 py-2" key={i}>
                                <div className="w-100 m-0 border px-3 py-3 rounded-2 project-card" onClick={() => onSelect("client", e)} style={{ minHeight: "16rem" }}>
                                    <p className="m-0 f-middle fs-6 mb-1 fw-bold text-uppercase">{e?.client}</p>
                                    <p className="m-0 f-std fs-5 mb-3 fw-semibold">{e?.title}</p>
                                    <p className="m-0 f-dark mb-1 fw-semibold">Technology Used</p>
                                    {
                                        e?.techs?.map((t, tI) => {
                                            return (
                                                <span key={tI} className="badge badge-bg rounded fw-semibold f-std me-2 my-2 py-2">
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
            <div className="w-100 row mx-0">
                {
                    internalProj?.map((e, i) => {
                        return (
                            <div className="col-md-4 px-2 py-2" key={i}>
                                <div className="w-100 border px-3 py-3 rounded-2 project-card" onClick={() => onSelect("internal", e)} style={{ minHeight: "13rem" }}>
                                    <p className="m-0 f-std fs-5 mb-3 fw-semibold">{e?.title}</p>
                                    <p className="m-0 f-dark mb-1 fw-semibold">Technology Used</p>
                                    {
                                        e?.techs?.map((t, tI) => {
                                            return (
                                                <span key={tI} className="badge badge-bg rounded f-std me-2 my-2 fw-semibold py-2">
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
            <Modal show={show} fullscreen={true} onHide={close}>
                <Modal.Header closeButton className='shadow'>
                    <Modal.Title className='text-capitalize'>{type} Project Description</Modal.Title>
                </Modal.Header>
                <Modal.Body className='' style={{ backgroundColor: "#ffffff" }}>
                    <div className="container">
                        <p className='m-0 my-3 fs-6 fw-semibold f-middle'>CLIENT</p>
                        <img src={pick?.logo} alt={pick?.client} className='my-3' style={{ height: "calc(4em + 1vmin)" }} />
                        {/* <p className='m-0 my-3 fs-2 fw-semibold f-dark text-uppercase'>{pick?.client}</p> */}
                        <p className='m-0 my-3 fs-6 fw-semibold f-middle'>PROJECT</p>
                        <h2 className='m-0 my-3 fw-semibold f-dark'>{pick?.title}</h2>
                        <p className='m-0 my-3 fs-5 f-std'>{pick?.objective}</p>
                        <p className='m-0 my-3 fs-6 fw-semibold f-middle'>MY ROLE</p>
                        <p className='m-0 my-3 fs-5 f-std'>{pick?.responsibility}</p>
                        <p className='m-0 my-3 fs-6 fw-semibold f-middle'>TECHNOLOGY USED</p>
                        <div className="d-flex flex-wrap">
                            {
                                pick?.techs?.map((e, i) => {
                                    return (
                                        <span key={i} className="badge badge-bg rounded f-std me-2 my-2 fw-semibold fs-6 py-2">
                                            {e}
                                        </span>
                                    )
                                })
                            }
                        </div>
                        <div className='d-flex justify-content-end mt-5 border-top pt-3'>
                            <button className="btn btn-bg ms-2 px-2" disabled={disablePrev} onClick={() => previous(pick?.title)}>Previous</button>
                            <button className="btn btn-bg ms-2 px-2" disabled={disableNxt} onClick={() => next(pick?.title)}>Next</button>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>
        </div>
    )
}