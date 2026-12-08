import { GiGraduateCap } from "react-icons/gi";
import { FaAward } from "react-icons/fa";

export default function Achievements(props) {
    return (
        <div className="container py-3">
            <p className="m-0 f-middle mb-3 fw-semibold">EDUCATION</p>
            <h1 className="m-0 f-dark mb-3 fw-semibold">Education</h1>
            <div className="w-100 border rounded px-3">
                <h4 className="m-0 f-dark mb-3 fw-semibold mt-4 me-auto d-flex align-items-center"><GiGraduateCap className="me-2 fs-1" /> B.Sc Computer Science</h4>
                <h5 className="m-0 f-std mb-3 fw-normal">A.V.V.M. Sri Pushpam College</h5>
                <h5 className="m-0 f-middle mb-4 fw-semibold">Completed 2020</h5>
            </div>
            <p className="m-0 f-middle mb-3 mt-5 fw-semibold">AWARDS & RECOGNITION</p>
            <h1 className="m-0 f-dark mb-3 fw-semibold">Awards</h1>
            <h4 className="m-0 f-dark mb-3 fw-semibold mt-4 me-auto">
                <FaAward className="me-1" /> Customer Hero
            </h4>
            <h4 className="m-0 f-middle mb-3 fw-semibold mt-4 me-auto">
                2026
            </h4>
            <p className="m-0 fs-6 fw-semibold my-2">
                Recognition received at Hawfinch Technologies Private Limited.
            </p>
            <p className="m-0 fs-6">
                Recognized for outstanding client support, proactive problem-solving, and commitment to
                delivering an exceptional client experience.
            </p>
            <h4 className="m-0 f-dark mb-3 fw-semibold mt-4 me-auto">
                <FaAward className="me-1" /> Client Satisfaction Excellence
            </h4>
            <h4 className="m-0 f-middle mb-3 fw-semibold mt-4 me-auto">
                2023
            </h4>
            <p className="m-0 fs-6 fw-semibold my-2">
                Recognition received at Hawfinch Technologies Private Limited.
            </p>
            <p className="m-0 fs-6 mb-5">
                Recognized for exceeding client expectations through timely delivery, effective
                communication, and successful issue resolution.
            </p>
        </div>
    )
}