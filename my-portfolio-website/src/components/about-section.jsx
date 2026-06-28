// import { useEffect, useState, useRef } from "react";
import { Reveal } from "../hooks/reveal";
import { Palette, Code, Camera, Award } from "lucide-react";
import "./about-section.css";

const skills = [
  {
    icon: Palette,
    title: "Graphic Design",
    description:
      "Creating compelling visual identities, logos, and brand materials that resonate with your audience.",
  },
  {
    icon: Code,
    title: "Web Design",
    description:
      "Designing modern, responsive websites that combine aesthetics with user experience.",
  },
  {
    icon: Camera,
    title: "Photography",
    description:
      "Capturing moments and creating visual stories that complement design projects.",
  },
  {
    icon: Award,
    title: "Brand Strategy",
    description:
      "Developing comprehensive brand strategies that position your business for success.",
  },
];

export function AboutSession({ aboutRef }) {
  return (
    <section className="about-section" ref={aboutRef}>
      <Reveal animation="animate-slide-up" threshold={0.15}>
        <div
          // ref={refE}
          className={`about-h-content `}
        >
          <h1>
            About <span>ME</span>
          </h1>
          <p>
            With a passion for visual storytelling and years of experience in
            the design industry, I specialize in creating impactful designs that
            drive results. From concept to completion, I work closely with
            clients to bring their vision to life through innovative and
            professional design solutions.
          </p>
        </div>
      </Reveal>

      <div
        // ref={refE}
        className={`grid-card-container `}
      >
        {skills.map((skill, i) => {
          const Icon = skill?.icon;
          return (
            <Reveal
              animation="animate-scale-in"
              threshold={0.08}
              delay={`${i * 0.1}s`}
              key={i}
            >
              <div className={`card card-blur`}>
                <div className="card-icon-container ">
                  {Icon && <Icon className="card-icon" />}
                </div>
                <h2>{skill?.title ?? "No Title"}</h2>
                <p>{skill?.description ?? "No description available."}</p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal animation="animate-fade-in" threshold={0.07}>
        <div
          // ref={refE}
          className={`stat-container `}
        >
          <div className="stat">
            <h1>50+</h1>
            <p>Projects Completed</p>
          </div>

          <div className="stat">
            <h1>30+</h1>
            <p>Happy Clients</p>
          </div>

          <div className="stat">
            <h1>5+</h1>
            <p>Years Experience</p>
          </div>

          <div className="stat">
            <h1>100%</h1>
            <p>Satisfaction Rate</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
