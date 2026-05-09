"use client";

import { handleAnimationEnd } from "@/utils/utils";

const Contacts = () => {
  return (
    <section className="get-in-touch-area tmp-section-gapTop" id="contacts">
      <div className="container">
        <div className="contact-get-in-touch-wrap">
          <div className="get-in-touch-wrapper tmponhover">
            <div className="row g-5 align-items-center">
              <div className="col-lg-5">
                <div className="section-head text-align-left">
                  <div
                    className="section-sub-title tmp-scroll-trigger tmp-fade-in animation-order-1"
                    onAnimationEnd={handleAnimationEnd}
                  >
                    <span className="subtitle">تماس با من</span>
                  </div>
                  <h2
                    className="title split-collab tmp-scroll-trigger tmp-fade-in animation-order-2"
                    onAnimationEnd={handleAnimationEnd}
                  >
                    بیایید درباره پروژه شما صحبت کنیم
                  </h2>
                  <p
                    className="description tmp-scroll-trigger tmp-fade-in animation-order-3"
                    onAnimationEnd={handleAnimationEnd}
                  >
                    اگر برای توسعه وب‌سایت، وب‌اپلیکیشن یا اپلیکیشن اندروید به
                    یک توسعه‌دهنده نیاز دارید، خوشحال می‌شوم درباره ایده یا
                    پروژه شما صحبت کنیم. از طریق فرم زیر می‌توانید پیام خود را
                    ارسال کنید.
                  </p>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="contact-inner">
                  <div className="contact-form">
                    <div className="error" id="form-messages"></div>
                    <form
                      action="mailer.php"
                      className="tmp-dynamic-form"
                      id="contact-form"
                      method="POST"
                    >
                      <div className="contact-form-wrapper row">
                        <div className="col-lg-6">
                          <div className="form-group">
                            <input
                              className="input-field"
                              id="contact-name"
                              name="name"
                              placeholder="نام شما"
                              required
                              type="text"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group">
                            <input
                              className="input-field"
                              id="contact-phone"
                              placeholder="شماره تلفن"
                              required
                              type="number"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group">
                            <input
                              className="input-field"
                              id="contact-email"
                              name="email"
                              placeholder="ایمیل شما"
                              required
                              type="email"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group">
                            <input
                              className="input-field"
                              id="subject"
                              name="subject"
                              placeholder="موضوع"
                              type="text"
                            />
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="form-group">
                            <textarea
                              className="input-field"
                              id="contact-message"
                              name="message"
                              placeholder="پیام شما"
                              required
                            ></textarea>
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="tmp-button-here">
                            <button
                              className="tmp-btn hover-icon-reverse radius-round w-100"
                              id="submit"
                              name="submit"
                              type="submit"
                            >
                              <span className="icon-reverse-wrapper">
                                <span className="btn-text">
                                  ارسال درخواست همکاری
                                </span>
                                <span className="btn-icon">
                                  <i className="fa-sharp fa-regular fa-arrow-left"></i>
                                </span>
                                <span className="btn-icon">
                                  <i className="fa-sharp fa-regular fa-arrow-left"></i>
                                </span>
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
