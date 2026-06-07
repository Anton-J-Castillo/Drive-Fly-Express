"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animated-section";

const team = [
  {
    name: "Argz Castillo",
    role: "Co-Owner",
    bio: "Has experience working on cars due to working on project cars. Loves to work on any car and gives quality service to customers.",
    initials: "AC",
  },
  {
    name: "Sergio Mendoza",
    role: "Co-Owner",
    bio: "Currenty studying to become a mechanic with knowledge that you can trust with your cars.",
    initials: "SM",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Team() {
  return (
    <section id="team" className="py-20 px-4 md:px-8">
      <div className="container max-w-screen-2xl mx-auto">
        <AnimatedSection className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Meet Our Experts
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The passionate professionals behind our premium service.
          </p>
        </AnimatedSection>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {team.map((member) => (
            <motion.div key={member.name} variants={cardVariants}>
              <Card className="overflow-hidden bg-muted/40 border-none shadow-sm hover:shadow-md transition-shadow h-full">
                <CardHeader className="text-center pb-2">
                  <div className="flex justify-center mb-4">
                    <Avatar className="h-24 w-24 border-4 border-background shadow-xl">
                      <AvatarImage
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`}
                        alt={member.name}
                      />
                      <AvatarFallback>{member.initials}</AvatarFallback>
                    </Avatar>
                  </div>
                  <CardTitle>{member.name}</CardTitle>
                  <CardDescription className="font-medium text-primary">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground text-sm px-6 pb-6">
                  {member.bio}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
