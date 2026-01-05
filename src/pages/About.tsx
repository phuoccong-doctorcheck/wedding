import Layout from "@/components/layout/Layout";
import { Award, Users, Heart, CheckCircle } from "lucide-react";

const stats = [
  { value: "10+", label: "Năm kinh nghiệm" },
  { value: "500+", label: "Mẫu thiệp độc đáo" },
  { value: "5000+", label: "Khách hàng hài lòng" },
  { value: "50+", label: "Đối tác tin cậy" },
];

const values = [
  {
    icon: Award,
    title: "Chất lượng hàng đầu",
    description: "Sử dụng giấy cao cấp và công nghệ in ấn tiên tiến, đảm bảo mỗi sản phẩm đều hoàn hảo.",
  },
  {
    icon: Users,
    title: "Khách hàng là trung tâm",
    description: "Lắng nghe và thấu hiểu mọi yêu cầu, mang đến dịch vụ tư vấn tận tâm nhất.",
  },
  {
    icon: Heart,
    title: "Tâm huyết với nghề",
    description: "Mỗi tấm thiệp đều được tạo ra với tất cả tình yêu và sự chăm chút tỉ mỉ.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-muted/50 bg-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary font-body text-sm tracking-[0.2em] uppercase">
              Về chúng tôi
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">
              Câu chuyện <span className="text-primary italic">Hoàng Gia</span>
            </h1>
            <div className="section-divider mb-8" />
            <p className="text-muted-foreground text-lg leading-relaxed">
              Hơn 10 năm đồng hành cùng hàng ngàn cặp đôi trong ngày trọng đại, 
              Thiệp Cưới Hoàng Gia tự hào là địa chỉ tin cậy cho những ai đang tìm kiếm 
              sự hoàn hảo trong từng chi tiết.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=400&q=80"
                  alt="Thiệp cưới sang trọng"
                  className="w-full h-48 object-cover rounded-sm"
                />
                <img
                  src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=400&q=80"
                  alt="Thiệp cưới vintage"
                  className="w-full h-64 object-cover rounded-sm"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&q=80"
                  alt="Thiệp cưới hiện đại"
                  className="w-full h-64 object-cover rounded-sm"
                />
                <img
                  src="https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&q=80"
                  alt="Thiệp cưới lãng mạn"
                  className="w-full h-48 object-cover rounded-sm"
                />
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="text-primary font-body text-sm tracking-[0.2em] uppercase">
                Câu chuyện của chúng tôi
              </span>
              <h2 className="font-heading text-3xl md:text-4xl mt-4 mb-6">
                Từ đam mê đến <span className="text-primary italic">sứ mệnh</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Thiệp Cưới Hoàng Gia được thành lập từ năm 2014 bởi những người trẻ 
                  đam mê nghệ thuật và thiết kế. Xuất phát từ mong muốn mang đến những 
                  tấm thiệp cưới độc đáo, sang trọng mà vẫn mang đậm bản sắc văn hóa 
                  Việt Nam.
                </p>
                <p>
                  Qua hơn 10 năm hoạt động, chúng tôi đã phục vụ hơn 5.000 cặp đôi trên 
                  khắp cả nước, từ những đám cưới truyền thống đến hiện đại, từ đơn giản 
                  đến xa hoa.
                </p>
                <p>
                  Mỗi tấm thiệp không chỉ là lời mời, mà còn là khởi đầu của một câu 
                  chuyện tình yêu đẹp. Và chúng tôi vinh dự được là người kể câu chuyện đó.
                </p>
              </div>

              {/* Checkmarks */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                {["Thiết kế độc quyền", "Giấy cao cấp", "In ấn sắc nét", "Giao hàng nhanh"].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center text-primary-foreground">
                <span className="font-heading text-4xl md:text-5xl font-bold">
                  {stat.value}
                </span>
                <p className="text-primary-foreground/80 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary font-body text-sm tracking-[0.2em] uppercase">
              Giá trị cốt lõi
            </span>
            <h2 className="font-heading text-3xl md:text-4xl mt-4">
              Điều chúng tôi <span className="text-primary italic">theo đuổi</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="elegant-card p-8 text-center group hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <value.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <h3 className="font-heading text-xl mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary font-body text-sm tracking-[0.2em] uppercase">
              Đội ngũ của chúng tôi
            </span>
            <h2 className="font-heading text-3xl md:text-4xl mt-4">
              Những người tạo nên <span className="text-primary italic">Hoàng Gia</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Nguyễn Văn An", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80" },
              { name: "Trần Thị Bình", role: "Creative Director", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80" },
              { name: "Lê Minh Châu", role: "Lead Designer", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80" },
              { name: "Phạm Thu Dung", role: "Customer Success", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80" },
            ].map((member) => (
              <div key={member.name} className="text-center group">
                <div className="relative overflow-hidden rounded-sm mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
                </div>
                <h3 className="font-heading text-lg">{member.name}</h3>
                <p className="text-primary text-sm italic">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;