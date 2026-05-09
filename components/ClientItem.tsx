import { ClientItemType } from "@/types/clients";
import { handleAnimationEnd } from "@/utils/utils";

const ClientItem = (props: { item: ClientItemType; index: number }) => {
  const { item, index } = props;
  const { desc, img, name, position } = item;
  return (
    <div
      className={`swiper-slide tmp-scroll-trigger animation-order-${index + 1}`}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="client-testimonial-card-wrap">
        <div className="client-card-head">
          <div className="client-info">
            <div className="client-img">
              <img alt="" src={img || "/assets/images/profile/defualt.png"} />
            </div>
            <div className="client-details">
              <h3 className="client-title">{name}</h3>
              <p className="client-para">{position}</p>
            </div>
          </div>
          <div className="tmp-star">
            <ul>
              <li>
                <i className="fa-solid fa-star"></i>
              </li>
              <li>
                <i className="fa-solid fa-star"></i>
              </li>
              <li>
                <i className="fa-solid fa-star"></i>
              </li>
              <li>
                <i className="fa-solid fa-star"></i>
              </li>
              <li>
                <i className="fa-solid fa-star"></i>
              </li>
            </ul>
          </div>
        </div>
        <p className="client-para">{desc}</p>
        <div className="quat-logo">
          <img alt="quat-logo" src="assets/images/testimonial/quat-logo.svg" />
        </div>
      </div>
    </div>
  );
};

export default ClientItem;
