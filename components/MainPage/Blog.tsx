"use client";

import { handleAnimationEnd } from "@/utils/utils";

const Blog = () => {
  return (
    <section className="blog-and-news-are tmp-section-gapTop" id="blog">
      <div className="container">
        <div className="section-head mb--40">
          <div
            className="section-sub-title center-title tmp-scroll-trigger tmp-fade-in animation-order-1"
            onAnimationEnd={handleAnimationEnd}
          >
            <span className="subtitle">وبلاگ و اخبار</span>
          </div>
          <h2
            className="title split-collab tmp-scroll-trigger tmp-fade-in animation-order-2"
            onAnimationEnd={handleAnimationEnd}
          >
            بالا بردن شخصی مارک تجاری
            <br />
            از طریق پرتفوی قدرتمند
          </h2>
        </div>
        <div className="row">
          <div className="col-lg-4 col-md-6 col-sm-6">
            <div
              className="blog-card tmp-hover-link tmp-scroll-trigger tmp-fade-in animation-order-1"
              onAnimationEnd={handleAnimationEnd}
            >
              <div className="img-box">
                <a href="blog-details.html">
                  <img
                    alt="Blog Thumbnail"
                    className="img-primary hidden-on-mobile"
                    src="assets/images/blog/blog-img-4.jpg"
                  />
                  <img
                    alt="BLog Thumbnail"
                    className="img-secondary"
                    src="assets/images/blog/blog-img-4.jpg"
                  />
                </a>
                <ul className="blog-tags">
                  <li>
                    <span className="tag-icon">
                      <i className="fa-regular fa-user"></i>
                    </span>
                    مسبز
                  </li>
                  <li>
                    <span className="tag-icon">
                      <i className="fa-solid fa-calendar-days"></i>
                    </span>
                    10 آذر
                  </li>
                </ul>
              </div>
              <div className="blog-content-wrap">
                <h3 className="blog-title v2">
                  <a className="link" href="blog-details.html">
                    بیایید ایده های شما را زنده کنیم! با من تماس بگیرید ، و
                    بیایید
                  </a>
                </h3>
                <a className="read-more-btn v2" href="blog-details.html">
                  بیشتر بخوانید
                  <span className="read-more-icon">
                    <i className="fa-solid fa-angle-left"></i>
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-sm-6">
            <div
              className="blog-card tmp-hover-link tmp-scroll-trigger tmp-fade-in animation-order-2"
              onAnimationEnd={handleAnimationEnd}
            >
              <div className="img-box">
                <a href="blog-details.html">
                  <img
                    alt="Blog Thumbnail"
                    className="img-primary hidden-on-mobile"
                    src="assets/images/blog/blog-img-5.jpg"
                  />
                  <img
                    alt="BLog Thumbnail"
                    className="img-secondary"
                    src="assets/images/blog/blog-img-5.jpg"
                  />
                </a>
                <ul className="blog-tags">
                  <li>
                    <span className="tag-icon">
                      <i className="fa-regular fa-user"></i>
                    </span>
                    مسبز
                  </li>
                  <li>
                    <span className="tag-icon">
                      <i className="fa-solid fa-calendar-days"></i>
                    </span>
                    10 آذر
                  </li>
                </ul>
              </div>
              <div className="blog-content-wrap">
                <h3 className="blog-title v2">
                  <a className="link" href="blog-details.html">
                    الهام بخش جهان ، یک پروژه در زمان برای مرد
                  </a>
                </h3>
                <a className="read-more-btn v2" href="blog-details.html">
                  بیشتر بخوانید
                  <span className="read-more-icon">
                    <i className="fa-solid fa-angle-left"></i>
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-sm-6">
            <div
              className="blog-card tmp-hover-link tmp-scroll-trigger tmp-fade-in animation-order-3"
              onAnimationEnd={handleAnimationEnd}
            >
              <div className="img-box">
                <a href="blog-details.html">
                  <img
                    alt="Blog Thumbnail"
                    className="img-primary hidden-on-mobile"
                    src="assets/images/blog/blog-img-6.jpg"
                  />
                  <img
                    alt="BLog Thumbnail"
                    className="img-secondary"
                    src="assets/images/blog/blog-img-6.jpg"
                  />
                </a>
                <ul className="blog-tags">
                  <li>
                    <span className="tag-icon">
                      <i className="fa-regular fa-user"></i>
                    </span>
                    مسبز
                  </li>
                  <li>
                    <span className="tag-icon">
                      <i className="fa-solid fa-calendar-days"></i>
                    </span>
                    10 آذر
                  </li>
                </ul>
              </div>
              <div className="blog-content-wrap">
                <h3 className="blog-title v2">
                  <a className="link" href="blog-details.html">
                    هرکدام رویکرد و فداکاری من را به نمایش می گذارد
                  </a>
                </h3>
                <a className="read-more-btn v2" href="blog-details.html">
                  بیشتر بخوانید
                  <span className="read-more-icon">
                    <i className="fa-solid fa-angle-left"></i>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
