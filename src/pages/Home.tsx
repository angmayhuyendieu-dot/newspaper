import NewsSlider from "../components/NewSlider";
import MainNewsSlider from "../components/MainNewsSlider";
import CategoryList from "../components/CategoryList";
import FeaturedNewsSlider from "../components/FeaturedNewsSlider";
import CategoryNewsSlider from "../components/CategoryNewsSlider";
import NewsWithSidebar from "../components/NewsWithSidebar";

export default function HomePage(): React.JSX.Element {
  return (
    <div className="flex flex-col gap-2">
      <NewsSlider />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 container mx-auto">
        <div className="lg:col-span-8">
          <MainNewsSlider />
        </div>
        <div className="lg:col-span-4">
          <CategoryList />
        </div>
      </div>

      <FeaturedNewsSlider />
      <CategoryNewsSlider />
      <NewsWithSidebar />
    </div>
  );
}
