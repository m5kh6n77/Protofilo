import { ExprienceItemType } from "@/types/resume";
import { handleAnimationEnd } from "@/utils/utils";

const ExprienceItem = (props: { item: ExprienceItemType }) => {
  const { desc, time, title, position } = props.item;
  return (
    <div className="col-lg-6 col-sm-6">
      <div
        className="education-experience-card tmponhover tmp-scroll-trigger tmp-fade-in animation-order-1"
        onAnimationEnd={handleAnimationEnd}
      >
        <h4 className="edu-sub-title">
          {title} ({time})
        </h4>
        <h2 className="edu-title">{position}</h2>
        <p className="edu-para">{desc}</p>
      </div>
    </div>
  );
};

export default ExprienceItem;
