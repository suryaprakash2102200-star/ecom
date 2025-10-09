'use client';

export default function CustomerTestimonials() {
  const testimonials = [
    {
      quote: "Sukizyme products have transformed my health. I feel more energized and balanced.",
      author: "Sarah Miller"
    },
    {
      quote: "I love knowing that I'm using products that are safe and effective. Sukizyme is my go-to for all my healthcare needs.",
      author: "David Johnson"
    },
    {
      quote: "The quality of Sukizyme products is unmatched. I've seen a significant improvement in my overall well-being.",
      author: "Emily Clark"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          What Our Customers Say
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-lg">
              <blockquote className="text-gray-700 mb-4 italic">
                "{testimonial.quote}"
              </blockquote>
              <cite className="text-gray-900 font-semibold">
                - {testimonial.author}
              </cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
