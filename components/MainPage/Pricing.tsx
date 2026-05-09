"use client";

import { handleAnimationEnd } from "@/utils/utils";

const Pricing = () => {
  return (
    <section className="our-price-plan-area tmp-section-gapTop" id="pricing">
      <div className="container">
        <div className="section-head mb--60">
          <div
            className="section-sub-title center-title tmp-scroll-trigger tmp-fade-in animation-order-1"
            onAnimationEnd={handleAnimationEnd}
          >
            <span className="subtitle">برنامه قیمت من</span>
          </div>
          <h2
            className="title split-collab tmp-scroll-trigger tmp-fade-in animation-order-2"
            onAnimationEnd={handleAnimationEnd}
          >
            تقویت کننده همکاری
            <br />
            بین دورافتاده
          </h2>
        </div>
        <div className="row align-items-center">
          <div className="col-lg-4 col-md-6">
            <div
              className="price-plan-card tmponhover blur-style-two tmp-scroll-trigger tmp-fade-in animation-order-1"
              onAnimationEnd={handleAnimationEnd}
            >
              <span className="price-sub-title">شروع کننده</span>
              <h3 className="main-price">5.00 تومان</h3>
              <p className="per-month">ماهانه</p>
              <div className="check-box">
                <ul>
                  <li>
                    <div className="check-box-item">
                      <div className="box-icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <p className="box-para">5 حساب رسانه های اجتماعی</p>
                    </div>
                  </li>
                  <li>
                    <div className="check-box-item">
                      <div className="box-icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <p className="box-para">دسترسی به سیستم عامل رایگان</p>
                    </div>
                  </li>
                  <li>
                    <div className="check-box-item">
                      <div className="box-icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <p className="box-para">پشتیبانی مشتری 24/7</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="tmp-button-here">
                <a
                  className="tmp-btn hover-icon-reverse btn-border btn-md radius-round"
                  href="contact.html"
                >
                  <span className="icon-reverse-wrapper">
                    <span className="btn-text">شروع کردن</span>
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
          <div
            className="col-lg-4 col-md-6 tmp-scroll-trigger tmp-fade-in animation-order-2"
            onAnimationEnd={handleAnimationEnd}
          >
            <div className="price-plan-card tmponhover blur-style-two active">
              <span className="price-sub-title">پایه</span>
              <h3 className="main-price">230.00 تومان</h3>
              <p className="per-month">ماهانه</p>
              <div className="check-box">
                <ul>
                  <li>
                    <div className="check-box-item">
                      <div className="box-icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <p className="box-para">5 حساب رسانه های اجتماعی</p>
                    </div>
                  </li>
                  <li>
                    <div className="check-box-item">
                      <div className="box-icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <p className="box-para">دسترسی به سیستم عامل رایگان</p>
                    </div>
                  </li>
                  <li>
                    <div className="check-box-item">
                      <div className="box-icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <p className="box-para">بستر بازاریابی</p>
                    </div>
                  </li>
                  <li>
                    <div className="check-box-item">
                      <div className="box-icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <p className="box-para">پشتیبانی مشتری 24/7</p>
                    </div>
                  </li>
                  <li>
                    <div className="check-box-item">
                      <div className="box-icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <p className="box-para">پشتیبانی از زمان زندگی</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="tmp-button-here">
                <a
                  className="tmp-btn hover-icon-reverse btn-md radius-round"
                  href="contact.html"
                >
                  <span className="icon-reverse-wrapper">
                    <span className="btn-text">شروع کردن</span>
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
          <div className="col-lg-4 col-md-6">
            <div
              className="price-plan-card tmponhover blur-style-two tmp-scroll-trigger tmp-fade-in animation-order-3"
              onAnimationEnd={handleAnimationEnd}
            >
              <span className="price-sub-title">حق بیمه</span>
              <h3 className="main-price">45.00 تومان</h3>
              <p className="per-month">ماهانه</p>
              <div className="check-box">
                <ul>
                  <li>
                    <div className="check-box-item">
                      <div className="box-icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <p className="box-para">5 حساب رسانه های اجتماعی</p>
                    </div>
                  </li>
                  <li>
                    <div className="check-box-item">
                      <div className="box-icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <p className="box-para">دسترسی به سیستم عامل رایگان</p>
                    </div>
                  </li>
                  <li>
                    <div className="check-box-item">
                      <div className="box-icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <p className="box-para">پشتیبانی مشتری 24/7</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="tmp-button-here">
                <a
                  className="tmp-btn hover-icon-reverse btn-border btn-md radius-round"
                  href="contact.html"
                >
                  <span className="icon-reverse-wrapper">
                    <span className="btn-text">شروع کردن</span>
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

export default Pricing;
