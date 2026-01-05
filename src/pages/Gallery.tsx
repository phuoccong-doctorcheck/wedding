import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { X, ZoomIn, Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  { id: "all", name: "Tất cả" },
  { id: "traditional", name: "Truyền thống" },
  { id: "modern", name: "Hiện đại" },
  { id: "vintage", name: "Vintage" },
  { id: "minimal", name: "Tối giản" },
  { id: "luxury", name: "Cao cấp" },
];

const galleryItems = [
  {
    id: 1,
    name: "Royal Red",
    category: "traditional",
    image: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=800&q=80",
    price: "12,000đ",
  },
  {
    id: 2,
    name: "Golden Elegance",
    category: "luxury",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&q=80",
    price: "25,000đ",
  },
  {
    id: 3,
    name: "Pure White",
    category: "minimal",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80",
    price: "10,000đ",
  },
  {
    id: 4,
    name: "Floral Dream",
    category: "vintage",
    image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=800&q=80",
    price: "15,000đ",
  },
  {
    id: 5,
    name: "Modern Love",
    category: "modern",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    price: "13,000đ",
  },
  {
    id: 6,
    name: "Classic Gold",
    category: "traditional",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80",
    price: "14,000đ",
  },
  {
    id: 7,
    name: "Rustic Charm",
    category: "vintage",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
    price: "11,000đ",
  },
  {
    id: 8,
    name: "Blush Pink",
    category: "modern",
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
    price: "12,000đ",
  },
  {
    id: 9,
    name: "Diamond Luxury",
    category: "luxury",
    image: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=800&q=80",
    price: "30,000đ",
  },
  {
    id: 10,
    name: "Simple Elegance",
    category: "minimal",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&q=80",
    price: "9,000đ",
  },
  {
    id: 11,
    name: "Vietnamese Heritage",
    category: "traditional",
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80",
    price: "15,000đ",
  },
  {
    id: 12,
    name: "Botanical Garden",
    category: "vintage",
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&q=80",
    price: "14,000đ",
  },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  const navigateImage = (direction: "prev" | "next") => {
    if (!selectedImage) return;
    const currentIndex = filteredItems.findIndex((item) => item.id === selectedImage.id);
    const newIndex =
      direction === "prev"
        ? (currentIndex - 1 + filteredItems.length) % filteredItems.length
        : (currentIndex + 1) % filteredItems.length;
    setSelectedImage(filteredItems[newIndex]);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-muted/50 bg-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary font-body text-sm tracking-[0.2em] uppercase">
              Bộ sưu tập
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">
              Mẫu thiệp <span className="text-primary italic">nổi bật</span>
            </h1>
            <div className="section-divider mb-8" />
            <p className="text-muted-foreground text-lg leading-relaxed">
              Khám phá hơn 500+ mẫu thiệp cưới độc đáo, từ truyền thống đến hiện đại, 
              phù hợp với mọi phong cách và ngân sách.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 border-b border-border sticky top-16 bg-background/95 backdrop-blur-md z-30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === category.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-sm elegant-card"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Image */}
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                      favorites.includes(item.id)
                        ? "bg-red-500 text-white"
                        : "bg-background/80 backdrop-blur-sm text-foreground hover:bg-red-500 hover:text-white"
                    )}
                    aria-label="Thêm vào yêu thích"
                  >
                    <Heart
                      className="w-5 h-5"
                      fill={favorites.includes(item.id) ? "currentColor" : "none"}
                    />
                  </button>
                  <button
                    onClick={() => setSelectedImage(item)}
                    className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    aria-label="Xem chi tiết"
                  >
                    <ZoomIn className="w-5 h-5" />
                  </button>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-primary text-xs tracking-wider uppercase">
                    {categories.find((c) => c.id === item.category)?.name}
                  </span>
                  <h3 className="font-heading text-lg text-secondary-foreground mt-1">
                    {item.name}
                  </h3>
                  <p className="text-secondary-foreground/80 text-sm">{item.price}</p>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-primary-foreground text-xs px-3 py-1 tracking-wider uppercase">
                    {categories.find((c) => c.id === item.category)?.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button className="elegant-button-outline">Xem thêm mẫu thiệp</Button>
          </div>
        </div>
      </section>

      {/* Lightbox Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 bg-secondary border-none">
          {selectedImage && (
            <div className="relative">
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-background transition-colors"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={() => navigateImage("prev")}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-background transition-colors"
                aria-label="Ảnh trước"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigateImage("next")}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-background transition-colors"
                aria-label="Ảnh sau"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Image */}
              <img
                src={selectedImage.image}
                alt={selectedImage.name}
                className="w-full max-h-[70vh] object-contain"
              />

              {/* Info */}
              <div className="p-6 bg-secondary text-secondary-foreground">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-primary text-sm tracking-wider uppercase">
                      {categories.find((c) => c.id === selectedImage.category)?.name}
                    </span>
                    <h3 className="font-heading text-2xl mt-1">{selectedImage.name}</h3>
                    <p className="text-secondary-foreground/70">{selectedImage.price}</p>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => toggleFavorite(selectedImage.id)}
                      className={cn(
                        "px-4 py-2 rounded-sm flex items-center gap-2 transition-colors",
                        favorites.includes(selectedImage.id)
                          ? "bg-red-500 text-white"
                          : "bg-secondary-foreground/10 hover:bg-red-500/20"
                      )}
                    >
                      <Heart
                        className="w-4 h-4"
                        fill={favorites.includes(selectedImage.id) ? "currentColor" : "none"}
                      />
                      Yêu thích
                    </button>
                    <Link to="/lien-he">
                      <Button className="elegant-button">Yêu cầu báo giá</Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Gallery;