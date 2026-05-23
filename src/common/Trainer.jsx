import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

// ❌ import Trainer remove kari didhu

const teamMembers = [
  { image: "/img/team/team-1.jpg", name: "Athart Rachel", role: "Gym Trainer" },
  { image: "/img/team/team-2.jpg", name: "Athart Rachel", role: "Gym Trainer" },
  { image: "/img/team/team-3.jpg", name: "Athart Rachel", role: "Gym Trainer" },
  { image: "/img/team/team-4.jpg", name: "Athart Rachel", role: "Gym Trainer" },
  { image: "/img/team/team-5.jpg", name: "Athart Rachel", role: "Gym Trainer" },
  { image: "/img/team/team-6.jpg", name: "Athart Rachel", role: "Gym Trainer" },
];

function Trainer() {
  return (
    <section className="team-section spad">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="team-title">
              <div className="section-title">
                <span>Our Team</span>
                <h2>TRAIN WITH EXPERTS</h2>
              </div>
            </div>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={3}
          spaceBetween={20}
          loop
          autoplay={{ delay: 2500 }}
          pagination={{ clickable: true }}
        >
          {teamMembers.map((member, index) => (
            <SwiperSlide key={index}>
              <div
                className="ts-item"
                style={{ backgroundImage: `url(${member.image})` }}
              >
                <div className="ts_text">
                  <h4>{member.name}</h4>
                  <span>{member.role}</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Trainer;