import 'bootstrap/dist/css/bootstrap.min.css';
import { Carousel } from 'react-bootstrap';
import accessories from "../imgs/accessories.jpg"
import laptops from "../imgs/laptops.jpg"
import phones from "../imgs/phones.jpg"

const ImgStyles = {
    "maxHeight": '500px',
};
const CarouselHome = () => {
    return ( 
        <Carousel>
            <Carousel.Item interval={1000}>
                <img
                className="d-block w-100"
                src= {accessories}
                alt="First slide"
                style={ImgStyles}
                />
                <Carousel.Caption>
                <h3>Accessories</h3>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item interval={500}>
                <img
                className="d-block w-100"
                src={laptops}
                alt="Second slide"
                style={ImgStyles}
                />
                <Carousel.Caption>
                <h3>Laptops</h3>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img
                className="d-block w-100"
                src={phones}
                alt="Third slide"
                style={ImgStyles}
                />
                <Carousel.Caption>
                <h3>Phones</h3>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
     );
}
 
export default CarouselHome;
