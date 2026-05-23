import React from "react";
import { Link } from "react-router-dom";
import Trainer from "../common/Trainer";

function About() {
  return (
    <div>
      {/* Breadcrumb Section */}
      <section
        className="breadcrumb-section set-bg"
        style={{ backgroundImage: "url(/img/breadcrumb-bg.jpg)" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="breadcrumb-text">
                <h2>About us</h2>
                <div className="bt-option">
                  <Link to="/">Home</Link>
                  <span>About</span>
                </div>
              </div>
            </div>
          </div>
        </div>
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
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                  dolore facilisis.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6">
              <div className="cs-item">
                <span className="flaticon-033-juice" />
                <h4>Healthy nutrition plan</h4>
                <p>
                  Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel
                  facilisis.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6">
              <div className="cs-item">
                <span className="flaticon-002-dumbell" />
                <h4>Professional training plan</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                  dolore facilisis.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-sm-6">
              <div className="cs-item">
                <span className="flaticon-014-heart-beat" />
                <h4>Unique to your needs</h4>
                <p>
                  Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel
                  facilisis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="aboutus-section">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-6 p-0">
              <div
                className="about-video set-bg"
                style={{ backgroundImage: "url(/img/about-us.jpg)" }}
              >
                <a
                  href="https://www.youtube.com/watch?v=EzKkl64rRbM"
                  target="_blank"
                  rel="noreferrer"
                  className="play-btn video-popup"
                >
                  <i className="fa fa-caret-right" />
                </a>
              </div>
            </div>

            <div className="col-lg-6 p-0">
              <div className="about-text">
                <div className="section-title">
                  <span>About Us</span>
                  <h2>What we have done</h2>
                </div>

                <div className="at-desc">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
                    ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo
                    viverra maecenas accumsan lacus vel facilisis. Aliquip ex ea commodo consequat sit amet,
                    consectetur adipiscing elit, sed do eiusmod tempor.
                  </p>
                </div>

                <div className="about-bar">
                  <ProgressItem label="Body building" value={80} />
                  <ProgressItem label="Training" value={85} />
                  <ProgressItem label="Fitness" value={75} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <Trainer />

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
                <Link to="/contact" className="primary-btn btn-normal">
                  Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="testimonial-section spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title">
                <span>Testimonial</span>
                <h2>Our client say</h2>
              </div>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-6">
              <div className="ts_item text-center">
                <div className="ti_pic">
                  <img src="/img/testimonial/testimonial-1.jpg" alt="Client 1" />
                </div>
                <div className="ti_text">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
                    ut labore et dolore magna aliqua.
                  </p>
                  <h5>Marshmello Gomez</h5>
                  <div className="tt-rating">
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="ts_item text-center">
                <div className="ti_pic">
                  <img src="/img/testimonial/testimonial-2.jpg" alt="Client 2" />
                </div>
                <div className="ti_text">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
                    ut labore et dolore magna aliqua.
                  </p>
                  <h5>Marshmello Gomez</h5>
                  <div className="tt-rating">
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                    <i className="fa fa-star" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProgressItem({ label, value }) {
  return (
    <div className="ab-item mb-3">
      <p>{label}</p>
      <div className="progress" style={{ height: "10px" }}>
        <div
          className="progress-bar"
          role="progressbar"
          style={{ width: `${value}%` }}
          aria-valuenow={value}
          aria-valuemin="0"
          aria-valuemax="100"
        />
      </div>
    </div>
  );
}

export default About;