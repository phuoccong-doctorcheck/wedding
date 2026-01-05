import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    id: 1,
    name: "Minh Anh & Đức Huy",
    date: "Tháng 12, 2024",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    content:
      "Thiệp cưới của chúng tôi đẹp hơn cả mong đợi! Đội ngũ tư vấn rất nhiệt tình, hỗ trợ chỉnh sửa theo ý tưởng riêng. Giao hàng đúng hẹn, đóng gói cẩn thận. Cảm ơn Hoàng Gia rất nhiều!",
    rating: 5,
  },
  {
    id: 2,
    name: "Thu Hà & Quang Minh",
    date: "Tháng 11, 2024",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    content:
      "Mẫu thiệp Vintage Romance thực sự rất tinh tế và sang trọng. Chất lượng giấy rất đẹp, in ấn sắc nét. Khách mời ai cũng khen đẹp. Rất hài lòng với dịch vụ!",
    rating: 5,
  },
  {
    id: 3,
    name: "Thanh Tâm & Hoàng Long",
    date: "Tháng 10, 2024",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    content:
      "Đây là lần thứ 2 mình đặt thiệp ở đây (lần đầu là cho em gái). Dịch vụ vẫn tuyệt vời như xưa. Giá cả hợp lý, chất lượng tốt. Highly recommend!",
    rating: 5,
  },
  {
    id: 4,
    name: "Ngọc Trâm & Văn Thành",
    date: "Tháng 9, 2024",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
    content:
      "Mình rất thích mẫu Modern Minimal, đơn giản nhưng tinh tế. Đội ngũ hỗ trợ chỉnh sửa nhanh chóng, in xong trước deadline. Cảm ơn các bạn nhiều!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-secondary text-secondary-foreground overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-body text-sm tracking-[0.2em] uppercase">
            Đánh giá từ khách hàng
          </span>
          <h2 className="font-heading text-4xl md:text-5xl mt-4 mb-6">
            Khách hàng <span className="text-primary italic">nói gì</span>
          </h2>
          <div className="w-24 h-0.5 bg-primary mx-auto" />
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Quote Icon */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2">
            <Quote className="w-16 h-16 text-primary/20" fill="currentColor" />
          </div>

          {/* Testimonial Card */}
          <div className="bg-secondary-foreground/5 backdrop-blur-sm rounded-lg p-8 md:p-12">
            <div className="flex flex-col items-center text-center">
              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-primary" fill="currentColor" />
                ))}
              </div>

              {/* Content */}
              <p className="text-lg md:text-xl leading-relaxed text-secondary-foreground/90 mb-8 italic">
                "{testimonials[currentIndex].content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonials[currentIndex].avatar}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary"
                />
                <div className="text-left">
                  <h4 className="font-heading text-lg text-primary">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-secondary-foreground/60 text-sm">
                    {testimonials[currentIndex].date}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all duration-300",
                    index === currentIndex
                      ? "bg-primary w-6"
                      : "bg-secondary-foreground/30 hover:bg-primary/50"
                  )}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;