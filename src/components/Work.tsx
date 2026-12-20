import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "TrailWren",
    category: "Co-founder · AI SOP Platform",
    tools: "Product, Full-Stack, UI/UX, AI Workflows",
    image: "/images/trailwren.png",
    link: "https://www.trailwren.com",
    alt: "TrailWren website",
  },
  {
    title: "West Country Tires",
    category: "Business Website",
    tools: "Next.js, Booking, SEO, Responsive UI",
    image: "/images/westcountrytires.png",
    link: "https://westcountrytires.com",
    alt: "West Country Tires website",
  },
  {
    title: "Praestantia Ltd",
    category: "Corporate Platform",
    tools: "React, Next.js, UI/UX, CMS",
    image: "/images/praestantia.png",
    link: "https://www.praestantialtd.com",
    alt: "Praestantia Projects Ltd website",
  },
  {
    title: "PremPlus",
    category: "Energy Company Site",
    tools: "React, Next.js, Content, Design",
    image: "/images/premplus.png",
    link: "https://premplus.com.ng",
    alt: "PremPlus website",
  },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.link}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.alt}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
