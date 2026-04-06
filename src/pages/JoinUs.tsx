import { useState } from "react";
import { motion } from "framer-motion";
import { Send, ExternalLink } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MatrixRain from "@/components/MatrixRain";
import ScrollProgress from "@/components/ScrollProgress";
import MagneticButton from "@/components/MagneticButton";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  studyProgram: z.string().trim().min(2, "Study program is required").max(200),
  interest: z.string().trim().min(2, "Please tell us your interest").max(500),
  motivation: z.string().trim().min(10, "Tell us more about your motivation").max(1000),
});

type FormData = z.infer<typeof formSchema>;

const JoinUs = () => {
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(formSchema) });

  const onSubmit = (data: FormData) => {
    setSubmitted(true);
    toast({
      title: "Application Submitted!",
      description: `Thanks ${data.name}, we'll reach out via ${data.email}.`,
    });
  };

  return (
    <div className="min-h-screen bg-background relative">
      <MatrixRain />
      <ScrollProgress />
      <Navbar />

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <p className="font-mono text-primary text-sm mb-2">~/join</p>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground glow-text mb-4">
              Join <span className="text-primary">NFCC</span>
            </h1>
            <p className="text-muted-foreground max-w-xl">
              Ready to dive into cybersecurity? Fill out the form below and become part of our community.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="border border-primary/30 rounded-lg bg-card/60 backdrop-blur-sm p-10 text-center"
            >
              <div className="text-5xl mb-4">🛡️</div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Application Received!</h2>
              <p className="text-muted-foreground font-mono text-sm">
                &gt; status: <span className="text-primary">pending_review</span><br />
                &gt; We'll contact you soon.
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              onSubmit={handleSubmit(onSubmit)}
              className="border border-border rounded-lg bg-card/60 backdrop-blur-sm p-8 space-y-6"
            >
              <div className="space-y-2">
                <Label htmlFor="name" className="font-mono text-sm text-foreground">$ name</Label>
                <Input id="name" placeholder="Your full name" {...register("name")} className="bg-muted/50 border-border focus:border-primary" />
                {errors.name && <p className="text-xs text-destructive font-mono">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="font-mono text-sm text-foreground">$ email</Label>
                <Input id="email" type="email" placeholder="you@email.com" {...register("email")} className="bg-muted/50 border-border focus:border-primary" />
                {errors.email && <p className="text-xs text-destructive font-mono">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="studyProgram" className="font-mono text-sm text-foreground">$ study_program</Label>
                <Input id="studyProgram" placeholder="e.g. Computer Science" {...register("studyProgram")} className="bg-muted/50 border-border focus:border-primary" />
                {errors.studyProgram && <p className="text-xs text-destructive font-mono">{errors.studyProgram.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="interest" className="font-mono text-sm text-foreground">$ interest</Label>
                <Input id="interest" placeholder="e.g. Penetration Testing, Forensics, CTF" {...register("interest")} className="bg-muted/50 border-border focus:border-primary" />
                {errors.interest && <p className="text-xs text-destructive font-mono">{errors.interest.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="motivation" className="font-mono text-sm text-foreground">$ motivation</Label>
                <Textarea id="motivation" placeholder="Why do you want to join NFCC?" rows={4} {...register("motivation")} className="bg-muted/50 border-border focus:border-primary" />
                {errors.motivation && <p className="text-xs text-destructive font-mono">{errors.motivation.message}</p>}
              </div>

              <MagneticButton>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-bold font-mono flex items-center justify-center gap-2 hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)] transition-shadow disabled:opacity-50"
                >
                  <Send className="h-4 w-4" /> Submit Application
                </button>
              </MagneticButton>

              <div className="text-center pt-2">
                <a
                  href="https://forms.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  Or register via Google Form <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </motion.form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JoinUs;
