"use client";

import CountUp from "react-countup";

const About = () => {
  return (
    <section className="about-us-area tmp-section-gapBottom" id="about">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="about-us-left-content-wrap bg-vactor-one">
              <div className="years-of-experience-card tmp-scroll-trigger tmp-fade-in animation-order-1">
                <h2 className="counter card-title">
                  <CountUp end={10} duration={2} />
                </h2>
                <p className="card-para">سال تجربه در توسعه نرم‌افزار</p>
              </div>
              <div className="design-card tmp-scroll-trigger tmp-fade-in animation-order-2">
                <div className="design-card-img">
                  <div className="icon">
                    <i className="fa-sharp fa-thin fa-lock"></i>
                  </div>
                </div>
                <div className="card-info">
                  <h3 className="card-title">توسعه نرم‌افزار</h3>
                  <p className="card-para">
                    <CountUp end={241} duration={2} /> پروژه
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-us-right-content-wrap">
              <div className="section-head text-align-left mb--50">
                <div className="section-sub-title tmp-scroll-trigger tmp-fade-in animation-order-1">
                  <span className="subtitle">درباره من</span>
                </div>
                <h2 className="title split-collab tmp-scroll-trigger tmp-fade-in animation-order-2">
                  توسعه راهکارهای نرم‌افزاری
                  <br />
                  از ایده تا محصول نهایی
                </h2>
                <p className="description tmp-scroll-trigger tmp-fade-in animation-order-3">
                  برنامه‌نویس اندروید و وب با تخصص در توسعه نرم‌افزارهای
                  کاربرپسند و کارآمد. دارای تجربه گسترده در استفاده از
                  فناوری‌های روز مانند ریکت و جاوا، کاتلین و فریم‌ورک‌های جاوا
                  اسکریپت برای تولید برنامه‌های موبایل و وب. توانایی حل مسائل
                  پیچیده و کار در تیم‌های چندنفره برای دستیابی به اهداف پروژه.
                  علاقه‌مند به یادگیری مداوم و به‌روزرسانی مهارت‌ها جهت ارائه
                  راه‌حل‌های نوآورانه.
                </p>
              </div>
              <div className="about-us-section-card row g-5">
                <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                  <div className="about-us-card tmponhover tmp-scroll-trigger tmp-fade-in animation-order-4">
                    <div className="card-head">
                      <div className="logo-img">
                        <img alt="logo" src="assets/images/about/logo-1.svg" />
                      </div>
                      <h3 className="card-title">وب</h3>
                    </div>
                    <p className="card-para">
                      طراحی و توسعه رابط کاربری مدرن و پیاده‌سازی Backend برای
                      ساخت وب‌اپلیکیشن‌های سریع و مقیاس‌پذیر.
                    </p>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                  <div className="about-us-card tmponhover tmp-scroll-trigger tmp-fade-in animation-order-5">
                    <div className="card-head">
                      <div className="logo-img">
                        <img alt="logo" src="assets/images/about/logo-2.svg" />
                      </div>
                      <h3 className="card-title">اپلیکیشن اندروید</h3>
                    </div>
                    <p className="card-para">
                      طراحی و توسعه اپلیکیشن‌های Android با تمرکز بر عملکرد
                      بالا، تجربه کاربری مناسب و معماری اصولی.
                    </p>
                  </div>
                </div>
              </div>
              <div className="about-btn mt--40 tmp-scroll-trigger tmp-fade-in animation-order-6">
                <a
                  className="tmp-btn hover-icon-reverse radius-round"
                  href="about.html"
                >
                  <span className="icon-reverse-wrapper">
                    <span className="btn-text">درباره من بیشتر بخوانید</span>
                    <span className="btn-icon">
                      <i className="fa-sharp fa-regular fa-arrow-left"></i>
                    </span>
                    <span className="btn-icon">
                      <i className="fa-sharp fa-regular fa-arrow-left"></i>
                    </span>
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

export default About;
