import React, { FC } from 'react';

interface ImgProps {}

const Img: FC<ImgProps & React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>> = (
    props
) => {
    return <img {...props} />;
};

export default Img;
