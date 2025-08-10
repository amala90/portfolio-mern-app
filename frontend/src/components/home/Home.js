import Banner from "../banner/Banner";
import Contact from "../contact/Contact";
import Features from "../features/Features";
import Footer from "../footer/Footer";
import FooterBottom from "../footer/FooterBottom";
import Projects from "../projects/Projects";
import Resume from "../resume/Resume";
import Testimonial from "../tesimonial/Testimonial";

export default function Home() {

    return (
        <div>
            <Banner />
            <Features />
            <Projects />
            <Resume />
            <Testimonial />
            <Contact />
            <Footer />
            <FooterBottom />
        </div>
    )
}