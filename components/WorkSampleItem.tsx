import { WorkSampleItemType } from "@/types/portfolio";
import { handleAnimationEnd } from "@/utils/utils";

const WorkSampleItem = ({ item }: { item: WorkSampleItemType }) => {
  const { link, image, title, desc, githubLink } = item;
  return (
    <div className="col-lg-6 col-sm-6">
      <div
        className="latest-portfolio-card tmp-hover-link tmp-scroll-trigger tmp-fade-in animation-order-1"
        onAnimationEnd={handleAnimationEnd}
      >
        <div className="portfoli-card-img">
          <div className="img-box v2">
            <a
              className="tmp-scroll-trigger tmp-zoom-in animation-order-1"
              href={link}
              onAnimationEnd={handleAnimationEnd}
            >
              <img alt="Thumbnail" className="w-100" src={image} />
            </a>
          </div>
        </div>
        <div className="portfolio-card-content-wrap">
          <div className="content-left">
            <h3 className="portfolio-card-title">
              <a className="link" href={link}>
                {title}
              </a>
            </h3>
            <p className="portfoli-card-para">{desc}</p>
          </div>
          <a className="tmp-arrow-icon-btn" href={githubLink}>
            <div className="btn-inner">
              <i className="tmp-icon fa-solid fa-arrow-up-left"></i>
              <i className="tmp-icon-bottom fa-solid fa-arrow-up-left"></i>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default WorkSampleItem;
