import React from 'react'
import Title from '../layouts/Title'
import { projectOne, projectTwo, projectThree } from "../../assets/index";
import ProjectsCard from './ProjectsCard';

const Projects = (props) => {
  return (
    <section
      id="projects"
      className="w-full py-20 border-b-[1px] border-b-black"
    >
      <div className="flex justify-center items-center text-center">
        <Title
          title="VISITEZ MON PORTEFEUILLE ET CONSERVEZ VOS COMMENTAIRES"
          des="Mes Projets"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-14">
        {props.profile.projects.map((item, index) => (
          <ProjectsCard
            title={item.title}
            des={item.description}
            github={item.github}
            website={item.website}
            src={projectTwo}
            key={'project-' + index}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects