import React from "react";

function Team() {
  const teamMembers = [
    { img: "/img/team/team-1.jpg", name: "Athart Rachel" },
    { img: "/img/team/team-2.jpg", name: "Athart Rachel" },
    { img: "/img/team/team-3.jpg", name: "Athart Rachel" },
    { img: "/img/team/team-4.jpg", name: "Athart Rachel" },
    { img: "/img/team/team-5.jpg", name: "Athart Rachel" },
    { img: "/img/team/team-6.jpg", name: "Athart Rachel" },
  ];

  return (
    <>
      <section
        className="breadcrumb-section"
        style={{
          backgroundImage: "url('/img/breadcrumb-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="breadcrumb-text">
                <h2>Our Team</h2>
                <div className="bt-option">
                  <a href="/">Home</a>
                  <span>Our team</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="team-section team-page spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="team-title">
                <div className="section-title">
                  <span>Our Team</span>
                  <h2>TRAIN WITH EXPERTS</h2>
                </div>
                <a href="/" className="primary-btn btn-normal appoinment-btn">
                  appointment
                </a>
              </div>
            </div>
          </div>

          <div className="row">
            {teamMembers.map((member, index) => (
              <div key={index} className="col-lg-4 col-sm-6 mb-4">
                <div
                  className="ts-item"
                  style={{
                    backgroundImage: `url('${member.img}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minHeight: "350px",
                  }}
                >
                  <div className="ts_text">
                    <h4>{member.name}</h4>
                    <span>Gym Trainer</span>
                    <div className="tt_social">
                      <a href="/"><i className="fa fa-facebook" /></a>
                      <a href="/"><i className="fa fa-twitter" /></a>
                      <a href="/"><i className="fa fa-youtube-play" /></a>
                      <a href="/"><i className="fa fa-instagram" /></a>
                      <a href="/"><i className="fa fa-envelope-o" /></a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Team;