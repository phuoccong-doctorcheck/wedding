import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Check, FileText, Palette, Printer, Truck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Thiệp cưới truyền thống",
    description: "Mẫu thiệp mang đậm văn hóa Việt Nam với hoa văn tinh tế, màu đỏ - vàng chủ đạo.",
    price: "Từ 8,000đ/thiệp",
    image: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=500&q=80",
    features: ["Giấy mỹ thuật cao cấp", "In offset 4 màu", "Bao thư đi kèm", "Thiết kế theo yêu cầu"],
  },
  {
    title: "Thiệp cưới hiện đại",
    description: "Phong cách tối giản, thanh lịch với typography đẹp mắt và màu sắc tinh tế.",
    price: "Từ 10,000đ/thiệp",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=500&q=80",
    features: ["Giấy metallic/pearl", "In UV công nghệ cao", "Cắt laser tinh xảo", "Phụ kiện trang trí"],
  },
  {
    title: "Thiệp cưới cao cấp",
    description: "Dòng thiệp luxury với chất liệu đặc biệt, dập nổi, phủ nhũ vàng/bạc.",
    price: "Từ 20,000đ/thiệp",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=500&q=80",
    features: ["Giấy cotton 100%", "Dập nổi & phủ nhũ", "Seal sáp thủ công", "Hộp đựng sang trọng"],
  },
  {
    title: "Thiệp Save The Date",
    description: "Thiệp thông báo ngày cưới độc đáo, gửi trước cho khách mời biết lịch.",
    price: "Từ 5,000đ/thiệp",
    image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=500&q=80",
    features: ["Kích thước nhỏ gọn", "Thiết kế sáng tạo", "In nhanh 24h", "Combo giảm giá"],
  },
];

const process = [
  { icon: FileText, title: "Tư vấn & Chọn mẫu", description: "Trao đổi ý tưởng và chọn mẫu phù hợp" },
  { icon: Palette, title: "Thiết kế & Duyệt", description: "Thiết kế theo yêu cầu và chỉnh sửa" },
  { icon: Printer, title: "In ấn", description: "Sản xuất với công nghệ hiện đại" },
  { icon: Truck, title: "Giao hàng", description: "Đóng gói cẩn thận, giao tận nơi" },
];

const paperTypes = [
  { value: "standard", label: "Giấy mỹ thuật", multiplier: 1 },
  { value: "pearl", label: "Giấy pearl", multiplier: 1.3 },
  { value: "metallic", label: "Giấy metallic", multiplier: 1.5 },
  { value: "cotton", label: "Giấy cotton cao cấp", multiplier: 2 },
];

const printTypes = [
  { value: "offset", label: "In offset", multiplier: 1 },
  { value: "uv", label: "In UV", multiplier: 1.2 },
  { value: "foil", label: "In ép nhũ", multiplier: 1.5 },
  { value: "emboss", label: "Dập nổi", multiplier: 1.8 },
];

const Services = () => {
  const [quantity, setQuantity] = useState([200]);
  const [paperType, setPaperType] = useState("standard");
  const [printType, setPrintType] = useState("offset");

  const basePrice = 8000;
  const paperMultiplier = paperTypes.find((p) => p.value === paperType)?.multiplier || 1;
  const printMultiplier = printTypes.find((p) => p.value === printType)?.multiplier || 1;

  const unitPrice = Math.round(basePrice * paperMultiplier * printMultiplier);
  const totalPrice = unitPrice * quantity[0];

  // Discount tiers
  let discount = 0;
  if (quantity[0] >= 500) discount = 15;
  else if (quantity[0] >= 300) discount = 10;
  else if (quantity[0] >= 200) discount = 5;

  const finalPrice = Math.round(totalPrice * (1 - discount / 100));

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-muted/50 bg-pattern">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary font-body text-sm tracking-[0.2em] uppercase">
              Dịch vụ của chúng tôi
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl mt-4 mb-6">
              Dịch vụ in ấn <span className="text-primary italic">thiệp cưới</span>
            </h1>
            <div className="section-divider mb-8" />
            <p className="text-muted-foreground text-lg leading-relaxed">
              Đa dạng dịch vụ từ thiệp truyền thống đến hiện đại, từ đơn giản đến cao cấp. 
              Chúng tôi có đủ để đáp ứng mọi nhu cầu của bạn.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card
                key={service.title}
                className="elegant-card overflow-hidden group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="aspect-square lg:aspect-auto overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 lg:p-8 flex flex-col justify-center">
                    <h3 className="font-heading text-2xl mb-2">{service.title}</h3>
                    <p className="text-primary font-medium mb-4">{service.price}</p>
                    <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-primary flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link to="/lien-he">
                      <Button className="elegant-button w-full">
                        Đặt ngay
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Calculator */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-primary font-body text-sm tracking-[0.2em] uppercase">
                Tính giá nhanh
              </span>
              <h2 className="font-heading text-3xl md:text-4xl mt-4 mb-4">
                Báo giá <span className="text-primary italic">tức thì</span>
              </h2>
              <p className="text-secondary-foreground/70">
                Chọn các thông số để xem giá ước tính. Giá chính xác sẽ được xác nhận khi tư vấn.
              </p>
            </div>

            <div className="bg-secondary-foreground/5 rounded-lg p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column - Options */}
                <div className="space-y-6">
                  {/* Quantity Slider */}
                  <div className="space-y-4">
                    <Label className="text-secondary-foreground">
                      Số lượng: <span className="text-primary font-bold">{quantity[0]} thiệp</span>
                    </Label>
                    <Slider
                      value={quantity}
                      onValueChange={setQuantity}
                      min={50}
                      max={1000}
                      step={50}
                      className="py-4"
                    />
                    <div className="flex justify-between text-xs text-secondary-foreground/60">
                      <span>50</span>
                      <span>500</span>
                      <span>1000</span>
                    </div>
                  </div>

                  {/* Paper Type */}
                  <div className="space-y-2">
                    <Label className="text-secondary-foreground">Loại giấy</Label>
                    <Select value={paperType} onValueChange={setPaperType}>
                      <SelectTrigger className="bg-transparent border-secondary-foreground/20 text-secondary-foreground">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {paperTypes.map((paper) => (
                          <SelectItem key={paper.value} value={paper.value}>
                            {paper.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Print Type */}
                  <div className="space-y-2">
                    <Label className="text-secondary-foreground">Kiểu in</Label>
                    <Select value={printType} onValueChange={setPrintType}>
                      <SelectTrigger className="bg-transparent border-secondary-foreground/20 text-secondary-foreground">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {printTypes.map((print) => (
                          <SelectItem key={print.value} value={print.value}>
                            {print.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Right Column - Price Summary */}
                <div className="bg-primary/10 rounded-lg p-6 space-y-4">
                  <h3 className="font-heading text-xl text-primary mb-4">Tóm tắt báo giá</h3>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-foreground/70">Đơn giá:</span>
                    <span>{unitPrice.toLocaleString()}đ/thiệp</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-foreground/70">Số lượng:</span>
                    <span>{quantity[0]} thiệp</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-foreground/70">Tạm tính:</span>
                    <span>{totalPrice.toLocaleString()}đ</span>
                  </div>
                  
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-400">
                      <span>Giảm giá ({discount}%):</span>
                      <span>-{(totalPrice - finalPrice).toLocaleString()}đ</span>
                    </div>
                  )}
                  
                  <div className="border-t border-secondary-foreground/20 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Thành tiền:</span>
                      <span className="font-heading text-2xl text-primary">
                        {finalPrice.toLocaleString()}đ
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-secondary-foreground/50 mt-4">
                    * Giá trên chưa bao gồm VAT và phí thiết kế. Liên hệ để được báo giá chính xác.
                  </p>

                  <Link to="/lien-he" className="block mt-6">
                    <Button className="elegant-button w-full">
                      Nhận báo giá chi tiết
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary font-body text-sm tracking-[0.2em] uppercase">
              Quy trình làm việc
            </span>
            <h2 className="font-heading text-3xl md:text-4xl mt-4">
              4 bước để có thiệp cưới <span className="text-primary italic">hoàn hảo</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={step.title} className="text-center relative">
                {/* Connector Line */}
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-px bg-primary/30" />
                )}
                
                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                    <step.icon className="w-7 h-7" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-heading text-lg mt-4 mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;