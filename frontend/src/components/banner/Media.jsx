import React from 'react'
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaReact } from "react-icons/fa";
import { SiTailwindcss, SiFigma, SiNextdotjs } from "react-icons/si";
import { Link } from 'react-router-dom';
const Media = (props) => {
  return (
    <div className="flex flex-col xl:flex-row gap-6 lgl:gap-0 justify-between">
      <div>
        <h2 className="text-base uppercase font-titleFont mb-4">
          Trouvez-moi sur
        </h2>
        <div className="flex gap-4">
          <Link to={props.profile.facebook} className="bannerIcon facebook-icon">
            <FaFacebookF />
          </Link>

          <Link to={props.profile.twitter} className="bannerIcon twitter-icon">
            <FaLinkedinIn />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Media