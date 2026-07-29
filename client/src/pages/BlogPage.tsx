import React, { useState } from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { Search, Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

export const BlogPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Accounting', 'Tax & Compliance', 'Cash Flow', 'FinOps', 'Product Updates'];

  const posts = [
    {
      id: 1,
      title: 'Why Double-Entry Accounting is Essential for African SMEs in 2026',
      excerpt: 'Moving beyond single-entry cash logs. How automated journal entries prevent money leaks and streamline audit preparation.',
      category: 'Accounting',
      date: 'July 24, 2026',
      author: 'FinOps Team',
      featured: true,
    },
    {
      id: 2,
      title: 'Navigating Nigerian Business Tax: VAT, PAYE, and Withholding Tax',
      excerpt: 'A practical breakdown of statutory tax deductions, filing schedules, and how to maintain compliant digital records.',
      category: 'Tax & Compliance',
      date: 'July 18, 2026',
      author: 'Compliance Lead',
      featured: false,
    },
    {
      id: 3,
      title: '5 Warning Signs Your SME is Running Out of Cash (And How to Fix It)',
      excerpt: 'Recognizing cash flow distress before it halts operations. Strategies for monitoring working capital in real-time.',
      category: 'Cash Flow',
      date: 'July 10, 2026',
      author: 'Financial Advisor',
      featured: false,
    },
    {
      id: 4,
      title: 'Introducing SpendPilot 2.0: Double-Entry Ledger Engine & POS Reconciliation',
      excerpt: 'Announcing our biggest update yet: automatic debit/credit posting, POS wallet tracking, and custom Chart of Accounts.',
      category: 'Product Updates',
      date: 'July 02, 2026',
      author: 'Engineering',
      featured: false,
    },
  ];

  const filteredPosts = posts.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' ? true : p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = posts.find((p) => p.featured);

  return (
    <MarketingLayout
      title="SpendPilot FinOps Blog - Insights for Business Owners"
      description="Articles, accounting strategies, tax compliance guides, and cash flow advice for African entrepreneurs."
    >
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">The FinOps Dispatch</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Financial Insights for Growing SMEs
          </h1>
          <p className="text-slate-400 text-lg">
            Practical advice on cash flow management, tax compliance, and modern bookkeeping.
          </p>
        </div>

        {/* Search & Categories Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  selectedCategory === cat ? 'bg-sky-500 text-white' : 'bg-slate-950 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Featured Article */}
        {featuredPost && selectedCategory === 'All' && !searchTerm && (
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/40 border border-slate-800 rounded-3xl p-8 lg:p-12 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/20 px-3 py-1 rounded-full">
              Featured Article
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">{featuredPost.title}</h2>
            <p className="text-slate-300 text-base max-w-3xl">{featuredPost.excerpt}</p>
            <div className="flex items-center gap-4 text-xs text-slate-400 pt-2">
              <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {featuredPost.author}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {featuredPost.date}</span>
            </div>
          </div>
        )}

        {/* Grid of Articles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <div key={post.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 flex flex-col justify-between hover:border-sky-500/50 transition-colors">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  <Tag className="w-3 h-3" /> {post.category}
                </span>
                <h3 className="text-lg font-bold text-white leading-snug">{post.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{post.excerpt}</p>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-800/80">
                <span>{post.date}</span>
                <span className="text-sky-400 font-semibold flex items-center gap-1">Read Article <ArrowRight className="w-3.5 h-3.5" /></span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MarketingLayout>
  );
};
