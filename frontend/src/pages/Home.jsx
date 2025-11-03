import React, { useEffect, useState } from 'react';

const Home = () => {
  
 const [user, setUser] = useState(null);

  useEffect(() => {
    // Vérifie si l'utilisateur est connecté
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Initialise Owl Carousel ou autres JS si nécessaire
    const $ = window.$;
    if ($) {
      $('.carousel-testimony').owlCarousel({
        loop: true,
        items: 1,
        autoplay: true,
        autoplayTimeout: 5000,
      });
      $('.no-gutters').animateNumber({ number: 400 });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };
  useEffect(() => {
    // Initialise Owl Carousel et autres JS du template
    // (assume jQuery global de main.js)
    const $ = window.$;  // Si jQuery chargé global
    if ($) {
      $('.carousel-testimony').owlCarousel({
        loop: true,
        items: 1,
        autoplay: true,
        autoplayTimeout: 5000,
      });
      $('.no-gutters').animateNumber({ number: 400 });  // Ex. pour counters
    }
  }, []);

  return (
    <div>
     {/* 🔹 Header / Navbar */}
      <nav
        className="navbar navbar-expand-lg navbar-dark"
        style={{
          background: "rgba(0, 0, 0, 0.8)",
          padding: "15px 40px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
        }}
      >
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <a className="navbar-brand fw-bold" href="/" style={{ fontSize: "1.6rem" }}>
            <span style={{ color: "#6a11cb" }}>Study</span>
            <span style={{ color: "#fff" }}>Lab</span>
          </a>

          <ul className="navbar-nav d-flex flex-row mb-0">
            <li className="nav-item mx-2">
              <a href="/" className="nav-link text-white">Home</a>
            </li>
            <li className="nav-item mx-2">
              <a href="/about" className="nav-link text-white">About</a>
            </li>
            <li className="nav-item mx-2">
              <a href="/course" className="nav-link text-white">Course</a>
            </li>
            {/* Affichage conditionnel SignIn / Profile */}
            {!user ? (
              <li className="nav-item mx-2">
                <a href="/signin" className="nav-link text-white">Sign In</a>
              </li>
            ) : (
              <>
                <li className="nav-item mx-2">
                  <a href="/userprofile" className="nav-link text-white">Profile</a>
                </li>
                <li className="nav-item mx-2">
                  <button onClick={handleLogout} className="btn btn-outline-light">Logout</button>
                </li>
              </>
            )}
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <div className="hero-wrap js-fullheight" style={{ backgroundImage: "url('assets/images/bg_1.jpg')" }}>
        <div className="overlay"></div>
        <div className="container">
          <div className="row no-gutters slider-text js-fullheight align-items-center" data-scrollax-parent="true">
            <div className="col-md-7 ftco-animate">
              <span className="subheading">Welcome to StudyLab</span>
              <h1 className="mb-4">We Are Online Platform For Make Learn</h1>
              <p className="caps">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
              <p className="mb-0">
                <a href="#" className="btn btn-primary">Our Course</a>
                <a href="#" className="btn btn-white">Learn More</a>
              </p>
            </div>
          </div>
        </div>
      </div>

     {/* Login Section */}
<section className="ftco-section ftco-no-pb ftco-no-pt">
  <div className="container">
    <div className="row">
      <div className="col-md-7"></div>
      <div className="col-md-5 order-md-last">
       
      </div>
    </div>
  </div>
</section>
      {/* Course Category */}
      <section className="ftco-section">
        <div className="container">
          <div className="row justify-content-center pb-4">
            <div className="col-md-7">
              <div className="heading-section text-center ftco-animate">
                <span className="subheading">Start Learning Today</span>
                <h2 className="mb-4">Browse Online Course Category</h2>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-md-3 col-lg-2">
              <a href="#" className="course-category img d-flex align-items-center justify-content-center" style={{ backgroundImage: "url('assets/images/work-1.jpg')" }}>
                <div className="text w-100 text-center">
                  <h3>IT &amp; Software</h3>
                  <span>100 course</span>
                </div>
              </a>
            </div>
            <div className="col-md-3 col-lg-2">
              <a href="#" className="course-category img d-flex align-items-center justify-content-center" style={{ backgroundImage: "url('assets/images/work-9.jpg')" }}>
                <div className="text w-100 text-center">
                  <h3>Music</h3>
                  <span>100 course</span>
                </div>
              </a>
            </div>
            <div className="col-md-3 col-lg-2">
              <a href="#" className="course-category img d-flex align-items-center justify-content-center" style={{ backgroundImage: "url('assets/images/work-3.jpg')" }}>
                <div className="text w-100 text-center">
                  <h3>Photography</h3>
                  <span>100 course</span>
                </div>
              </a>
            </div>
            <div className="col-md-3 col-lg-2">
              <a href="#" className="course-category img d-flex align-items-center justify-content-center" style={{ backgroundImage: "url('assets/images/work-5.jpg')" }}>
                <div className="text w-100 text-center">
                  <h3>Marketing</h3>
                  <span>100 course</span>
                </div>
              </a>
            </div>
            <div className="col-md-3 col-lg-2">
              <a href="#" className="course-category img d-flex align-items-center justify-content-center" style={{ backgroundImage: "url('assets/images/work-8.jpg')" }}>
                <div className="text w-100 text-center">
                  <h3>Health</h3>
                  <span>100 course</span>
                </div>
              </a>
            </div>
            <div className="col-md-3 col-lg-2">
              <a href="#" className="course-category img d-flex align-items-center justify-content-center" style={{ backgroundImage: "url('assets/images/work-6.jpg')" }}>
                <div className="text w-100 text-center">
                  <h3>Audio Video</h3>
                  <span>100 course</span>
                </div>
              </a>
            </div>
            <div className="col-md-12 text-center mt-5">
              <a href="#" className="btn btn-secondary">See All Courses</a>
            </div>
          </div>
        </div>
      </section>

      {/* Pick Your Course */}
      <section className="ftco-section bg-light">
        <div className="container">
          <div className="row justify-content-center pb-4">
            <div className="col-md-7">
              <div className="heading-section text-center ftco-animate">
                <span className="subheading">Start Learning Today</span>
                <h2 className="mb-4">Pick Your Course</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-4 ftco-animate">
              <div className="project-wrap">
                <a href="#" className="img" style={{ backgroundImage: "url('assets/images/work-1.jpg')" }}>
                  <span className="price">Software</span>
                </a>
                <div className="text p-4">
                  <h3><a href="#">Design for the web with adobe photoshop</a></h3>
                  <p className="advisor">Advisor <span>Tony Garret</span></p>
                  <ul className="d-flex justify-content-between">
                    <li><span className="flaticon-shower"></span>2300</li>
                    <li className="price">$199</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Répète pour 5 autres cards – copie la div col-md-4 et change image/h3 */}
            <div className="col-md-4 ftco-animate">
              <div className="project-wrap">
                <a href="#" className="img" style={{ backgroundImage: "url('assets/images/work-2.jpg')" }}>
                  <span className="price">Software</span>
                </a>
                <div className="text p-4">
                  <h3><a href="#">Design for the web with adobe photoshop</a></h3>
                  <p className="advisor">Advisor <span>Tony Garret</span></p>
                  <ul className="d-flex justify-content-between">
                    <li><span className="flaticon-shower"></span>2300</li>
                    <li className="price">$199</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-4 ftco-animate">
              <div className="project-wrap">
                <a href="#" className="img" style={{ backgroundImage: "url('assets/images/work-3.jpg')" }}>
                  <span className="price">Software</span>
                </a>
                <div className="text p-4">
                  <h3><a href="#">Design for the web with adobe photoshop</a></h3>
                  <p className="advisor">Advisor <span>Tony Garret</span></p>
                  <ul className="d-flex justify-content-between">
                    <li><span className="flaticon-shower"></span>2300</li>
                    <li className="price">$199</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-4 ftco-animate">
              <div className="project-wrap">
                <a href="#" className="img" style={{ backgroundImage: "url('assets/images/work-4.jpg')" }}>
                  <span className="price">Software</span>
                </a>
                <div className="text p-4">
                  <h3><a href="#">Design for the web with adobe photoshop</a></h3>
                  <p className="advisor">Advisor <span>Tony Garret</span></p>
                  <ul className="d-flex justify-content-between">
                    <li><span className="flaticon-shower"></span>2300</li>
                    <li className="price">$199</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-4 ftco-animate">
              <div className="project-wrap">
                <a href="#" className="img" style={{ backgroundImage: "url('assets/images/work-5.jpg')" }}>
                  <span className="price">Software</span>
                </a>
                <div className="text p-4">
                  <h3><a href="#">Design for the web with adobe photoshop</a></h3>
                  <p className="advisor">Advisor <span>Tony Garret</span></p>
                  <ul className="d-flex justify-content-between">
                    <li><span className="flaticon-shower"></span>2300</li>
                    <li className="price">$199</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-4 ftco-animate">
              <div className="project-wrap">
                <a href="#" className="img" style={{ backgroundImage: "url('assets/images/work-6.jpg')" }}>
                  <span className="price">Software</span>
                </a>
                <div className="text p-4">
                  <h3><a href="#">Design for the web with adobe photoshop</a></h3>
                  <p className="advisor">Advisor <span>Tony Garret</span></p>
                  <ul className="d-flex justify-content-between">
                    <li><span className="flaticon-shower"></span>2300</li>
                    <li className="price">$199</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Counter */}
      <section className="ftco-section ftco-counter img" id="section-counter" style={{ backgroundImage: "url('assets/images/bg_4.jpg')" }}>
        <div className="overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-md-3 d-flex justify-content-center counter-wrap ftco-animate">
              <div className="block-18 d-flex align-items-center">
                <div className="icon"><span className="flaticon-online"></span></div>
                <div className="text">
                  <strong className="number" data-number="400">0</strong>
                  <span>Online Courses</span>
                </div>
              </div>
            </div>
            <div className="col-md-3 d-flex justify-content-center counter-wrap ftco-animate">
              <div className="block-18 d-flex align-items-center">
                <div className="icon"><span className="flaticon-graduated"></span></div>
                <div className="text">
                  <strong className="number" data-number="4500">0</strong>
                  <span>Students Enrolled</span>
                </div>
              </div>
            </div>
            <div className="col-md-3 d-flex justify-content-center counter-wrap ftco-animate">
              <div className="block-18 d-flex align-items-center">
                <div className="icon"><span className="flaticon-instructor"></span></div>
                <div className="text">
                  <strong className="number" data-number="1200">0</strong>
                  <span>Experts Instructors</span>
                </div>
              </div>
            </div>
            <div className="col-md-3 d-flex justify-content-center counter-wrap ftco-animate">
              <div className="block-18 d-flex align-items-center">
                <div className="icon"><span className="flaticon-tools"></span></div>
                <div className="text">
                  <strong className="number" data-number="300">0</strong>
                  <span>Hours Content</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="ftco-section ftco-about img">
        <div className="container">
          <div className="row d-flex">
            <div className="col-md-12 about-intro">
              <div className="row">
                <div className="col-md-6 d-flex">
                  <div className="d-flex about-wrap">
                    <div className="img d-flex align-items-center justify-content-center" style={{ backgroundImage: "url('assets/images/about-1.jpg')" }}></div>
                    <div className="img-2 d-flex align-items-center justify-content-center" style={{ backgroundImage: "url('assets/images/about.jpg')" }}></div>
                  </div>
                </div>
                <div className="col-md-6 pl-md-5 py-5">
                  <div className="row justify-content-start pb-3">
                    <div className="col-md-12 heading-section ftco-animate">
                      <span className="subheading">Welcome to StudyLab</span>
                      <h2 className="mb-4">We Are StudyLab An Online Learning Center</h2>
                      <p>A small river named Duden flows by their place and supplies it with the necessary regelialia. It is a paradisematic country, in which roasted parts of sentences fly into your mouth.</p>
                      <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
                      <div className="d-flex video-image align-items-center mt-md-4">
                        <a href="#" className="video img d-flex align-items-center justify-content-center" style={{ backgroundImage: "url('assets/images/about.jpg')" }}>
                          <span className="fa fa-play-circle"></span>
                        </a>
                        <h4 className="ml-4">Learn anything from StudyLab, Watch video</h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="ftco-section testimony-section bg-light">
        <div className="overlay" style={{ backgroundImage: "url('assets/images/bg_2.jpg')" }}></div>
        <div className="container">
          <div className="row pb-4">
            <div className="col-md-7">
              <div className="heading-section ftco-animate">
                <span className="subheading">Testimonial</span>
                <h2 className="mb-4">What Are Students Says</h2>
              </div>
            </div>
          </div>
          <div className="container container-2">
            <div className="row ftco-animate">
              <div className="col-md-12">
                <div className="carousel-testimony owl-carousel">
                  <div className="item">
                    <div className="testimony-wrap py-4">
                      <div className="text">
                        <p className="star">
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                        </p>
                        <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="d-flex align-items-center">
                          <div className="user-img" style={{ backgroundImage: "url('assets/images/person_1.jpg')" }}></div>
                          <div className="pl-3">
                            <p className="name">Roger Scott</p>
                            <span className="position">Marketing Manager</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Répète pour 4 autres items – copie div.item */}
                  <div className="item">
                    <div className="testimony-wrap py-4">
                      <div className="text">
                        <p className="star">
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                        </p>
                        <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="d-flex align-items-center">
                          <div className="user-img" style={{ backgroundImage: "url('assets/images/person_2.jpg')" }}></div>
                          <div className="pl-3">
                            <p className="name">Roger Scott</p>
                            <span className="position">Marketing Manager</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="item">
                    <div className="testimony-wrap py-4">
                      <div className="text">
                        <p className="star">
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                        </p>
                        <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="d-flex align-items-center">
                          <div className="user-img" style={{ backgroundImage: "url('assets/images/person_3.jpg')" }}></div>
                          <div className="pl-3">
                            <p className="name">Roger Scott</p>
                            <span className="position">Marketing Manager</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="item">
                    <div className="testimony-wrap py-4">
                      <div className="text">
                        <p className="star">
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                        </p>
                        <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="d-flex align-items-center">
                          <div className="user-img" style={{ backgroundImage: "url('assets/images/person_1.jpg')" }}></div>
                          <div className="pl-3">
                            <p className="name">Roger Scott</p>
                            <span className="position">Marketing Manager</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="item">
                    <div className="testimony-wrap py-4">
                      <div className="text">
                        <p className="star">
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                        </p>
                        <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="d-flex align-items-center">
                          <div className="user-img" style={{ backgroundImage: "url('assets/images/person_2.jpg')" }}></div>
                          <div className="pl-3">
                            <p className="name">Roger Scott</p>
                            <span className="position">Marketing Manager</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="ftco-intro ftco-section ftco-no-pb">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-12 text-center">
              <div className="img" style={{ backgroundImage: "url('assets/images/bg_4.jpg')" }}>
                <div className="overlay"></div>
                <h2>We Are StudyLab An Online Learning Center</h2>
                <p>We can manage your dream building A small river named Duden flows by their place</p>
                <p className="mb-0"><a href="#" className="btn btn-primary px-4 py-3">Enroll Now</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="ftco-section services-section">
        <div className="container">
          <div className="row d-flex">
            <div className="col-md-6 heading-section pr-md-5 ftco-animate d-flex align-items-center">
              <div className="w-100 mb-4 mb-md-0">
                <span className="subheading">Welcome to StudyLab</span>
                <h2 className="mb-4">We Are StudyLab An Online Learning Center</h2>
                <p>A small river named Duden flows by their place and supplies it with the necessary regelialia. It is a paradisematic country, in which roasted parts of sentences fly into your mouth.</p>
                <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
                <div className="d-flex video-image align-items-center mt-md-4">
                  <a href="#" className="video img d-flex align-items-center justify-content-center" style={{ backgroundImage: "url('assets/images/about.jpg')" }}>
                    <span className="fa fa-play-circle"></span>
                  </a>
                  <h4 className="ml-4">Learn anything from StudyLab, Watch video</h4>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="row">
                <div className="col-md-12 col-lg-6 d-flex align-self-stretch ftco-animate">
                  <div className="services">
                    <div className="icon d-flex align-items-center justify-content-center"><span className="flaticon-tools"></span></div>
                    <div className="media-body">
                      <h3 className="heading mb-3">Top Quality Content</h3>
                      <p>A small river named Duden flows by their place and supplies</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-6 d-flex align-self-stretch ftco-animate">
                  <div className="services">
                    <div className="icon icon-2 d-flex align-items-center justify-content-center"><span className="flaticon-instructor"></span></div>
                    <div className="media-body">
                      <h3 className="heading mb-3">Highly Skilled Instructor</h3>
                      <p>A small river named Duden flows by their place and supplies</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-6 d-flex align-self-stretch ftco-animate">
                  <div className="services">
                    <div className="icon icon-3 d-flex align-items-center justify-content-center"><span className="flaticon-quiz"></span></div>
                    <div className="media-body">
                      <h3 className="heading mb-3">World Class &amp; Quiz</h3>
                      <p>A small river named Duden flows by their place and supplies</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-6 d-flex align-self-stretch ftco-animate">
                  <div className="services">
                    <div className="icon icon-4 d-flex align-items-center justify-content-center"><span className="flaticon-browser"></span></div>
                    <div className="media-body">
                      <h3 className="heading mb-3">Get Certified</h3>
                      <p>A small river named Duden flows by their place and supplies</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="ftco-section bg-light">
        <div className="container">
          <div className="row justify-content-center pb-4">
            <div className="col-md-7">
              <div className="heading-section text-center ftco-animate">
                <span className="subheading">Our Blog</span>
                <h2 className="mb-4">Recent Post</h2>
              </div>
            </div>
          </div>
          <div className="row d-flex">
            <div className="col-lg-4 ftco-animate">
              <div className="blog-entry">
                <a href="/blog-single" className="block-20" style={{ backgroundImage: "url('assets/images/image_1.jpg')" }}></a>
                <div className="text d-block">
                  <div className="meta">
                    <p>
                      <a href="#"><span className="fa fa-calendar mr-2"></span>Sept. 17, 2020</a>
                      <a href="#"><span className="fa fa-user mr-2"></span>Admin</a>
                      <a href="#" className="meta-chat"><span className="fa fa-comment mr-2"></span> 3</a>
                    </p>
                  </div>
                  <h3 className="heading"><a href="/blog-single">I'm not creative, Should I take this course?</a></h3>
                  <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia...</p>
                  <p><a href="/blog" className="btn btn-secondary py-2 px-3">Read more</a></p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 ftco-animate">
              <div className="blog-entry">
                <a href="/blog-single" className="block-20" style={{ backgroundImage: "url('assets/images/image_2.jpg')" }}></a>
                <div className="text d-block">
                  <div className="meta">
                    <p>
                      <a href="#"><span className="fa fa-calendar mr-2"></span>Sept. 17, 2020</a>
                      <a href="#"><span className="fa fa-user mr-2"></span>Admin</a>
                      <a href="#" className="meta-chat"><span className="fa fa-comment mr-2"></span> 3</a>
                    </p>
                  </div>
                  <h3 className="heading"><a href="/blog-single">I'm not creative, Should I take this course?</a></h3>
                  <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia...</p>
                  <p><a href="/blog" className="btn btn-secondary py-2 px-3">Read more</a></p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 ftco-animate">
              <div className="blog-entry">
                <a href="/blog-single" className="block-20" style={{ backgroundImage: "url('assets/images/image_3.jpg')" }}></a>
                <div className="text d-block">
                  <div className="meta">
                    <p>
                      <a href="#"><span className="fa fa-calendar mr-2"></span>Sept. 17, 2020</a>
                      <a href="#"><span className="fa fa-user mr-2"></span>Admin</a>
                      <a href="#" className="meta-chat"><span className="fa fa-comment mr-2"></span> 3</a>
                    </p>
                  </div>
                  <h3 className="heading"><a href="/blog-single">I'm not creative, Should I take this course?</a></h3>
                  <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia...</p>
                  <p><a href="/blog" className="btn btn-secondary py-2 px-3">Read more</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="ftco-footer ftco-no-pt">
        <div className="container">
          <div className="row mb-5">
            <div className="col-md pt-5">
              <div className="ftco-footer-widget pt-md-5 mb-4">
                <h2 className="ftco-heading-2">About</h2>
                <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                <ul className="ftco-footer-social list-unstyled float-md-left float-lft">
                  <li className="ftco-animate"><a href="#"><span className="fa fa-twitter"></span></a></li>
                  <li className="ftco-animate"><a href="#"><span className="fa fa-facebook"></span></a></li>
                  <li className="ftco-animate"><a href="#"><span className="fa fa-instagram"></span></a></li>
                </ul>
              </div>
            </div>
            <div className="col-md pt-5">
              <div className="ftco-footer-widget pt-md-5 mb-4 ml-md-5">
                <h2 className="ftco-heading-2">Help Desk</h2>
                <ul className="list-unstyled">
                  <li><a href="#" className="py-2 d-block">Customer Care</a></li>
                  <li><a href="#" className="py-2 d-block">Legal Help</a></li>
                  <li><a href="#" className="py-2 d-block">Services</a></li>
                  <li><a href="#" className="py-2 d-block">Privacy and Policy</a></li>
                  <li><a href="#" className="py-2 d-block">Refund Policy</a></li>
                  <li><a href="#" className="py-2 d-block">Call Us</a></li>
                </ul>
              </div>
            </div>
            <div className="col-md pt-5">
              <div className="ftco-footer-widget pt-md-5 mb-4">
                <h2 className="ftco-heading-2">Recent Courses</h2>
                <ul className="list-unstyled">
                  <li><a href="#" className="py-2 d-block">Computer Engineering</a></li>
                  <li><a href="#" className="py-2 d-block">Web Design</a></li>
                  <li><a href="#" className="py-2 d-block">Business Studies</a></li>
                  <li><a href="#" className="py-2 d-block">Civil Engineering</a></li>
                  <li><a href="#" className="py-2 d-block">Computer Technician</a></li>
                  <li><a href="#" className="py-2 d-block">Web Developer</a></li>
                </ul>
              </div>
            </div>
            <div className="col-md pt-5">
              <div className="ftco-footer-widget pt-md-5 mb-4">
                <h2 className="ftco-heading-2">Have a Questions?</h2>
                <div className="block-23 mb-3">
                  <ul>
                    <li><span className="icon fa fa-map-marker"></span><span className="text">203 Fake St. Mountain View, San Francisco, California, USA</span></li>
                    <li><a href="#"><span className="icon fa fa-phone"></span><span className="text">+2 392 3929 210</span></a></li>
                    <li><a href="#"><span className="icon fa fa-paper-plane"></span><span className="text">info@yourdomain.com</span></a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12 text-center">
              <p>Copyright &copy;{new Date().getFullYear()} All rights reserved | This template is made with <i className="fa fa-heart" aria-hidden="true"></i> by <a href="https://colorlib.com" target="_blank">Colorlib</a></p>
            </div>
          </div>
        </div>
      </footer>

      {/* Loader */}
      <div id="ftco-loader" className="show fullscreen">
        <svg className="circular" width="48px" height="48px">
          <circle className="path-bg" cx="24" cy="24" r="22" fill="none" strokeWidth="4" stroke="#eeeeee" />
          <circle className="path" cx="24" cy="24" r="22" fill="none" strokeWidth="4" strokeMiterlimit="10" stroke="#F96D00" />
        </svg>
      </div>

      {/* JS Loader – Initialise dans useEffect si besoin */}
    </div>
  );
};

export default Home;