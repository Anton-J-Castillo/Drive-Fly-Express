"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon, Loader2, User, CarFront, CalendarDays, MessageSquare, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase/client";
import { User as SupabaseUser } from "@supabase/supabase-js";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 digits.",
  }),
  service: z.string().min(1, {
    message: "Please select a service.",
  }),
  vehicleMake: z.string().min(1, {
    message: "Vehicle make is required.",
  }),
  vehicleModel: z.string().min(1, {
    message: "Vehicle model is required.",
  }),
  vehicleYear: z.string().regex(/^\d{4}$/, {
    message: "Please enter a valid 4-digit year.",
  }),
  vehicleType: z.string().min(1, {
    message: "Please select your vehicle type.",
  }),
  date: z.date(),
  time: z.string().min(1, {
    message: "A time slot is required.",
  }),
  notes: z.string().optional(),
});

// Mock available time slots
const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

export function Booking() {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      vehicleMake: "",
      vehicleModel: "",
      vehicleYear: "",
      vehicleType: "",
      notes: "",
    },
  });

  const [user, setUser] = useState<SupabaseUser | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        const u = session.user;
        const username = u.user_metadata?.username;
        const nameToUse = username || u.email?.split("@")[0] || "";
        if (!form.getValues("name")) {
          form.setValue("name", nameToUse);
        }
        if (!form.getValues("email")) {
          form.setValue("email", u.email || "");
        }
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        const u = session.user;
        const username = u.user_metadata?.username;
        const nameToUse = username || u.email?.split("@")[0] || "";
        if (!form.getValues("name")) {
          form.setValue("name", nameToUse);
        }
        if (!form.getValues("email")) {
          form.setValue("email", u.email || "");
        }
      } else {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, [form]);

  const selectedDate = useWatch({ control: form.control, name: "date" });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Failed to submit booking");
      }

      toast.success("Booking Confirmed!", {
        description: `We've sent a confirmation to ${values.email}.`,
      });
      form.reset();
    } catch (error) {
      console.error(error);
      toast.error("Submission Failed", {
        description: "Please try again or contact us directly.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="book" className="py-20 px-4 md:px-8 bg-muted/20">
      <motion.div
        className="container max-w-2xl mx-auto border rounded-2xl p-6 md:p-10 shadow-lg bg-card transition-all border-primary/15"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Book Your Service
          </h2>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            Provide your vehicle specifics and pick a slot. We&apos;ll get back to you with confirmation.
          </p>
        </motion.div>

        {/* Logged-in user chip */}
        {user && (
          <motion.div
            className="flex items-center gap-2 mb-6 px-4 py-2.5 rounded-xl bg-primary/8 border border-primary/20 text-sm"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
            <span className="text-muted-foreground">
              Booking as{" "}
              <span className="font-semibold text-foreground">
                {user.user_metadata?.username || user.email?.split("@")[0]}
              </span>
            </span>
          </motion.div>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            
            {/* SECTION 1: Contact Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                  <User className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-lg">Contact Information</h3>
              </div>

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="john@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="(555) 000-0000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* SECTION 2: Vehicle Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                  <CarFront className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-lg">Vehicle Specifics</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="vehicleMake"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Make</FormLabel>
                      <FormControl>
                        <Input placeholder="Toyota" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="vehicleModel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Model</FormLabel>
                      <FormControl>
                        <Input placeholder="RAV4" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="vehicleYear"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Year</FormLabel>
                      <FormControl>
                        <Input placeholder="2022" maxLength={4} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="vehicleType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vehicle Size / Type</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select vehicle class (for pricing)" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="regular">Regular (Sedan, Coupe, Hatchback - $100 detail)</SelectItem>
                        <SelectItem value="suv">SUV (Crossover, Mid-size SUV - $130 detail)</SelectItem>
                        <SelectItem value="truck">Truck / Large SUV / Van - $150 detail</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* SECTION 3: Service & Scheduling */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                  <CalendarDays className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-lg">Service & Appointment</h3>
              </div>

              <FormField
                control={form.control}
                name="service"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Service Required</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="detail">
                          Premium Detail (Regular: $100, SUV: $130, Truck: $150)
                        </SelectItem>
                        <SelectItem value="oil">
                          Synthetic Oil Change (From $89)
                        </SelectItem>
                        <SelectItem value="brake">
                          Brake Service (From $199)
                        </SelectItem>
                        <SelectItem value="consultation">
                          General Consultation
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="mb-1">Preferred Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal h-10",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date < new Date() || date < new Date("1900-01-01")
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {selectedDate && (
                  <FormField
                    control={form.control}
                    name="time"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Available Time Slots</FormLabel>
                        <FormControl>
                          <div className="grid grid-cols-2 gap-2">
                            {timeSlots.map((slot) => (
                              <Button
                                key={slot}
                                type="button"
                                variant={
                                  field.value === slot ? "default" : "outline"
                                }
                                className={cn(
                                  "text-xs h-9",
                                  field.value === slot &&
                                    "ring-1 ring-primary"
                                )}
                                onClick={() => field.onChange(slot)}
                              >
                                {slot}
                              </Button>
                            ))}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>
            </div>

            {/* SECTION 4: Notes */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-lg">Special Notes</h3>
              </div>

              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional Requests / Comments (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell us about special conditions (e.g. heavy pet hair, specific engine model, or drop-off location preference)"
                        className="resize-none min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button
              type="submit"
              className="w-full h-13 text-base font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:scale-[1.01] bg-gradient-to-r from-primary to-primary/80"
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Processing...
                </>
              ) : (
                "Confirm Booking Appointment"
              )}
            </Button>
          </form>
        </Form>
      </motion.div>
    </section>
  );
}
