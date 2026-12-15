import { MdEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa6";
import { FaPhoneSquareAlt } from "react-icons/fa";

export default function Contact(props) {
    return (
        <div className="container py-5">
            <p className="m-0 f-light mb-3 mt-3 fw-semibold">GET IN TOUCH</p>
            <h1 className="m-0 text-light mb-3 fw-semibold">Contact</h1>
            <div className="d-flex flex-wrap pb-3">
                <a className="m-0 f-light fs-5 me-4 mt-2 contact-link" href="mailto:balasabari.ss74@gmail.com">
                    <MdEmail className="me-2 fs-3" />balasabari.ss74@gmail.com
                </a>
                <a className="m-0 f-light fs-5 me-4 mt-2 contact-link" href="tel:+919597907369">
                    <FaPhoneSquareAlt className="me-2 fs-4" />+91 9597907369
                </a>
                <a href="https://linkedin.com/in/bala-sabarish-71239b215" target="blank" className="m-0 fs-5 f-light mt-2 contact-link">
                    <FaLinkedin className="me-2 fs-4" />linkedin.com/in/bala-sabarish-71239b215
                </a>
            </div>
            <p className="fs-5 text-light m-0 mt-4 mb-5">I hereby declare that the information furnished above is true and correct to the best of my knowledge.</p>
        </div>
    )
}