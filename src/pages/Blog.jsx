import React from "react";

function Blog() {
  const blogPosts = [
    {
      img: "/img/blog/blog-1.jpg",
      title:
        "Vegan White Peach Mug Cobbler With Cardam Vegan White Peach Mug Cobbler...",
      date: "Aug,15, 2019",
    },
    {
      img: "/img/blog/blog-2.jpg",
      title:
        "Vegan White Peach Mug Cobbler With Cardam Vegan White Peach Mug Cobbler...",
      date: "Aug,15, 2019",
    },
    {
      img: "/img/blog/blog-3.jpg",
      title:
        "Vegan White Peach Mug Cobbler With Cardam Vegan White Peach Mug Cobbler...",
      date: "Aug,15, 2019",
    },
    {
      img: "/img/blog/blog-4.jpg",
      title:
        "Vegan White Peach Mug Cobbler With Cardam Vegan White Peach Mug Cobbler...",
      date: "Aug,15, 2019",
    },
    {
      img: "/img/blog/blog-5.jpg",
      title:
        "Vegan White Peach Mug Cobbler With Cardam Vegan White Peach Mug Cobbler...",
      date: "Aug,15, 2019",
    },
  ];

  const latestPosts = [
    {
      img: "/img/letest-blog/latest-2.jpg",
      title: "Grilled Potato and Green Bean Salad",
    },
    {
      img: "/img/letest-blog/latest-3.jpg",
      title: "The $8 French Rosé I Buy in Bulk Every Summer",
    },
    {
      img: "/img/letest-blog/latest-4.jpg",
      title: "Ina Garten's Skillet-Roasted Lemon Chicken",
    },
    {
      img: "/img/letest-blog/latest-5.jpg",
      title: "The Best Weeknight Baked Potatoes, 3 Creative Ways",
    },
  ];

  const tags = [
    "Gyming",
    "Body buidling",
    "Yoga",
    "Weightloss",
    "Proffeponal",
    "Streching",
    "Cardio",
    "Karate",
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
                <h2>Our Blog</h2>
                <div className="bt-option">
                  <a href="/">Home</a>
                  <a href="/">Pages</a>
                  <span>Blog</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-section spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 p-0">
              {blogPosts.map((post, index) => (
                <div className="blog-item" key={index}>
                  <div className="bi-pic">
                    <img src={post.img} alt={post.title} className="img-fluid" />
                  </div>
                  <div className="bi-text">
                    <h5>
                      <a href="/blog-details">{post.title}</a>
                    </h5>
                    <ul>
                      <li>by Admin</li>
                      <li>{post.date}</li>
                      <li>20 Comment</li>
                    </ul>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                      eiusmod tempor incididunt ut labore et dolore magna aliqua
                      accumsan lacus facilisis.
                    </p>
                  </div>
                </div>
              ))}

              <div className="blog-pagination">
                <a href="/">1</a>
                <a href="/">2</a>
                <a href="/">3</a>
                <a href="/">Next</a>
              </div>
            </div>

            <div className="col-lg-4 col-md-8 p-0">
              <div className="sidebar-option">
                <div className="so-categories">
                  <h5 className="title">Categories</h5>
                  <ul>
                    <li><a href="/">Yoga <span>12</span></a></li>
                    <li><a href="/">Runing <span>32</span></a></li>
                    <li><a href="/">Weightloss <span>86</span></a></li>
                    <li><a href="/">Cario <span>25</span></a></li>
                    <li><a href="/">Body buiding <span>36</span></a></li>
                    <li><a href="/">Nutrition <span>15</span></a></li>
                  </ul>
                </div>

                <div className="so-latest">
                  <h5 className="title">Feature posts</h5>

                  <div
                    className="latest-large"
                    style={{
                      backgroundImage: "url('/img/letest-blog/latest-1.jpg')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <div className="ll-text">
                      <h5>
                        <a href="/blog-details">
                          This Japanese Way of Making Iced Coffee Is a Game...
                        </a>
                      </h5>
                      <ul>
                        <li>Aug 20, 2019</li>
                        <li>20 Comment</li>
                      </ul>
                    </div>
                  </div>

                  {latestPosts.map((item, index) => (
                    <div className="latest-item" key={index}>
                      <div className="li-pic">
                        <img src={item.img} alt={item.title} className="img-fluid" />
                      </div>
                      <div className="li-text">
                        <h6>
                          <a href="/blog-details">{item.title}</a>
                        </h6>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="so-tags">
                  <h5 className="title">Popular tags</h5>
                  {tags.map((tag, index) => (
                    <a href="/" key={index}>
                      {tag}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Blog;