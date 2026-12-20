import "./styles/Career.css";

const roles = [
  {
    title: "IT Lead",
    company: "Star Reach Integrate Service",
    year: "2018",
    summary:
      "Led ICT upgrades, managed website updates, and handled hardware, software, and network support.",
  },
  {
    title: "IT Support Officer",
    company: "Nigerian Breweries",
    year: "2021",
    summary:
      "Supported staff systems, maintained the company website, and kept internal networks running reliably.",
  },
  {
    title: "ICT Support / UI/UX Designer",
    company: "SRM Solutions",
    year: "2022",
    summary:
      "Designed company profiles and digital interfaces while supporting ICT upgrades and troubleshooting.",
  },
  {
    title: "Mobile Frontend Engineer",
    company: "Afretrade",
    year: "2023",
    summary:
      "Built mobile-first e-commerce interfaces, integrated APIs, and helped lift mobile sales by 25%.",
  },
  {
    title: "Software Engineer",
    company: "EduTech",
    year: "2024",
    summary:
      "Built a mobile-first education platform with API integration, payments, and student and teacher interfaces.",
  },
  {
    title: "Android Developer",
    company: "Blue Matrix Tech",
    year: "NOW",
    summary:
      "Developing Android apps in Kotlin and Java, integrating REST APIs, and improving performance and reliability.",
  },
];

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {roles.map((role) => (
            <div className="career-info-box" key={role.company}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{role.title}</h4>
                  <h5>{role.company}</h5>
                </div>
                <h3>{role.year}</h3>
              </div>
              <p>{role.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
