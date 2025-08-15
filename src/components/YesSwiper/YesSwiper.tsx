import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import './style.css';

import { Navigation, EffectCreative } from 'swiper/modules';

interface Props {
    slides: React.ReactNode[]; // Correct type for an array of React nodes
}

const YesSwiper: React.FC<Props> = ({ slides }) => {
    return (
        <Swiper
            grabCursor={true}
            navigation={{
                prevEl: '.yes-swiper-prev-button',
                nextEl: '.yes-swiper-next-button'
            }}
            effect={'creative'}
            creativeEffect={{
                prev: {
                    shadow: false,
                    translate: ['-100%', 0, 0]
                },
                next: {
                    translate: ['100%', 0, -100]
                }
            }}
            modules={[Navigation, EffectCreative]}
            className="mySwiper bg-transparent"
        >
            {slides.map((item, index) => (
                <SwiperSlide key={index} className="card">
                    {item}
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

export default YesSwiper;
