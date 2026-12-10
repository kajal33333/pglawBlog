import TestimonialCardCompact from "./TestimonialCardCompact";

export default function TestimonialGridCompact({ testimonials }) {
  return (
    <section className="py-10 bg-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {testimonials.map((testimonial) => (
            <TestimonialCardCompact
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
