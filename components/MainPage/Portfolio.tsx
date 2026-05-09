import { handleAnimationEnd } from "@/utils/utils";
import WorkSampleItem from "../WorkSampleItem";
import { worksamples } from "@/data/portfolio";

const Portfolio = () => {
  return (
    <div
      className="latest-portfolio-area custom-column-grid tmp-section-gapTop"
      id="portfolio"
    >
      <div className="container">
        <div className="section-head mb--60">
          <div
            className="section-sub-title center-title tmp-scroll-trigger tmp-fade-in animation-order-1"
            onAnimationEnd={handleAnimationEnd}
          >
            <span className="subtitle">آخرین نمونه کارها</span>
          </div>
          <h2
            className="title split-collab tmp-scroll-trigger tmp-fade-in animation-order-2"
            onAnimationEnd={handleAnimationEnd}
          >
            تبدیل ایده‌ها به
            <br />
            تجربه‌های دیجیتال متمایز
          </h2>
          <p
            className="description section-sm tmp-scroll-trigger tmp-fade-in animation-order-3"
            onAnimationEnd={handleAnimationEnd}
          >
            در این بخش مجموعه‌ای از پروژه‌هایی را می‌بینید که با تمرکز بر کیفیت
            کد، تجربه کاربری روان و تکنولوژی‌های مدرن ساخته شده‌اند. از طراحی
            رابط‌های تعاملی در فرانت‌اند تا پیاده‌سازی ساختارهای قابل توسعه در
            بک‌اند، هدف هر پروژه ساخت محصولی سریع، پایدار و مقیاس‌پذیر بوده است.
          </p>
        </div>
        <div className="row">
          {worksamples.map((item, index) => (
            <WorkSampleItem key={index} item={item} />
          ))}
        </div>
        <div className="button-area-banner-one tmp-scroll-trigger tmp-fade-in animation-order-4 justify-center flex mt-20">
          <a className="tmp-btn hover-icon-reverse radius-round" href="#">
            <span className="icon-reverse-wrapper">
              <span className="btn-text">مشاهده همه نمونه کارها</span>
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
  );
};

export default Portfolio;
