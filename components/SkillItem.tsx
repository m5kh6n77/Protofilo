import { SkillItemType } from "@/types/resume";
import { motion } from "framer-motion";

const SkillItem = (props: { item: SkillItemType }) => {
  const { title, percentage } = props.item;
  return (
    <div className="progress-charts">
      <h6 className="heading heading-h6">{title}</h6>

      <div className="progress">
        <motion.div
          className="progress-bar"
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <span className="percent-label">{percentage}٪</span>
        </motion.div>
      </div>
    </div>
  );
};

export default SkillItem;
