import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80"
          alt="Thiệp cưới sang trọng"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 text-primary/20 animate-pulse">
        <Star className="w-8 h-8" fill="currentColor" />
      </div>
      <div className="absolute bottom-40 left-20 text-primary/30 animate-pulse" style={{ animationDelay: "0.5s" }}>
        <Star className="w-6 h-6" fill="currentColor" />
      </div>
      <div className="absolute top-40 right-40 text-primary/20 animate-pulse" style={{ animationDelay: "1s" }}>
        <Star className="w-10 h-10" fill="currentColor" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          {/* Tagline */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-primary" />
            <span className="text-primary font-body text-sm tracking-[0.2em] uppercase">
              Thiết kế & In ấn cao cấp
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-secondary-foreground leading-tight mb-6">
            Thiệp Cưới
            <br />
            <span className="text-primary italic">Hoàng Gia</span>
          </h1>

          {/* Description */}
          <p className="text-secondary-foreground/80 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
            Nâng tầm ngày trọng đại của bạn với những thiết kế thiệp cưới sang trọng, 
            tinh tế và đầy ý nghĩa. Hơn 500+ mẫu thiệp độc đáo chờ bạn khám phá.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-8 mb-10">
            <div className="text-center">
              <span className="font-heading text-3xl md:text-4xl text-primary font-bold">500+</span>
              <p className="text-secondary-foreground/70 text-sm mt-1">Mẫu thiệp</p>
            </div>
            <div className="w-px h-12 bg-primary/30" />
            <div className="text-center">
              <span className="font-heading text-3xl md:text-4xl text-primary font-bold">10+</span>
              <p className="text-secondary-foreground/70 text-sm mt-1">Năm kinh nghiệm</p>
            </div>
            <div className="w-px h-12 bg-primary/30" />
            <div className="text-center">
              <span className="font-heading text-3xl md:text-4xl text-primary font-bold">5000+</span>
              <p className="text-secondary-foreground/70 text-sm mt-1">Khách hàng</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/bo-suu-tap">
              <Button className="elegant-button group">
                Xem bộ sưu tập
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/dich-vu">
              <Button variant="outline" className="elegant-button-outline border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
                Báo giá nhanh
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-secondary-foreground/60">
        <span className="text-xs tracking-wider uppercase">Cuộn xuống</span>
        <div className="w-6 h-10 border-2 border-secondary-foreground/30 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-primary rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;