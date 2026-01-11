import CarouselHome from "./carousel";
import React from 'react';
import FeaturedProducts from "./featuredProducts";

function HOME(props) {
    return (
        <>
        <CarouselHome/>
        <FeaturedProducts/>
        </>
    );
}

export default HOME;