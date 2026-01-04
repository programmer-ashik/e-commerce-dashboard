"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import Box from "./Box";
import { Icons } from "@/app/share/constant/Icons/Icons";

const DashboardBox = () => {
  return (
    <div>
      <Swiper
        slidesPerView={1} // default for mobile
        spaceBetween={20} // gap between boxes
        navigation={true}
        modules={[Navigation]}
        className='mySwiper'
        breakpoints={{
          768: {
            // md screens
            slidesPerView: 2,
            spaceBetween: 25,
          },
          1024: {
            // lg screens
            slidesPerView: 2,
            spaceBetween: 30,
          },
        }}
      >
        <SwiperSlide>
          <Box title='New Order' icon={Icons.gift} counts={[1, 300]} />
        </SwiperSlide>
        <SwiperSlide>
          <Box title='Sales' icon={Icons.sales} counts={[1, 300]} />
        </SwiperSlide>
        <SwiperSlide>
          <Box
            title='Revenue'
            icon={Icons.finance}
            counts={[1, 300]}
            progress={false}
          />
        </SwiperSlide>
        <SwiperSlide>
          <Box title='Total Users' icon={Icons.users} counts={[1, 300]} />
        </SwiperSlide>
        <SwiperSlide>
          <Box title='New Order' icon={Icons.gift} counts={[1, 300]} />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default DashboardBox;
