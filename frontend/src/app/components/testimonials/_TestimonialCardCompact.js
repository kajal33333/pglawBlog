import { FaStar } from 'react-icons/fa';

export default function TestimonialCardCompact({ testimonial }) {
  const { name, date, rating, text, featured } = testimonial;
  
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div 
      className={`bg-white rounded-md p-3.5 shadow hover:shadow-lg transition-all duration-300 border ${
        featured 
          ? 'border-amber-300 bg-amber-50/30' 
          : 'border-gray-200'
      }`}
    >
      {/* Compact Header */}
      <div className="flex items-start gap-2.5 mb-2.5">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
          {getInitials(name)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-gray-900 text-sm truncate">{name}</h3>
            {featured && (
              <span className="inline-block bg-amber-500 text-white text-xs font-medium px-2 py-0.5 rounded">
                ⭐
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <div className="flex gap-0.5">
              {[...Array(rating)].map((_, index) => (
                <FaStar key={index} className="text-amber-500 w-3 h-3" />
              ))}
            </div>
            {date && <span className="text-xs text-gray-400">• {date}</span>}
          </div>
        </div>
      </div>

      {/* Compact Testimonial Text */}
      <p className="text-gray-700 leading-snug text-xs">
        {text}
      </p>
    </div>
  );
}
