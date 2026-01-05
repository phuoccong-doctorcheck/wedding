import { Link } from "react-router-dom";
import { ArrowRight, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1920&q=80"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      {/* Pattern Overlay */}
      <div className="absolute inset-0 bg-pattern opacity-10" />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center text-primary-foreground">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-foreground/10 mb-8">
            <Calendar className="w-10 h-10" />
          </div>

          {/* Heading */}
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-6">
            Sẵn sàng cho ngày <span className="italic">trọng đại?</span>
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Hãy để chúng tôi đồng hành cùng bạn trong việc tạo nên những tấm thiệp cưới 
            hoàn hảo nhất. Liên hệ ngay để được tư vấn miễn phí!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/lien-he">
              <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-6 text-base font-medium tracking-wider uppercase">
                Nhận tư vấn miễn phí
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <a href="tel:0909123456">
              <Button
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-6 text-base font-medium tracking-wider uppercase"
              >
                <Phone className="w-5 h-5 mr-2" />
                0909 123 456
              </Button>
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-12 border-t border-primary-foreground/20">
            <div className="text-center">
              <span className="font-heading text-3xl font-bold">100%</span>
              <p className="text-sm text-primary-foreground/80 mt-1">Hài lòng</p>
            </div>
            <div className="w-px h-12 bg-primary-foreground/20" />
            <div className="text-center">
              <span className="font-heading text-3xl font-bold">24/7</span>
              <p className="text-sm text-primary-foreground/80 mt-1">Hỗ trợ</p>
            </div>
            <div className="w-px h-12 bg-primary-foreground/20" />
            <div className="text-center">
              <span className="font-heading text-3xl font-bold">3-5</span>
              <p className="text-sm text-primary-foreground/80 mt-1">Ngày giao hàng</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;