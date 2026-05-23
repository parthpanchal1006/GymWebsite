import React, { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    comment: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form Submitted ✅");
  };

  return (
    <>
      {/* Breadcrumb */}
      <section
        className="breadcrumb-section"
        style={{
          backgroundImage: "url('/img/breadcrumb-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <div className="text-center">
            <h2>Contact Us</h2>
            <div>
              <a href="/">Home</a> / <span>Contact</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section spad">
        <div className="container">
          <div className="row">

            {/* Left Info */}
            <div className="col-lg-6">
              <div className="section-title contact-title">
                <span>Contact Us</span>
                <h2>GET IN TOUCH</h2>
              </div>

              <div className="contact-widget">

                <div className="cw-text">
                  <i className="fa fa-map-marker"></i>
                  <p>
                    Ahmedabad, Gujarat <br /> India
                  </p>
                </div>

                <div className="cw-text">
                  <i className="fa fa-mobile"></i>
                  <ul>
                    <li>+91 98765 43210</li>
                    <li>+91 98765 12345</li>
                  </ul>
                </div>

                <div className="cw-text email">
                  <i className="fa fa-envelope"></i>
                  <p>support@gymcenter.com</p>
                </div>

              </div>
            </div>

            {/* Form */}
            <div className="col-lg-6">
              <div className="leave-comment">
                <form onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="website"
                    placeholder="Website"
                    value={formData.website}
                    onChange={handleChange}
                  />

                  <textarea
                    name="comment"
                    placeholder="Comment"
                    value={formData.comment}
                    onChange={handleChange}
                  ></textarea>

                  <button type="submit">Submit</button>
                </form>
              </div>
            </div>

          </div>

          {/* Map */}
          <div className="map mt-5">
            <iframe
              title="map"
              src="https://maps.google.com/maps?q=Ahmedabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
              height="400"
              style={{ border: 0, width: "100%" }}
              loading="lazy"
            ></iframe>
          </div>

        </div>
      </section>
    </>
  );
}

export default Contact;