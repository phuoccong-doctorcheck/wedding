import { Palette, Award, Clock, Shield } from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "Thiết kế độc đáo",
    description: "Mỗi mẫu thiệp đều được thiết kế riêng biệt, mang đậm dấu ấn cá nhân của cặp đôi.",
  },
  {
    icon: Award,
    title: "Chất lượng cao cấp",
    description: "Sử dụng giấy cao cấp và công nghệ in ấn tiên tiến nhất, đảm bảo độ sắc nét hoàn hảo.",
  },
  {
    icon: Clock,
    title: "Giao hàng nhanh chóng",
    description: "Cam kết giao hàng đúng hẹn, hỗ trợ giao hàng toàn quốc trong vòng 3-5 ngày.",
  },
  {
    icon: Shield,
    title: "Bảo hành chất lượng",
    description: "Đổi trả miễn phí nếu sản phẩm không đạt yêu cầu về chất lượng in ấn.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-muted/50 bg-pattern">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-body text-sm tracking-[0.2em] uppercase">
            Tại sao chọn chúng tôi
          </span>
          <h2 className="font-heading text-4xl md:text-5xl mt-4 mb-6">
            Giá trị <span className="text-primary italic">khác biệt</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="elegant-card p-8 text-center group hover:-translate-y-2 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-heading text-xl mb-3 group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;