import React from "react";
import Title from "../layouts/Title";
import Card from "./Card";
const Features = (props) => {
  return (
    <section
      id="features"
      className="w-full py-20 border-b-[1px] border-b-black"
    >
      <Title title="Spécialités" des="Ce que je fais" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-20">
        {props.profile.specialities.map((item, index) => (
          <Card item={item} key={'speciality-' + index} />
        ))}
      </div>
    </section>
  );
};

export default Features;
