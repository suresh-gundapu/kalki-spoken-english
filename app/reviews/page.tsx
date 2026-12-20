'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Send, CheckCircle2, Star, ArrowLeft, ArrowRight } from 'lucide-react';

interface Review {
  name: string;
  rating: number;
  message: string;
  createdAt: string;
}

const REVIEWS_PER_PAGE = 10;

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    fetchReviews(currentPage);
  }, [currentPage]);

  const fetchReviews = async (page: number) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/get-reviews?page=${page}`);
      const data = await res.json();
      setReviews(data.reviews || []);
      setTotalCount(data.totalCount || 0);
    } catch (error) {
      console.error('Failed to fetch reviews', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (rating === 0) {
      alert('Please select a star rating.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/submit-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, rating }),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: '', message: '' });
        setRating(0);
        setCurrentPage(1);
        fetchReviews(1);
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Failed to submit review', error);
    } finally {
      setSubmitting(false);
    }
  };

  const totalPages = Math.ceil(totalCount / REVIEWS_PER_PAGE);
  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              Student Voices
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mt-2">
              Student <span className="text-gold-gradient">Reviews</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Review Form */}
            <div className="lg:col-span-5 luxury-card rounded-3xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-white mb-2">Leave a Review</h2>
              <p className="text-sm text-zinc-400 mb-6">
                Share your learning experience with KAL-KI Spoken English.
              </p>

              {submitted && (
                <div className="mb-5 p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>Thank you for your review!</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#09090b] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-2">
                    Your Rating
                  </label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={28}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="cursor-pointer transition-transform hover:scale-110"
                        fill={star <= (hoverRating || rating) ? '#d4af37' : 'none'}
                        stroke="#d4af37"
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Your Review
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    placeholder="Write your experience here..."
                    className="w-full px-4 py-3 rounded-xl bg-[#09090b] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37] text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold w-full py-3.5 rounded-full text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>

            {/* Reviews List */}
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl font-bold text-white">What Our Students Say</h2>

              {loading && (
                <div className="luxury-card rounded-2xl p-8 text-center text-zinc-400">
                  Loading reviews...
                </div>
              )}

              {!loading && reviews.length === 0 && (
                <div className="luxury-card rounded-2xl p-8 text-center text-zinc-400">
                  No reviews yet. Be the first to share your experience!
                </div>
              )}

              <div className="space-y-4">
                {reviews.map((review, index) => (
                  <div key={index} className="luxury-card rounded-2xl p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-white">{review.name}</h3>
                      <div className="flex gap-0.5">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} size={15} fill="#d4af37" stroke="#d4af37" />
                        ))}
                        {[...Array(5 - review.rating)].map((_, i) => (
                          <Star key={i} size={15} stroke="#52525b" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">{review.message}</p>
                    {review.createdAt && (
                      <div className="text-xs text-zinc-500">
                        {new Date(review.createdAt).toLocaleDateString('en-IN')}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {totalCount > REVIEWS_PER_PAGE && (
                <div className="flex items-center justify-between pt-4">
                  <button
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={!hasPrevPage}
                    className="px-5 py-2.5 rounded-full text-sm font-medium border border-[#d4af37]/40 text-[#f3d98b] hover:bg-[#d4af37]/15 disabled:opacity-40 inline-flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" /> Previous
                  </button>
                  <span className="text-xs sm:text-sm text-zinc-400">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={!hasNextPage}
                    className="px-5 py-2.5 rounded-full text-sm font-medium border border-[#d4af37]/40 text-[#f3d98b] hover:bg-[#d4af37]/15 disabled:opacity-40 inline-flex items-center gap-2"
                  >
                    Next <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}