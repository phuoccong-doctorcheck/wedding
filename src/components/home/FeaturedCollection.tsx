import { Link } from "react-router-dom";
import { ArrowRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const collections = [
  {
    id: 1,
    name: "Royal Elegance",
    category: "Sang trọng",
    image: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=600&q=80",
    price: "Từ 15,000đ",
  },
  {
    id: 2,
    name: "Vintage Romance",
    category: "Cổ điển",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=600&q=80",
    price: "Từ 12,000đ",
  },
  {
    id: 3,
    name: "Modern Minimal",
    category: "Tối giản",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80",
    price: "Từ 10,000đ",
  },
  {
    id: 4,
    name: "Floral Dream",
    category: "Lãng mạn",
    image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=600&q=80",
    price: "Từ 13,000đ",
  },
];

const FeaturedCollection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="text-primary font-body text-sm tracking-[0.2em] uppercase">
              Bộ sưu tập nổi bật
            </span>
            <h2 className="font-heading text-4xl md:text-5xl mt-4">
              Mẫu thiệp <span className="text-primary italic">yêu thích</span>
            </h2>
          </div>
          <Link
            to="/bo-suu-tap"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            Xem tất cả
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Collection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((item, index) => (
            <Link
              key={item.id}
              to="/bo-suu-tap"
              className="group relative overflow-hidden rounded-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-primary text-xs tracking-wider uppercase">
                  {item.category}
                </span>
                <h3 className="font-heading text-xl text-secondary-foreground mt-1 mb-2">
                  {item.name}
                </h3>
                <p className="text-secondary-foreground/80 text-sm">{item.price}</p>
              </div>

              {/* Favorite Button */}
              <button
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                aria-label="Thêm vào yêu thích"
              >
                <Heart className="w-5 h-5" />
              </button>

              {/* Category Tag */}
              <div className="absolute top-4 left-4">
                <span className="bg-primary text-primary-foreground text-xs px-3 py-1 tracking-wider uppercase">
                  {item.category}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/bo-suu-tap">
            <Button className="elegant-button-outline">
              Khám phá 500+ mẫu thiệp
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;