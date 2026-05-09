import { backSkills, educations, expriences, frontSkills } from "@/data/resume";
import { handleAnimationEnd } from "@/utils/utils";
import EducationItem from "../EducationItem";
import ExprienceItem from "../ExprienceItem";
import SkillItem from "../SkillItem";

const Resume = () => {
  return (
    <section className="education-experience tmp-section-gapTop" id="resume">
      <div className="container">
        <div className="section-head mb--50">
          <div
            className="section-sub-title center-title tmp-scroll-trigger tmp-fade-in animation-order-1"
            onAnimationEnd={handleAnimationEnd}
          >
            <span className="subtitle">آموزش و تجربه</span>
          </div>
          <h2
            className="title split-collab tmp-scroll-trigger tmp-fade-in animation-order-2"
            onAnimationEnd={handleAnimationEnd}
          >
            رشد مهارت‌ها
            <br />
            در مسیر تجربه و آموزش
          </h2>
          <p
            className="description section-sm tmp-scroll-trigger tmp-fade-in animation-order-3"
            onAnimationEnd={handleAnimationEnd}
          >
            در این بخش مروری بر تجربه‌های کاری، پروژه‌های واقعی و مسیر آموزشی را
            می‌بینید؛ از توسعه اپلیکیشن و وب‌سایت در تیم‌های مختلف تا یادگیری
            مهارت‌هایی که در کنار تجربه عملی، مسیر کاری ام را در حوزه توسعه
            نرم‌افزار شکل داده‌اند.
          </p>
        </div>

        {/* expriences */}
        <h2
          className="custom-title mb-32 tmp-scroll-trigger tmp-fade-in animation-order-1"
          onAnimationEnd={handleAnimationEnd}
        >
          تجربه‌های کاری
          <span>
            <img
              alt="custom-line"
              src="assets/images/custom-line/custom-line.png"
            />
          </span>
        </h2>
        <div className="row g-5">
          {expriences.map((item, index) => (
            <ExprienceItem key={index} item={item} />
          ))}
        </div>

        {/* educations */}
        <div className="experiences-wrapper">
          <div className="row">
            <div className="col-lg-6">
              <div className="experiences-wrap-left-content">
                <h2
                  className="custom-title mb-32 tmp-scroll-trigger tmp-fade-in animation-order-1"
                  onAnimationEnd={handleAnimationEnd}
                >
                  تحصیلات و دوره‌های آموزشی
                  <span>
                    <img
                      alt="custom-line"
                      src="assets/images/custom-line/custom-line.png"
                    />
                  </span>
                </h2>
                {educations.map((item, index) => (
                  <EducationItem key={index} item={item} />
                ))}
              </div>
            </div>
            <div className="col-lg-6">
              <div className="experiences-wrap-right-content">
                <img
                  alt="expert-img"
                  className="tmp-scroll-trigger tmp-zoom-in animation-order-1"
                  src="assets/images/experiences/expert-img.jpg"
                  onAnimationEnd={handleAnimationEnd}
                />
              </div>
            </div>
          </div>
        </div>

        {/* skills */}
        <div className="tmp-skill-area tmp-section-gapTop">
          <div className="container">
            <div className="row g-5">
              <div className="col-lg-6">
                <div className="progress-wrapper">
                  <div className="content">
                    <h2 className="custom-title mb--30 tmp-scroll-trigger tmp-fade-in animation-order-1">
                      مهارت فرانت اند
                      <span>
                        <img
                          alt="custom-line"
                          src="assets/images/custom-line/custom-line.png"
                        />
                      </span>
                    </h2>
                    {frontSkills.map((item, index) => (
                      <SkillItem key={index} item={item} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="progress-wrapper">
                  <div className="content">
                    <h2 className="custom-title mb--30 tmp-scroll-trigger tmp-fade-in animation-order-1">
                      مهارت بک اند
                      <span>
                        <img
                          alt="custom-line"
                          src="assets/images/custom-line/custom-line.png"
                        />
                      </span>
                    </h2>
                    {backSkills.map((item, index) => (
                      <SkillItem key={index} item={item} />
                    ))}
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

export default Resume;
