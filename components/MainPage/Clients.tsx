"use client";

import { handleAnimationEnd } from "@/utils/utils";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/free-mode";
import { clients } from "@/data/clients";
import ClientItem from "../ClientItem";

const Clients = () => {
  return (
    <section
      className="clients-testimonial-area tmp-section-gapTop"
      id="clients"
    >
      <div className="section-head mb--50">
        <div
          className="section-sub-title center-title tmp-scroll-trigger tmp-fade-in animation-order-1"
          onAnimationEnd={handleAnimationEnd}
        >
          <span className="subtitle">نظرات همکاران و کارفرمایان</span>
        </div>

        <h2
          className="title split-collab tmp-scroll-trigger tmp-fade-in animation-order-2"
          onAnimationEnd={handleAnimationEnd}
        >
          تجربه همکاری از نگاه کارفرمایان
        </h2>

        <p
          className="description section-sm tmp-scroll-trigger tmp-fade-in animation-order-3"
          onAnimationEnd={handleAnimationEnd}
        >
          بخشی از بازخورد کارفرمایانی که در پروژه‌های مختلف طراحی و توسعه وب با
          ما
          <br />
          همکاری داشته‌اند. رضایت آن‌ها نشان‌دهنده کیفیت، دقت و تعهد ما در اجرای
          پروژه‌هاست.
        </p>
      </div>

      <div className="client-testimonial-swiper position-relative">
        <Swiper
          modules={[FreeMode, Pagination, Autoplay]}
          spaceBetween={30}
          freeMode={true}
          centeredSlides={true}
          loop={true}
          autoHeight={false}
          slidesPerView={2.5}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            el: ".tmp-swiper-pagination-01",
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
              centeredSlides: true,
            },
            767: {
              slidesPerView: 2,
              centeredSlides: true,
            },
            1024: {
              slidesPerView: 2.5,
            },
          }}
          className="testimonial-swiper-v2"
        >
          {clients.map((item, index) => (
            <SwiperSlide key={index}>
              <ClientItem item={item} index={index} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="tmp-swiper-pagination tmp-swiper-pagination-01"></div>
      </div>
    </section>
  );
};

export default Clients;
