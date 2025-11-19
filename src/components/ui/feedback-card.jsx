import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function FeedbackCard({ 
  name,
  role,
  avatar,
  quote,
  rating = 5,
  timeAgo = "2 days ago",
  className = "",
  ...props 
}) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-blue-200 dark:border-blue-500/30",
        className
      )}
      style={{
        backgroundColor: '#ffffff',
        borderColor: '#93c5fd',
        boxShadow: '0 10px 40px rgba(59, 130, 246, 0.2)'
      }}
      {...props}
    >
      {/* Header with Avatar and Name */}
      <div className="flex items-start space-x-4 mb-6">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          {avatar && typeof avatar === 'string' && avatar.startsWith('http') ? (
            <img 
              src={avatar} 
              alt={name}
              className="w-14 h-14 rounded-xl object-cover ring-2 ring-blue-300 dark:ring-blue-500"
              style={{ width: '3.5rem', height: '3.5rem', borderRadius: '0.75rem', objectFit: 'cover', border: '2px solid #93c5fd' }}
            />
          ) : (
            <div 
              className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg ring-2 ring-blue-300 dark:ring-blue-500"
              style={{
                width: '3.5rem',
                height: '3.5rem',
                borderRadius: '0.75rem',
                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '1.25rem',
                border: '2px solid #93c5fd',
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
              }}
            >
              {avatar || name?.charAt(0) || 'U'}
            </div>
          )}
        </div>

        {/* Name and Role */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate" style={{ color: '#1e293b', fontWeight: 700 }}>
            {name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 truncate" style={{ color: '#64748b', fontWeight: 500 }}>
            {role}
          </p>
        </div>
      </div>

      {/* Quote */}
      <blockquote className="mb-6">
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base" style={{ color: '#334155', fontSize: '1rem', lineHeight: '1.75' }}>
          "{quote}"
        </p>
      </blockquote>

      {/* Footer with Time and Rating */}
      <div className="flex items-center justify-between pt-4 border-t-2 border-blue-100 dark:border-gray-700" style={{ borderTopColor: '#dbeafe', paddingTop: '1rem' }}>
        {/* Time */}
        <span className="text-sm text-gray-600 dark:text-gray-400" style={{ color: '#64748b', fontWeight: 500 }}>
          {timeAgo}
        </span>

        {/* Rating */}
        <div className="flex items-center space-x-1">
          <span className="text-sm font-semibold text-gray-900 dark:text-white mr-1" style={{ color: '#1e293b', fontWeight: 700, fontSize: '0.95rem' }}>
            {rating.toFixed(1)}
          </span>
          <div className="flex">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                className={cn(
                  "w-4 h-4",
                  index < Math.floor(rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-gray-200 text-gray-200 dark:fill-gray-600 dark:text-gray-600"
                )}
                style={{
                  width: '1.1rem',
                  height: '1.1rem',
                  fill: index < Math.floor(rating) ? '#facc15' : '#e5e7eb',
                  color: index < Math.floor(rating) ? '#facc15' : '#e5e7eb'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default FeedbackCard;
