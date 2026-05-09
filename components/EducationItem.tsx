import { EducationItemType } from "@/types/resume";
import { handleAnimationEnd } from "@/utils/utils";

const EducationItem = (props: { item: EducationItemType }) => {
  const { date, desc, title, degree, university } = props.item;
  return (
    <div
      className="experience-content tmp-scroll-trigger tmp-fade-in animation-order-1"
      onAnimationEnd={handleAnimationEnd}
    >
      <p className="ex-subtitle">{degree}</p>
      <h2 className="ex-name">{title}</h2>
      <h3 className="ex-title">{university}</h3>
      <h3 className="ex-title">{date}</h3>
      <p className="ex-para">{desc}</p>
    </div>
  );
};

export default EducationItem;
