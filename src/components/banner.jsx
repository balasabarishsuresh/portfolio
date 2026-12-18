export default function Banner(props) {
    return (
        <div className="container py-5">
            <p className="f-light fs-6 fw-semibold m-0">TAMIL NADU, INDIA</p>
            <h1 className="fw-bold text-light mt-2 mb-3" style={{ fontSize: "calc(3.5em + 1vmin)" }}>Bala Sabarish.S</h1>
            <h5 className="fs-3 f-light fw-semibold m-0 mb-3">Frontend Developer | Industrial SCADA & IIoT Application Developer</h5>
            <p className="fs-4 text-light m-0 mt-4 mb-5">Frontend Developer and Industrial SCADA & IIoT Application Developer with 5 years of experience building applications for industrial production lines and monitoring systems.</p>
            <div className="d-flex">
                <a href="#projects" className="btn btn-md btn-bg mx-1 fw-semibold">
                    View Projects
                </a>
                <a href="#contact" className="btn btn-md btn-outline mx-1 fw-semibold outline-btn">
                    Contact Me
                </a>
            </div>
        </div>
    )
}