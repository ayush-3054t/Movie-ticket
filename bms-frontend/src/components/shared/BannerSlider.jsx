import Slider from "react-slick";
import { banners } from "../../utils/constants";

const BannerSlider = () => {
  const settings = {
    centerMode: true,
    centerPadding: "120px",
    slidesToShow: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 700,
    arrows: true,
    dots: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          centerPadding: "48px",
        },
      },
      {
        breakpoint: 640,
        settings: {
          centerMode: false,
          centerPadding: "0px",
          arrows: false,
        },
      },
    ],
  };

  return (
    <div className="w-full bg-[#f5f5f5] py-4 md:py-6 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-2 sm:px-4">
        <Slider {...settings}>
          {banners.map((banner, i) => (
            <div key={i} className="px-1.5 sm:px-2">
              <div className="w-full aspect-[21/9] sm:aspect-[24/9] max-h-[360px] rounded-xl overflow-hidden bg-gray-900 shadow-sm">
                <img
                  src={banner}
                  alt={`Featured banner ${i + 1}`}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default BannerSlider;
