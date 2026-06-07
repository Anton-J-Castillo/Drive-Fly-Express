"use client";

import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { Star, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animated-section";

interface Review {
  id: number;
  name: string;
  rating: number;
  date: string;
  text: string;
  img?: string;
  isVerified?: boolean;
}

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [filter, setFilter] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  // Form State
  const [newRating, setNewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [newName, setNewName] = useState("");
  const [newText, setNewText] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Check for user
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
  }, []);

  // Autofill name when dialog opens
  useEffect(() => {
    if (isDialogOpen && user && !newName) {
      const username = user.user_metadata?.username;
      if (username) {
        setNewName(username);
      } else if (user.email) {
        setNewName(user.email.split("@")[0]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDialogOpen, user]);

  // Fetch Reviews
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data, error } = await supabase
          .from("reviews")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Error fetching reviews:", error.message, error.details);
          toast.error("Failed to load reviews", {
            description: "If this error persists, please ensure your Supabase database is active and unpaused in your dashboard.",
          });
        } else if (data) {
          const mappedReviews = data.map(
            (r: {
              id: number;
              name: string;
              rating: number;
              text: string;
              created_at: string;
              image_url?: string;
              user_id?: string;
            }) => ({
              id: r.id,
              name: r.name,
              rating: r.rating,
              date: new Date(r.created_at).toLocaleDateString(),
              text: r.text,
              img:
                r.image_url ||
                `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(r.name)}`,
              isVerified: !!r.user_id,
            })
          );
          setReviews(mappedReviews);
        }
      } catch (err) {
        console.error("Fetch reviews exception:", err);
        toast.error("Failed to load reviews", {
          description: "Database connection failed. Please ensure your Supabase project is active and unpaused.",
        });
      }
      setIsLoading(false);
    };

    fetchReviews();

    const channel = supabase
      .channel("realtime reviews")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "reviews" },
        (payload) => {
          const newReview = payload.new as {
            id: number;
            name: string;
            rating: number;
            text: string;
            created_at: string;
            image_url?: string;
            user_id?: string;
          };
          setReviews((prev) => [
            {
              id: newReview.id,
              name: newReview.name,
              rating: newReview.rating,
              date: new Date(newReview.created_at).toLocaleDateString(),
              text: newReview.text,
              img:
                newReview.image_url ||
                `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(newReview.name)}`,
              isVerified: !!newReview.user_id,
            },
            ...prev,
          ]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const filteredReviews = filter
    ? reviews.filter((r) => r.rating === filter)
    : reviews;

  // Calculate stats
  const totalReviews = reviews.length;
  const averageRating =
    totalReviews > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(
          1
        )
      : "0.0";

  const ratingCounts = {
    5: reviews.filter((r) => r.rating === 5).length,
    4: reviews.filter((r) => r.rating === 4).length,
    3: reviews.filter((r) => r.rating === 3).length,
    2: reviews.filter((r) => r.rating === 2).length,
    1: reviews.filter((r) => r.rating === 1).length,
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newRating === 0) {
      toast.error("Please select a star rating.");
      return;
    }
    if (!newName.trim()) {
      toast.error("Please enter your name.");
      return;
    }

    try {
      // Insert into Supabase
      const insertData: {
        name: string;
        rating: number;
        text: string;
        user_id?: string;
      } = {
        name: newName,
        rating: newRating,
        text: newText,
      };

      if (user) {
        insertData.user_id = user.id;
      }

      const { error } = await supabase.from("reviews").insert(insertData);

      if (error) {
        toast.error("Failed to submit review", {
          description: error.message || "Database connection error. If this persists, please ensure your Supabase database is active and unpaused.",
        });
        return;
      }
    } catch (err) {
      console.error("Submit review exception:", err);
      toast.error("Failed to submit review", {
        description: "Network connection failed. Please ensure your Supabase project is unpaused.",
      });
      return;
    }

    setIsDialogOpen(false);
    toast.success("Review Submitted", {
      description: "Thank you for your feedback!",
    });

    // Reset form
    setNewName("");
    setNewText("");
    setNewRating(0);
  };

  return (
    <section id="reviews" className="py-20 px-4 md:px-8 bg-muted/30">
      <div className="container max-w-screen-2xl mx-auto">
        <AnimatedSection className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Customer Reviews
          </h2>
        </AnimatedSection>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Summary Column */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-2">
              <div className="text-5xl font-bold">{averageRating}</div>
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "w-6 h-6 fill-current",
                      i >= Math.round(Number(averageRating)) &&
                        "text-muted stroke-muted-foreground"
                    )}
                  />
                ))}
              </div>
              <p className="text-muted-foreground">
                {totalReviews} verified ratings
              </p>
            </div>

            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((stars) => (
                <button
                  key={stars}
                  onClick={() => setFilter(filter === stars ? null : stars)}
                  className={cn(
                    "flex items-center gap-4 w-full group hover:opacity-80 transition-opacity",
                    filter === stars && "ring-2 ring-primary rounded-sm p-1"
                  )}
                  disabled={totalReviews === 0}
                >
                  <span className="text-sm font-medium w-3">{stars}</span>
                  <Star className="w-4 h-4 text-muted-foreground" />
                  <Progress
                    value={
                      totalReviews > 0
                        ? (ratingCounts[stars as keyof typeof ratingCounts] /
                            totalReviews) *
                          100
                        : 0
                    }
                    className="h-2"
                  />
                  <span className="text-sm text-muted-foreground w-8 text-right">
                    {totalReviews > 0
                      ? Math.round(
                          (ratingCounts[stars as keyof typeof ratingCounts] /
                            totalReviews) *
                            100
                        )
                      : 0}
                    %
                  </span>
                </button>
              ))}
            </div>

            <div className="pt-4">
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full">
                    Write a customer review
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Write a Review</DialogTitle>
                    <DialogDescription>
                      Share your experience with Temecula Auto Detailing.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    {/* Live Avatar Preview */}
                    <div className="flex flex-col items-center justify-center gap-2 pb-2">
                      <Avatar className="h-16 w-16 border-2 border-primary/20 shadow-md">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(newName.trim() || "Guest")}`} />
                        <AvatarFallback>{(newName.trim() || "G")[0]}</AvatarFallback>
                      </Avatar>
                      <p className="text-xs font-medium text-muted-foreground">
                        Your Generated Profile Preview
                      </p>
                    </div>

                    <div className="flex justify-center gap-1 text-yellow-500 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={cn(
                            "w-8 h-8 cursor-pointer transition-colors",
                            (hoverRating || newRating) >= star
                              ? "fill-current text-yellow-500"
                              : "fill-none stroke-muted-foreground"
                          )}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setNewRating(star)}
                        />
                      ))}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="name">Your Name</Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="review">Your Review</Label>
                      <Textarea
                        id="review"
                        placeholder="Tell us what you liked or didn't like."
                        value={newText}
                        onChange={(e) => setNewText(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit">Submit Review</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Reviews List Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b">
              <h3 className="font-semibold text-lg">
                {filter ? `${filter} Star Reviews` : "Top Reviews"}
              </h3>
              {filter && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFilter(null)}
                >
                  Clear Filter
                </Button>
              )}
            </div>

            <div className="space-y-4">
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="rounded-xl border border-border/50 bg-card p-5 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full skeleton-shimmer" />
                        <div className="space-y-1.5 flex-1">
                          <div className="h-3.5 w-28 rounded skeleton-shimmer" />
                          <div className="h-3 w-20 rounded skeleton-shimmer" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 w-full rounded skeleton-shimmer" />
                        <div className="h-3 w-4/5 rounded skeleton-shimmer" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredReviews.length > 0 ? (
                filteredReviews.map((review) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-xl border border-border/50 bg-card p-5 space-y-3 hover:border-primary/20 hover:shadow-sm transition-all duration-200"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 ring-2 ring-border/50">
                        <AvatarImage src={review.img} />
                        <AvatarFallback className="text-sm font-bold">{review.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold text-sm truncate">{review.name}</span>
                          {review.isVerified && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/20">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              Verified User
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="flex text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={cn(
                                  "w-3.5 h-3.5 fill-current",
                                  i >= review.rating && "text-muted-foreground/30 fill-none"
                                )}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {review.date}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{review.text}</p>
                  </motion.div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
                  <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center">
                    <Star className="h-7 w-7 text-muted-foreground/40" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium">
                      {totalReviews === 0 ? "No reviews yet" : "No reviews match this filter"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {totalReviews === 0
                        ? "Be the first to share your experience!"
                        : "Try a different star rating filter."}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
