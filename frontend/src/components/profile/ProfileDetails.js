import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Banner from "../banner/Banner";
import Features from "../features/Features";
import Projects from "../projects/Projects";
import Resume from "../resume/Resume";
import Testimonial from "../tesimonial/Testimonial";
import Contact from "../contact/Contact";
import Footer from "../footer/Footer";
import FooterBottom from "../footer/FooterBottom";

export default function ProfileDetails() {
    const [profile, setProfile] = useState();

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            getProfileById();
        }
    }, []);

    const getProfileById = () => {
        axios.get('http://localhost:5000/api/profiles/' + id)
            .then(res => {
                setProfile(res.data);
            })
            .catch(error => { })
    }
    return (
        <div>
            <br />
            {!profile &&
                <p>
                    Loading profile...
                </p>
            }

            {profile &&
                <div>
                    <Banner profile={profile} />
                    <Features profile={profile} />
                    <Projects profile={profile} />

                    <Resume profile={profile} />
                    <Testimonial />
                    <Contact />
                    <Footer />
                    <FooterBottom />
                </div>
            }
        </div>
    )
}