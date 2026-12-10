import { FaStar, FaUser } from "react-icons/fa";

export default function TestimonialCardWithAvatar({ testimonial }) {
  const { name, date, rating, text, featured } = testimonial;

  // Generate initials from name
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div
      className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 ${
        featured
          ? "border-amber-400 bg-gradient-to-br from-amber-50 to-white"
          : "border-gray-100"
      }`}
    >
      {/* Header with Avatar */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold shadow-md">
          {getInitials(name)}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{name}</h3>
          {date && <p className="text-sm text-gray-500">{date}</p>}
        </div>
      </div>

      {/* Rating Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, index) => (
          <FaStar key={index} className="text-amber-500 w-4 h-4" />
        ))}
      </div>

      {/* Testimonial Text */}
      <p className="text-gray-700 leading-relaxed">{text}</p>

      {/* Featured Badge */}
      {featured && (
        <div className="mt-4 pt-4 border-t border-amber-200">
          <span className="inline-flex items-center gap-2 bg-amber-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
            <FaStar className="w-3 h-3" />
            Featured Review
          </span>
        </div>
      )}
    </div>
  );
}
