import { Link } from 'react-router-dom'
import { Clock, Calendar, ArrowLeft } from 'lucide-react'
import { formatDate, getCategoryBadge } from '../utils/helpers'

export default function ArticleCard({ post, viewMode = 'grid' }) {
  const badgeStyle = getCategoryBadge(post.category)

  if (viewMode === 'list') {
    return (
      <article className="card group">
        <Link
          to={`/blog/${post.slug}`}
          className="flex flex-col md:flex-row items-stretch"
        >
          <div className="relative md:w-80 h-56 md:h-auto shrink-0 img-zoom bg-[#111]">
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span
              className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md ${badgeStyle}`}
            >
              {post.category}
            </span>
          </div>

          <div className="flex-1 p-6 md:p-7 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-4 text-xs text-neutral-400 mb-3">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-orange-400" />
                  {post.readTime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-orange-400" />
                  {formatDate(post.date)}
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-extrabold text-white group-hover:text-orange-400 transition-colors mb-2.5">
                {post.title}
              </h3>

              <p className="text-neutral-400 text-sm md:text-base leading-relaxed line-clamp-2 mb-4">
                {post.excerpt}
              </p>

              {post.tags && (
                <div className="flex flex-wrap gap-2">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full bg-[#1e1e1e] border border-[#2c2c2c] text-neutral-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#262626] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-9 h-9 rounded-full object-cover border border-[#333]"
                />
                <div>
                  <p className="text-sm font-bold text-white">
                    {post.author.name}
                  </p>
                  <p className="text-xs text-neutral-500">{post.author.role}</p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-400">
                <span>اقرأ المقال</span>
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </Link>
      </article>
    )
  }

  return (
    <article className="card group flex flex-col h-full">
      <Link to={`/blog/${post.slug}`} className="flex flex-col h-full">
        <div className="relative h-52 img-zoom bg-[#111] shrink-0">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-transparent opacity-80" />
          <span
            className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md ${badgeStyle}`}
          >
            {post.category}
          </span>
        </div>

        <div className="p-6 flex flex-col flex-1 justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 text-xs text-neutral-400 mb-3">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-orange-400" />
                {post.readTime}
              </span>
              <span>•</span>
              <span>{formatDate(post.date)}</span>
            </div>

            <h3 className="text-lg font-extrabold text-white group-hover:text-orange-400 transition-colors leading-snug mb-2 line-clamp-2">
              {post.title}
            </h3>

            <p className="text-neutral-400 text-sm leading-relaxed line-clamp-2">
              {post.excerpt}
            </p>
          </div>

          <div className="pt-4 border-t border-[#262626] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-9 h-9 rounded-full object-cover border border-[#333] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">
                  {post.author.name}
                </p>
                <p className="text-xs text-neutral-500 truncate">
                  {post.author.role}
                </p>
              </div>
            </div>

            <span className="w-9 h-9 rounded-full bg-[#1e1e1e] border border-[#2c2c2c] group-hover:bg-orange-500 group-hover:border-orange-500 text-neutral-400 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
              <ArrowLeft className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}
