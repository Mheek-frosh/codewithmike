import "./styles/Career.css";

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
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer</h4>
                <h5>Starreach Integrated Service</h5>
              </div>
              <h3>2018</h3>
            </div>
            <p>
              Successfully developed and maintained responsive web applications,
              ensuring high performance and a seamless user experience across
              all devices.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Graphics & UI Designer</h4>
                <h5>Secured Records Management Solution</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Crafted compelling visual identities and intuitive user interfaces
              that enhanced user engagement and streamlined digital interactions
              for high-security platforms.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Mobile Developer</h4>
                <h5>Afretrade Data Tech</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently leading the development of robust, cross-platform mobile
              applications, focusing on scalability, performance, and
              cutting-edge user experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
