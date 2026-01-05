import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="text-primary">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20 5L25 15L35 17L28 24L29 35L20 30L11 35L12 24L5 17L15 15L20 5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                  <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-xl font-semibold tracking-wide">
                  Thiệp Cưới
                </span>
                <span className="font-heading text-sm text-primary italic -mt-1">
                  Hoàng Gia
                </span>
              </div>
            </div>
            <p className="text-secondary-foreground/80 text-sm leading-relaxed">
              Chuyên thiết kế và in ấn thiệp cưới cao cấp. Với hơn 10 năm kinh nghiệm, 
              chúng tôi tự hào mang đến những sản phẩm tinh tế và sang trọng nhất cho ngày trọng đại của bạn.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Youtube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-heading text-lg font-semibold text-primary">Liên kết nhanh</h3>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                Trang chủ
              </Link>
              <Link to="/gioi-thieu" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                Giới thiệu
              </Link>
              <Link to="/dich-vu" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                Dịch vụ
              </Link>
              <Link to="/bo-suu-tap" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                Bộ sưu tập
              </Link>
              <Link to="/lien-he" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                Liên hệ
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="font-heading text-lg font-semibold text-primary">Dịch vụ</h3>
            <nav className="flex flex-col gap-3">
              <span className="text-sm text-secondary-foreground/80">Thiệp cưới truyền thống</span>
              <span className="text-sm text-secondary-foreground/80">Thiệp cưới hiện đại</span>
              <span className="text-sm text-secondary-foreground/80">Thiệp cưới cao cấp</span>
              <span className="text-sm text-secondary-foreground/80">Thiệp Save The Date</span>
              <span className="text-sm text-secondary-foreground/80">Menu & Thank You Card</span>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="font-heading text-lg font-semibold text-primary">Liên hệ</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-secondary-foreground/80">
                  123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:0909123456" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  0909 123 456
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:info@thiepcuoihoanggia.vn" className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors">
                  info@thiepcuoihoanggia.vn
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm text-secondary-foreground/80">
                  <p>Thứ 2 - Thứ 7: 8:00 - 18:00</p>
                  <p>Chủ nhật: 9:00 - 16:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-secondary-foreground/60">
            <p>© 2024 Thiệp Cưới Hoàng Gia. Tất cả quyền được bảo lưu.</p>
            <div className="flex items-center gap-6">
              <span className="hover:text-primary cursor-pointer transition-colors">Chính sách bảo mật</span>
              <span className="hover:text-primary cursor-pointer transition-colors">Điều khoản sử dụng</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;