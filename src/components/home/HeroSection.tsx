import ImageSlideshow from "./ImageSlideshow";

interface Props{
  currentIndex:number
}

const HeroSection = ({currentIndex}:Props) => {
  return (
    <div>
      <ImageSlideshow currentIndex={currentIndex} />
    </div>
  );
};

export default HeroSection;
