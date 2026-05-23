import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Trainer from "../common/Trainer";

const heroSlides = [
  {
    image: "/img/hero/hero-1.jpg",
    title: "Be strong",
    subtitle: "Shape your body",
  },
  {
    image: "/img/hero/hero-2.jpg",
    title: "Be consistent",
    subtitle: "Shape your body",
  },
];

const classes = [
  {
    image: "/img/classes/class-1.jpg",
    category: "STRENGTH",
    title: "Weightlifting",
  },
  {
    image: "/img/classes/class-2.jpg",
    category: "Cardio",
    title: "Indoor cycling",
  },
  {
    image: "/img/classes/class-3.jpg",
    category: "STRENGTH",
    title: "Kettlebell power",
  },
  {
    image: "/img/classes/class-4.jpg",
    category: "Cardio",
    title: "Indoor cycling",
  },
  {
    image: "/img/classes/class-5.jpg",
    category: "Training",
    title: "Boxing",
  },
];

const galleryImages = [
  "/img/gallery/gallery-1.jpg",
  "/img/gallery/gallery-2.jpg",
  "/img/gallery/gallery-3.jpg",
  "/img/gallery/gallery-4.jpg",
  "/img/gallery/gallery-5.jpg",
  "/img/gallery/gallery-6.jpg",
];



function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          className="hs-slider"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div
                className="hs-item"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="overlay"></div>

                <div className="container">
                  <div className="row">
                    <div className="col-lg-6 offset-lg-6">
                      <div className="hi-text">
                        <span>{slide.subtitle}</span>
                        <h1>
                          {slide.title} <strong>STRONG</strong> <br />
                          TRAINING HARD
                        </h1>
                        <a href="#contact" className="primary-btn">
                          GET INFO
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Chose Us Section */}
      <section className="choseus-section spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title">
                <span>Why choose us?</span>
                <h2>PUSH YOUR LIMITS FORWARD</h2>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-sm-6">
              <div className="cs-item">
                <span className="flaticon-034-stationary-bike" />
                <h4>Modern equipment</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                  eiusmod tempor incididunt ut dolore facilisis.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6">
              <div className="cs-item">
                <span className="flaticon-033-juice" />
                <h4>Healthy nutrition plan</h4>
                <p>
                  Quis ipsum suspendisse ultrices gravida. Risus commodo viverra
                  maecenas accumsan lacus vel facilisis.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6">
              <div className="cs-item">
                <span className="flaticon-002-dumbell" />
                <h4>Professional training plan</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                  eiusmod tempor incididunt ut dolore facilisis.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6">
              <div className="cs-item">
                <span className="flaticon-014-heart-beat" />
                <h4>Unique to your needs</h4>
                <p>
                  Quis ipsum suspendisse ultrices gravida. Risus commodo viverra
                  maecenas accumsan lacus vel facilisis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Classes Section */}
      <section className="classes-section spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title">
                <span>Our Classes</span>
                <h2>WHAT WE CAN OFFER</h2>
              </div>
            </div>
          </div>

          <div className="row">
            {classes.map((item, index) => (
              <div
                key={index}
                className={
                  index < 3 ? "col-lg-4 col-md-6" : index === 3 ? "col-lg-6 col-md-6" : "col-lg-6"
                }
              >
                <div className="class-item">
                  <div className="ci-pic">
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </div>
                  <div className="ci-text">
                    <span>{item.category}</span>
                    <h5>{item.title}</h5>
                    <a href="/#classes">
                      <i className="fa fa-angle-right" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <section
        className="banner-section set-bg"
        style={{ backgroundImage: "url(/img/banner-bg.jpg)" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="bs-text">
                <h2>registration now to get more deals</h2>
                <div className="bt-tips">Where health, beauty and fitness meet.</div>
                <a href="/#contact" className="primary-btn btn-normal">
                  Appointment
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title">
                <span>Our Plan</span>
                <h2>Choose your pricing plan</h2>
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-8">
              <div className="ps-item">
                <h3>Class drop-in</h3>
                <div className="pi-price">
                  <h2>$ 39.0</h2>
                  <span>SINGLE CLASS</span>
                </div>
                <ul>
                  <li>Free riding</li>
                  <li>Unlimited equipments</li>
                  <li>Personal trainer</li>
                  <li>Weight losing classes</li>
                  <li>Month to mouth</li>
                  <li>No time restriction</li>
                </ul>
                <a href="/#contact" className="primary-btn pricing-btn">
                  Enroll now
                </a>
                <a href="/#pricing" className="thumb-icon">
                  <i className="fa fa-picture-o" />
                </a>
              </div>
            </div>

            <div className="col-lg-4 col-md-8">
              <div className="ps-item">
                <h3>12 Month unlimited</h3>
                <div className="pi-price">
                  <h2>$ 99.0</h2>
                  <span>SINGLE CLASS</span>
                </div>
                <ul>
                  <li>Free riding</li>
                  <li>Unlimited equipments</li>
                  <li>Personal trainer</li>
                  <li>Weight losing classes</li>
                  <li>Month to mouth</li>
                  <li>No time restriction</li>
                </ul>
                <a href="/#contact" className="primary-btn pricing-btn">
                  Enroll now
                </a>
                <a href="/#pricing" className="thumb-icon">
                  <i className="fa fa-picture-o" />
                </a>
              </div>
            </div>

            <div className="col-lg-4 col-md-8">
              <div className="ps-item">
                <h3>6 Month unlimited</h3>
                <div className="pi-price">
                  <h2>$ 59.0</h2>
                  <span>SINGLE CLASS</span>
                </div>
                <ul>
                  <li>Free riding</li>
                  <li>Unlimited equipments</li>
                  <li>Personal trainer</li>
                  <li>Weight losing classes</li>
                  <li>Month to mouth</li>
                  <li>No time restriction</li>
                </ul>
                <a href="/#contact" className="primary-btn pricing-btn">
                  Enroll now
                </a>
                <a href="/#pricing" className="thumb-icon">
                  <i className="fa fa-picture-o" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <div className="gallery-section">
        <div className="gallery">
          <div className="grid-sizer" />
          {galleryImages.map((img, index) => (
            <div
              key={index}
              className={`gs-item set-bg ${index === 0 || index === 5 ? "grid-wide" : ""}`}
              style={{ backgroundImage: `url(${img})` }}
            >
              <a href={img} className="thumb-icon image-popup">
                <i className="fa fa-picture-o" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <Trainer />
    </div>
  );
}

export default Home;