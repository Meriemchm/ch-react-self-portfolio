import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ImageCarousel = ({ images, title }) => {
  if (images.length === 1) {
    return (
      <img
        src={images[0]}
        alt={`${title} screenshot`}
        className="w-full rounded-2xl border border-ink/[0.07]"
      />
    );
  }

  return (
    <div className="project-carousel">
      <Slider dots infinite speed={500} slidesToShow={1} slidesToScroll={1} arrows={false} adaptiveHeight>
        {images.map((img, idx) => (
          <div key={img}>
            <img
              src={img}
              alt={`${title} screenshot ${idx + 1} of ${images.length}`}
              className="w-full rounded-2xl border border-ink/[0.07]"
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageCarousel;
