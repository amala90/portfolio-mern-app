import React from 'react'
import { useTypewriter, Cursor } from "react-simple-typewriter";
import Media from './Media';

const LeftBanner = (props) => {
  const [text] = useTypewriter({
    words: ["Codeur professionnel.", "Développeur FullStack.", "Concepteur d'interface utilisateur."],
    loop: true,
    typeSpeed: 20,
    deleteSpeed: 10,
    delaySpeed: 2000,
  });
  return (
    <div className="w-full lgl:w-1/2 flex flex-col gap-20">
      <div className="flex flex-col gap-5">
        <h4 className=" text-lg font-normal">BIENVENUE DANS MON MONDE</h4>
        <h1 className="text-6xl font-bold text-white">
          <span className="text-designColor capitalize">
            {props.profile.firstname} {props.profile.lastname}
          </span>
        </h1>
        <h2 className="text-4xl font-bold">
          un <span>{text}</span>
          <Cursor
            cursorBlinking="false"
            cursorStyle="|"
            cursorColor="#491f80"
          />
        </h2>
        <h5 className=" text-lg font-normal">
          Numéro Téléphone: {props.profile.phone}
        </h5>
        <h5 className=" text-lg font-normal">Date de naissance: {props.profile.birthday}
        </h5>
        <h5 className=" text-lg font-normal">Adresse: {props.profile.email}</h5>

      </div>
      {/* Media */}
      <Media profile={props.profile} />
    </div>
  );
}

export default LeftBanner