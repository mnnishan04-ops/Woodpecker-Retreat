import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { insertInquirySchema } from "@shared/schema";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { BookingModal } from "@/components/BookingModal";
import { 
  Volume2, VolumeX, MapPin, Coffee, Droplets, Map, CheckCircle2, 
  Thermometer, Flame, Sunrise, Users, Tent, Info, Calendar, UserPlus, MessageSquare,
  Star, Quote, Camera, Plus, Instagram, Mail, Phone, Compass, ArrowRight, Facebook
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useReviews, useCreateReview } from "@/hooks/use-reviews";
import { useToast } from "@/hooks/use-toast";
import { insertReviewSchema, type InsertReview } from "@shared/schema";

// Import local assets
import heroImg from "@assets/IMG-20260303-WA0031_1772845898479.jpg";
import familyRoomImg from "@assets/IMG-20260303-WA0032_1772845898296.jpg";
import plantationRoomImg from "@assets/IMG-20260303-WA0024_1772845898560.jpg";
import groupRoomImg from "@assets/IMG-20260303-WA0030_1772845898342.jpg";
import campfireImg from "@assets/IMG-20260303-WA0027_1772845898390.jpg";
import waterfallImg from "@assets/1543954058_44797851_2571112446248834_7097048030569824256_o_257_1772845898083.jpg";
import exteriorImg from "@assets/IMG-20260303-WA0026_1772845898438.jpg";
import gardenImg from "@assets/IMG-20260303-WA0023_1772845898631.jpg";
import gazeboImg1 from "@assets/IMG-20260303-WA0034_1772846413394.jpg";
import gazeboImg2 from "@assets/IMG-20260303-WA0035_1772846432370.jpg";

// New hero image
import newHeroImg from "@assets/Screenshot_2026-03-09-09-06-42-62_680d03679600f7af0b4c700c6b27_1773027591337.jpg";

// River/Stream assets
import riverImg1 from "@assets/IMG-20260303-WA0033_1773027616318.jpg";
import riverImg2 from "@assets/IMG-20260303-WA0023_1773027616362.jpg";
import riverImg3 from "@assets/IMG-20260303-WA0021_1773027616385.jpg";

// Experience assets
import irpuFallsImg from "@assets/1543954058_44797851_2571112446248834_7097048030569824256_o_257_1772845898083.jpg";
import nagarholeSafariImg from "@assets/karnataka-has-suspended-safaris-at-bandipur-and-nagarhole-tige_1772845898108.jpg";
import brahmagiriTrekImg from "@assets/brahmagiri1_1772845898128.jpg";

// Virtual Tour assets
import vtImg1 from "@assets/IMG-20260303-WA0036_1772845898151.jpg";
import vtImg2 from "@assets/IMG-20260303-WA0037_1772845898180.jpg";
import vtImg3 from "@assets/IMG-20260303-WA0034_1772845898216.jpg";
import vtImg4 from "@assets/IMG-20260303-WA0033_1772845898255.jpg";
import vtImg5 from "@assets/IMG-20260303-WA0031_1772845898479.jpg";
import vtImg6 from "@assets/IMG-20260303-WA0025_1772845898521.jpg";
import vtImg7 from "@assets/IMG-20260303-WA0022_1772845898594.jpg";
import vtImg8 from "@assets/IMG-20260303-WA0021_1772845898671.jpg";
import vtImg9 from "@assets/IMG-20260303-WA0018_1772845898702.jpg";

// Reusable animated container
const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

// Panoramic Tour Component
const PanoramicTour = () => {
  const [activeTab, setActiveTab] = useState(0);
  const panoramas = [
    { img: vtImg1, title: "Property Entrance", desc: "Welcome to The Woodpecker Homestay." },
    { img: vtImg2, title: "Estate Path", desc: "A walk through our coffee plantations." },
    { img: vtImg3, title: "Outdoor Seating", desc: "Perfect for morning coffee and birdwatching." },
    { img: vtImg4, title: "Riverside View", desc: "The calming Kutta river right at our edge." },
    { img: vtImg5, title: "Bedroom", desc: "Comfortable and cozy rooms for a restful stay." },
    { img: vtImg6, title: "Veranda", desc: "Relax and enjoy the forest breeze." },
    { img: vtImg7, title: "Lush Exteriors", desc: "Surrounded by nature on all sides." },
    { img: vtImg8, title: "River Bank", desc: "Private access to the natural stream." },
    { img: vtImg9, title: "Main Cottage", desc: "Traditional architecture with modern comfort." }
  ];

  return (
    <div className="space-y-10">
      <div className="relative aspect-[21/9] rounded-[2.5rem] overflow-hidden border border-white/10 group shadow-2xl bg-black">
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full"
        >
          <motion.div 
            className="w-[120%] h-full flex"
            animate={{ x: ["-10%", "0%", "-10%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            <img src={panoramas[activeTab].img} className="w-full h-full object-cover" alt="Panorama" />
          </motion.div>
        </motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        <div className="absolute bottom-8 left-8 right-8 z-10 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3 bg-accent px-4 py-1.5 rounded-full w-fit">
              <Compass className="w-4 h-4 text-white animate-spin-slow" />
              <span className="text-white font-medium uppercase tracking-[0.2em] text-[10px]">360° Immersive Experience</span>
            </div>
            <h3 className="font-display text-3xl text-white">{panoramas[activeTab].title}</h3>
            <p className="text-white/70 max-w-lg text-sm">{panoramas[activeTab].desc}</p>
          </div>
          
          <div className="flex gap-2">
            {panoramas.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setActiveTab(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${activeTab === i ? 'w-12 bg-accent' : 'w-3 bg-white/20 hover:bg-white/40'}`}
              />
            ))}
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2">
        {panoramas.map((p, i) => (
          <button 
            key={i} 
            onClick={() => setActiveTab(i)}
            className={`group relative aspect-video rounded-xl overflow-hidden border transition-all duration-500 ${activeTab === i ? 'border-accent ring-2 ring-accent/20' : 'border-white/5 grayscale hover:grayscale-0'}`}
          >
            <img src={p.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={p.title} />
            <div className={`absolute inset-0 transition-opacity duration-500 ${activeTab === i ? 'bg-transparent' : 'bg-black/40 group-hover:bg-transparent'}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const { toast } = useToast();
  const { data: reviews = [] } = useReviews();
  const createReview = useCreateReview();

  const reviewForm = useForm<InsertReview>({
    resolver: zodResolver(insertReviewSchema),
    defaultValues: {
      name: "",
      rating: 5,
      comment: "",
      photoUrl: "",
    },
  });

  function onReviewSubmit(values: InsertReview) {
    createReview.mutate(values, {
      onSuccess: () => {
        toast({ title: "Review Submitted", description: "Thank you for your feedback!" });
        reviewForm.reset();
      },
    });
  }

  // Handle scroll for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle audio toggle
  const toggleSound = () => {
    if (!audioRef.current) {
      // Mock nature audio (using a public domain or placeholder source if we had one)
      // Since we don't have a real audio file guaranteed, we just toggle state and visually indicate
      audioRef.current = new Audio("https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=forest-with-small-river-birds-and-nature-field-recording-6735.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
    }
    
    if (soundEnabled) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setSoundEnabled(!soundEnabled);
  };

  const openModal = () => setIsModalOpen(true);

  // Inquiry Form
  const form = useForm<z.infer<typeof insertInquirySchema>>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      dates: "",
      guests: 2,
      message: "",
    },
  });

  const createInquiry = useCreateInquiry();

  function onSubmit(values: z.infer<typeof insertInquirySchema>) {
    createInquiry.mutate(values, {
      onSuccess: () => form.reset(),
    });
  }

  return (
    <div className="min-h-screen bg-background text-foreground woodpecker-gradient overflow-hidden">
      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Sticky Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-background/90 backdrop-blur-md py-4 shadow-xl border-b border-white/5' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
          <div className="font-display text-2xl font-medium tracking-wider text-white">
            The Woodpecker
          </div>
          <div className="flex items-center gap-8">
            <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/70 uppercase tracking-widest">
              <a href="#" className="hover:text-accent transition-colors">Home</a>
              <a href="#about" className="hover:text-accent transition-colors">About</a>
              <a href="#rooms" className="hover:text-accent transition-colors">Rooms</a>
              <a href="#tour" className="hover:text-accent transition-colors">Virtual Tour</a>
              <a href="#experiences" className="hover:text-accent transition-colors">Experiences</a>
              <a href="#reviews" className="hover:text-accent transition-colors">Reviews</a>
              <a href="#location" className="hover:text-accent transition-colors">Location</a>
            </div>
            <button 
              onClick={toggleSound}
              className="hidden md:flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <Button 
              onClick={() => setIsModalOpen(true)}
              className="bg-accent hover:bg-accent/80 text-white rounded-full px-6 py-5 shadow-lg hover:shadow-accent/20 transition-all"
            >
              Reserve
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <img 
            src={newHeroImg} 
            alt="The Woodpecker Homestay Property" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/90" />
          <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
          <FadeIn>
            <span className="inline-block text-accent text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-4 opacity-90">
              Riverside Retreat • Coorg
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight tracking-tight">
              The Woodpecker Homestay
            </h1>
            <div className="h-[1px] w-32 bg-accent/40 mx-auto mb-8 shadow-[0_0_10px_rgba(180,140,80,0.3)]" />
            <p className="text-xl md:text-2xl text-white/80 font-light tracking-wide mb-12 max-w-2xl mx-auto leading-relaxed">
              Wake up to flowing waters, whispering trees, and the rhythm of the wild.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsModalOpen(true)} 
                className="px-10 py-4 rounded-full bg-accent text-white text-lg font-medium shadow-xl shadow-accent/20 hover:bg-accent/90 transition-all w-full sm:w-auto"
              >
                Reserve Your Stay
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-10 py-4 rounded-full border border-white/20 text-white hover:bg-white/5 transition-all text-lg font-medium backdrop-blur-sm w-full sm:w-auto"
              >
                Explore the Retreat
              </motion.button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-8">Where Nature Meets Comfort</h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
              Nestled in the heart of Manchalli Village & Post, South Kodagu (Kutta – 571250), 
              The Woodpecker Homestay is surrounded by lush coffee plantations and blessed with a 
              natural swimming stream. It is a sanctuary designed for those who seek the authentic 
              Coorg experience, undisturbed by the rush of the modern world.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 border-y border-white/5 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Droplets />, title: "Riverside Setting", desc: "Private access to a natural stream" },
              { icon: <Tent />, title: "Peaceful Stay", desc: "Limited rooms for ultimate privacy" },
              { icon: <Coffee />, title: "Coorg Food", desc: "Authentic, home-style local cuisine" },
              { icon: <Map />, title: "Prime Location", desc: "Close to major tourist attractions" }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1} className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-white/5 transition-colors">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-accent mb-6">
                  {item.icon}
                </div>
                <h3 className="font-display text-xl text-white mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Tagline Strip */}
      <section className="py-20 bg-primary/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <FadeIn>
            <p className="font-display text-3xl md:text-5xl text-white italic leading-tight">
              "Not just a stay. A pause between the forest and the river."
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Stay Options */}
      <section id="rooms" className="py-24 px-6 max-w-7xl mx-auto">
        <FadeIn className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Stay Options</h2>
          <div className="h-px w-16 bg-accent mx-auto" />
        </FadeIn>

        <div className="space-y-32">
          {/* Room 1 */}
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <FadeIn className="w-full lg:w-1/2">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden relative shadow-2xl shadow-black/40 group">
                <img src={familyRoomImg} alt="Riverside Family Room" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 border border-white/10 rounded-3xl" />
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="w-full lg:w-1/2 space-y-6">
              <h3 className="font-display text-3xl md:text-4xl text-white">Riverside Family Room</h3>
              <p className="text-lg text-muted-foreground">
                Spacious and airy, ideal for families. Located close to the natural stream, this room offers comfortable bedding, a constant plantation breeze, and a deeply peaceful atmosphere.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Stream proximity</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Family-sized bedding</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Plantation breeze</li>
              </ul>
            <Button 
              onClick={() => setIsModalOpen(true)}
              className="bg-accent hover:bg-accent/80 text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-accent/20 transition-all"
            >
              Reserve Riverside Room
            </Button>
            </FadeIn>
          </div>

          {/* Room 2 */}
          <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
            <FadeIn className="w-full lg:w-1/2">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden relative shadow-2xl shadow-black/40 group">
                <img src={plantationRoomImg} alt="Plantation View Room" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 border border-white/10 rounded-3xl" />
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="w-full lg:w-1/2 space-y-6">
              <h3 className="font-display text-3xl md:text-4xl text-white">Plantation View Room</h3>
              <p className="text-lg text-muted-foreground">
                Cozy and greenery-facing, perfectly tailored for couples or small families seeking calm mornings and quiet surroundings among the coffee plants.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Lush greenery views</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Ideal for couples</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Quiet & serene</li>
              </ul>
            <Button 
              onClick={() => setIsModalOpen(true)}
              className="bg-accent hover:bg-accent/80 text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-accent/20 transition-all"
            >
              Reserve Plantation Room
            </Button>
            </FadeIn>
          </div>

          {/* Room 3 */}
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <FadeIn className="w-full lg:w-1/2">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden relative shadow-2xl shadow-black/40 group">
                <img src={groupRoomImg} alt="Group Retreat Room" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 border border-white/10 rounded-3xl" />
              </div>
            </FadeIn>
            <FadeIn delay={0.2} className="w-full lg:w-1/2 space-y-6">
              <h3 className="font-display text-3xl md:text-4xl text-white">Group Retreat Room</h3>
              <p className="text-lg text-muted-foreground">
                Designed for friends and larger groups with multiple bedding arrangements. Well-ventilated and highly comfortable for shared stays and making memories.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Multiple beds</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Well-ventilated</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-accent" /> Large floor space</li>
              </ul>
            <Button 
              onClick={() => setIsModalOpen(true)}
              className="bg-accent hover:bg-accent/80 text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-accent/20 transition-all"
            >
              Reserve Group Room
            </Button>
            </FadeIn>
          </div>
        </div>

        {/* Capacity Panel */}
        <FadeIn delay={0.4} className="mt-24">
          <div className="glass-panel rounded-3xl p-8 md:p-12 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/10" />
            <div className="relative z-10">
              <h4 className="font-display text-2xl text-white mb-2">Property Capacity</h4>
              <p className="text-muted-foreground">Exclusive and limited for your peace of mind</p>
            </div>
            <div className="relative z-10 flex flex-wrap justify-center gap-6 md:gap-12">
              <div className="text-center">
                <span className="block text-3xl font-display text-white mb-1">4</span>
                <span className="text-sm text-accent uppercase tracking-wider">Total Rooms</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-display text-white mb-1">12</span>
                <span className="text-sm text-accent uppercase tracking-wider">Standard Beds</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-display text-white mb-1">6</span>
                <span className="text-sm text-accent uppercase tracking-wider">Extra Beds</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl font-display text-white mb-1">18</span>
                <span className="text-sm text-accent uppercase tracking-wider">Max Guests</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Virtual Tour Section */}
      <section id="tour" className="py-24 px-6 bg-secondary/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Virtual Forest Tour</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Immerse yourself in our riverside sanctuary with our interactive panoramic experience.</p>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <PanoramicTour />
          </FadeIn>
        </div>
      </section>

      {/* Tariff Section */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <FadeIn>
          <div className="bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 rounded-3xl p-10 md:p-14 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
            
            <h2 className="font-display text-3xl md:text-4xl text-white mb-8">Tariff & Inclusions</h2>
            
            <div className="text-5xl md:text-6xl font-display text-accent mb-6 flex justify-center items-end gap-2">
              ₹2,500 <span className="text-xl text-muted-foreground font-sans mb-2">/ person</span>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6 text-left max-w-2xl mx-auto mt-12">
              <div className="space-y-4 bg-background/40 p-6 rounded-2xl">
                <h4 className="text-white font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent" /> Included
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Breakfast and Dinner</li>
                  <li>• 24-hour hot water</li>
                  <li>• Access to natural stream</li>
                  <li>• Morning/evening coffee/tea & snacks</li>
                </ul>
              </div>
              
              <div className="space-y-4 bg-background/40 p-6 rounded-2xl">
                <h4 className="text-white font-medium flex items-center gap-2">
                  <Info className="w-5 h-5 text-accent" /> Important Notes
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Kids above 7 fully charged</li>
                  <li>• Lunch available at extra cost</li>
                  <li>• Starters available on pre-order</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-12">
              <Button onClick={() => setIsModalOpen(true)} className="bg-accent hover:bg-accent/80 text-white px-10 py-6 text-lg rounded-full">
                Check Availability
              </Button>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Facilities Grid */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl text-white mb-4">Homestay Facilities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Designed to provide modern comfort while remaining deeply connected to nature.</p>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: <Thermometer />, label: "24-hr Hot Water" },
              { icon: <Droplets />, label: "Natural Stream" },
              { icon: <Flame />, label: "Riverside Campfire" },
              { icon: <Tent />, label: "Plantation Surroundings" },
              { icon: <Sunrise />, label: "Coffee, Tea & Snacks" }
            ].map((facility, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="bg-background/50 border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-4 hover:bg-white/5 transition-all aspect-square group cursor-default">
                  <div className="text-accent group-hover:scale-110 transition-transform duration-300">
                    {facility.icon}
                  </div>
                  <span className="text-white text-sm font-medium">{facility.label}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* River Section */}
      <section id="river" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <div className="w-full lg:w-1/2 space-y-8">
              <FadeIn>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
                  <Droplets className="w-4 h-4" />
                  <span>Riverside Sanctuary</span>
                </div>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
                  The Kutta River
                </h2>
                <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed">
                  Just steps away from the homestay, the gentle Kutta river flows through the landscape, creating a serene natural soundtrack to your stay. This peaceful waterside sanctuary is the perfect place to unwind and reconnect with nature.
                </p>
                <div className="grid sm:grid-cols-2 gap-6 pt-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent shrink-0">
                      <Droplets className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Crystal Clear Waters</h4>
                      <p className="text-white/40 text-sm">Natural, flowing waters perfect for wading.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent shrink-0">
                      <Sunrise className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Peaceful Ambiance</h4>
                      <p className="text-white/40 text-sm">Listen to the soothing river sounds.</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
            
            <div className="w-full lg:w-1/2">
              <FadeIn delay={0.2}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                      <img src={riverImg1} alt="Kutta River" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="aspect-square rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                      <img src={riverImg3} alt="River Bank" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                    </div>
                  </div>
                  <div className="pt-12">
                    <div className="aspect-[4/6] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                      <img src={riverImg2} alt="River Landscape" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Gazebo Section */}
      <section id="gazebo" className="py-24 px-6 bg-[#0a1a14] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2 space-y-8">
              <FadeIn>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
                  <Coffee className="w-4 h-4" />
                  <span>Estate Sanctuary</span>
                </div>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
                  The Estate Gazebo
                </h2>
                <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed">
                  A peaceful corner tucked away within our coffee plantation. Our traditional gazebo is designed as a quiet retreat for those moments when you want to truly disconnect.
                </p>
                <div className="grid sm:grid-cols-2 gap-6 pt-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent shrink-0">
                      <Quote className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Read & Reflect</h4>
                      <p className="text-white/40 text-sm">Perfect lighting and silence for your favorite book.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent shrink-0">
                      <Sunrise className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Morning Coffee</h4>
                      <p className="text-white/40 text-sm">Enjoy your estate brew surrounded by birdsong.</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
            
            <div className="w-full lg:w-1/2">
              <FadeIn delay={0.2}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                      <img src={gazeboImg1} alt="Gazebo Interior" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="aspect-square rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                      <img src={gardenImg} alt="Estate View" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                    </div>
                  </div>
                  <div className="pt-12">
                    <div className="aspect-[4/6] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                      <img src={gazeboImg2} alt="Gazebo View" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Experiences */}
      <section id="experiences" className="py-24 px-6 max-w-7xl mx-auto">
        <FadeIn className="mb-16 md:flex justify-between items-end">
          <div>
            <h2 className="font-display text-4xl text-white mb-4">Nearby Experiences</h2>
            <p className="text-muted-foreground max-w-xl">Adventure awaits just beyond our gates. Explore the finest attractions South Kodagu has to offer.</p>
          </div>
          <div className="h-px flex-1 bg-white/10 ml-12 hidden md:block mb-4" />
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              img: gardenImg, 
              title: "Tea & Coffee Estates",
              desc: "Walk through aromatic plantations of Robusta coffee and Coorg pepper. Learn about the 'bean to cup' process in Kutta's historic estates.",
              longDesc: "The estates around Kutta are famous for their high-quality coffee and spice production. Guided walks offer a deep dive into the cultivation of coffee, from the white blossoms of February to the red cherries of winter. You'll also see pepper vines climbing tall shade trees, vanilla, and cocoa."
            },
            { 
              img: irpuFallsImg, 
              title: "Iruppu Waterfalls",
              desc: "A magnificent 170ft cascade in the Brahmagiri range. Legend says the river was created by an arrow from Lord Rama's brother.",
              longDesc: "Located in the Brahmagiri Range of Kodagu district, Iruppu Falls is a fresh water cascade. It is also known as the Lakshmana Tirtha Falls, derived from the name of the tributary of Cauvery which starts from these falls. A forest trail leads from the entrance to the falls, offering a misty, refreshing experience."
            },
            { 
              img: nagarholeSafariImg, 
              title: "Nagarhole Safari",
              desc: "Home to the highest density of tigers in India. Spot elephants, leopards, and over 270 species of birds in this pristine reserve.",
              longDesc: "Nagarhole National Park, also known as Rajiv Gandhi National Park, is a wildlife haven. It is part of the Nilgiri Biosphere Reserve and is famous for its rich population of tigers, leopards, and Asiatic elephants. The safari takes you through dense teak forests and open swamps, providing a glimpse into the heart of the wild."
            },
            { 
              img: brahmagiriTrekImg, 
              title: "Brahmagiri Trekking",
              desc: "A scenic trail through shola forests and grasslands. Reach the 1608m peak for breathtaking views of the Western Ghats.",
              longDesc: "The Brahmagiri trek is one of the most popular treks in Karnataka. The trail passes through the Brahmagiri Wildlife Sanctuary, crossing thick forests and vast grasslands. At the summit, you are rewarded with a panoramic view of the misty mountains and the valley below."
            }
          ].map((exp, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer shadow-xl border border-white/5">
                    <img src={exp.img} alt={exp.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                    <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <h4 className="font-display text-xl text-white mb-2">{exp.title}</h4>
                      <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-3 mb-4">
                        {exp.desc}
                      </p>
                      <div className="flex items-center gap-2 text-accent text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Discover More</span>
                        <Sunrise className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="bg-background/95 backdrop-blur-xl border-white/10 text-white max-w-2xl rounded-3xl">
                  <div className="space-y-6 py-4">
                    <div className="aspect-video rounded-2xl overflow-hidden">
                      <img src={exp.img} alt={exp.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h2 className="font-display text-3xl mb-4">{exp.title}</h2>
                      <p className="text-white/80 leading-relaxed text-lg italic mb-6">"{exp.desc}"</p>
                      <p className="text-muted-foreground leading-relaxed">{exp.longDesc}</p>
                    </div>
                    <Button onClick={() => setIsModalOpen(true)} className="w-full bg-accent hover:bg-accent/90 text-white py-6 rounded-xl">
                      Plan Your Visit During Stay
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-24 px-6 bg-[#0a1a14]">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Modern Amenities</h2>
            <p className="text-muted-foreground">Everything you need for a comfortable retreat in the wild.</p>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Droplets />, label: "Hot Water", desc: "24-hour availability" },
              { icon: <Users />, label: "Family Friendly", desc: "Safe for all ages" },
              { icon: <Flame />, label: "Bonfire", desc: "Riverside evenings" },
              { icon: <Map />, label: "Forest View", desc: "Wake up to greenery" },
              { icon: <Sunrise />, label: "Breakfast", desc: "Included in stay" },
              { icon: <Coffee />, label: "Coffee/Tea", desc: "Fresh estate brew" },
              { icon: <Info />, label: "Peaceful", desc: "Zero noise pollution" },
              { icon: <MapPin />, label: "Parking", desc: "Free on-site space" }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.05} className="glass-panel p-8 rounded-3xl text-center group hover:bg-accent/10 transition-colors">
                <div className="text-accent mb-4 flex justify-center group-hover:scale-110 transition-transform">{item.icon}</div>
                <h4 className="text-white font-medium mb-1">{item.label}</h4>
                <p className="text-white/40 text-xs uppercase tracking-widest">{item.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Reviews Section */}
      <section id="reviews" className="py-24 px-6 bg-secondary/10">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-left">
              <h2 className="font-display text-4xl text-white mb-4">Guest Reviews</h2>
              <p className="text-muted-foreground">Hear from those who have found peace at The Woodpecker.</p>
            </div>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 py-6">
                  <Plus className="w-5 h-5 mr-2" /> Write a Review
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-background/95 backdrop-blur-xl border-white/10 text-white max-w-lg rounded-[2rem]">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl">Share Your Experience</DialogTitle>
                  <DialogDescription className="text-white/60">Your feedback helps others discover the magic of our homestay.</DialogDescription>
                </DialogHeader>
                
                <Form {...reviewForm}>
                  <form onSubmit={reviewForm.handleSubmit(onReviewSubmit)} className="space-y-6 pt-4">
                    <FormField
                      control={reviewForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your name" className="bg-white/5 border-white/10 rounded-xl" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={reviewForm.control}
                      name="rating"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Rating</FormLabel>
                          <FormControl>
                            <div className="flex gap-2">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() => field.onChange(star)}
                                  className={`p-1 transition-colors ${star <= field.value ? 'text-accent' : 'text-white/20'}`}
                                >
                                  <Star className="w-8 h-8 fill-current" />
                                </button>
                              ))}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={reviewForm.control}
                      name="comment"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Review</FormLabel>
                          <FormControl>
                            <Textarea placeholder="How was your stay?" className="bg-white/5 border-white/10 rounded-xl min-h-[100px]" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={reviewForm.control}
                      name="photoUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <Camera className="w-4 h-4" /> Photo URL (Optional)
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="Link to your photo" className="bg-white/5 border-white/10 rounded-xl" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white h-12 rounded-xl" disabled={createReview.isPending}>
                      {createReview.isPending ? "Submitting..." : "Post Review"}
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.length > 0 ? reviews.map((review, idx) => (
              <FadeIn key={review.id} delay={idx * 0.1}>
                <Card className="bg-white/5 border-white/10 backdrop-blur-md rounded-[2rem] h-full overflow-hidden group hover:bg-white/10 transition-all duration-500">
                  <CardContent className="p-8 flex flex-col h-full">
                    <div className="flex gap-1 mb-6">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                      ))}
                    </div>
                    <Quote className="w-10 h-10 text-accent/20 mb-4 group-hover:scale-110 transition-transform duration-500" />
                    <p className="text-white/80 leading-relaxed italic mb-8 flex-grow">"{review.comment}"</p>
                    <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent font-display text-xl">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-white font-medium">{review.name}</h4>
                        <p className="text-muted-foreground text-xs uppercase tracking-widest">Verified Guest</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            )) : (
              <div className="col-span-full text-center py-20 bg-white/5 rounded-[2rem] border border-dashed border-white/10">
                <p className="text-muted-foreground">No reviews yet. Be the first to share your experience!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Find Us Section */}
      <section id="location" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Find Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Your journey into the wild begins here. We are located in the heart of Manchalli, Kutta.</p>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="w-full aspect-[21/9] min-h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3896.782012177341!2d75.92215919999999!3d12.0063234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba5dc4220b33c03%3A0xc47e3379659f0f97!2sThe%20Woodpecker%20homestay!5e0!3m2!1sen!2sin!4v1710156553257!5m2!1sen!2sin" 
                className="w-full h-full grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="glass-panel p-8 rounded-3xl text-center">
                <MapPin className="w-8 h-8 text-accent mx-auto mb-4" />
                <h4 className="text-white font-display text-xl mb-2">Address</h4>
                <p className="text-muted-foreground text-sm">Manchalli Village & Post, South Kodagu, Kutta – 571250</p>
              </div>
              <div className="glass-panel p-8 rounded-3xl text-center">
                <Coffee className="w-8 h-8 text-accent mx-auto mb-4" />
                <h4 className="text-white font-display text-xl mb-2">Nearby</h4>
                <p className="text-muted-foreground text-sm">Close to Iruppu Falls, Nagarhole Safari, and Brahmagiri Trek</p>
              </div>
              <div className="glass-panel p-8 rounded-3xl text-center">
                <Sunrise className="w-8 h-8 text-accent mx-auto mb-4" />
                <h4 className="text-white font-display text-xl mb-2">Atmosphere</h4>
                <p className="text-muted-foreground text-sm">Surrounded by coffee plantations and a natural stream</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Inquiry Form Section */}
      <section className="py-32 px-6 relative overflow-hidden bg-[#0a1a14]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -mr-64 -mt-64" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -ml-64 -mb-64" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2 space-y-10">
              <FadeIn>
                <h2 className="font-display text-5xl md:text-6xl text-white mb-6 leading-tight">Start Your Journey</h2>
                <p className="text-xl text-white/60 font-light leading-relaxed">
                  We invite you to experience the raw beauty of Kutta. Reach out to us for a personalized stay that blends adventure with serenity.
                </p>
              </FadeIn>
              
              <div className="space-y-8 pt-4">
                {[
                  { icon: <MapPin />, title: "The Location", detail: "Manchalli Village, South Kodagu, Kutta – 571250" },
                  { icon: <Coffee />, title: "The Experience", detail: "Surrounded by Coffee & Pepper Plantations" },
                  { icon: <Droplets />, title: "Natural Stream", detail: "Private access to the river directly from our property" }
                ].map((item, i) => (
                  <FadeIn key={i} delay={0.1 * i} className="flex gap-6 items-start group">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500 shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-display text-xl mb-1">{item.title}</h4>
                      <p className="text-white/50 text-sm leading-relaxed">{item.detail}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-3">
              <FadeIn delay={0.2}>
                <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel className="text-white/70 text-sm uppercase tracking-widest font-medium flex items-center gap-2">
                              <UserPlus className="w-4 h-4 text-accent" /> Your Name
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your full name" className="bg-white/5 border-white/10 focus:border-accent/50 transition-all rounded-2xl h-14 text-white text-lg px-6" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="grid md:grid-cols-2 gap-8">
                        <FormField
                          control={form.control}
                          name="dates"
                          render={({ field }) => (
                            <FormItem className="space-y-3">
                              <FormLabel className="text-white/70 text-sm uppercase tracking-widest font-medium flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-accent" /> Preferred Dates
                              </FormLabel>
                              <FormControl>
                                <Input placeholder="MM/DD - MM/DD" className="bg-white/5 border-white/10 focus:border-accent/50 transition-all rounded-2xl h-14 text-white text-lg px-6" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="guests"
                          render={({ field }) => (
                            <FormItem className="space-y-3">
                              <FormLabel className="text-white/70 text-sm uppercase tracking-widest font-medium flex items-center gap-2">
                                <Users className="w-4 h-4 text-accent" /> Total Guests
                              </FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  className="bg-white/5 border-white/10 focus:border-accent/50 transition-all rounded-2xl h-14 text-white text-lg px-6" 
                                  {...field} 
                                  onChange={e => field.onChange(parseInt(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel className="text-white/70 text-sm uppercase tracking-widest font-medium flex items-center gap-2">
                              <MessageSquare className="w-4 h-4 text-accent" /> Message
                            </FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Share your preferences or any questions..." 
                                className="bg-white/5 border-white/10 focus:border-accent/50 transition-all rounded-2xl min-h-[150px] text-white text-lg p-6 resize-none" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <Button 
                        type="submit" 
                        className="w-full bg-accent hover:bg-accent/90 text-white h-16 rounded-2xl text-xl font-display shadow-2xl shadow-accent/20 transition-all group"
                        disabled={createInquiry.isPending}
                      >
                        {createInquiry.isPending ? "Connecting..." : (
                          <span className="flex items-center gap-3">
                            Submit Your Enquiry
                            <Sunrise className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          </span>
                        )}
                      </Button>
                    </form>
                  </Form>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left">
          <div className="space-y-6">
            <h3 className="font-display text-3xl text-white">The Woodpecker Homestay</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A premium riverside retreat nestled in the coffee heartlands of Kutta, South Kodagu. Experience nature in its purest form.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/the_woodpecker_stay_" target="_blank" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/woodpeckerhomestay/" target="_blank" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="mailto:thewoodpeckerstay@gmail.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-display text-xl">Quick Links</h4>
            <nav className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a href="#" className="hover:text-accent transition-colors">Home</a>
              <a href="#about" className="hover:text-accent transition-colors">Our Story</a>
              <a href="#rooms" className="hover:text-accent transition-colors">Rooms & Suites</a>
              <a href="#experiences" className="hover:text-accent transition-colors">Experiences</a>
              <a href="#reviews" className="hover:text-accent transition-colors">Guest Reviews</a>
              <a href="#location" className="hover:text-accent transition-colors">Location</a>
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-display text-xl">Contact Details</h4>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <a href="https://maps.app.goo.gl/iDhQCrmEEytmzHjX8" target="_blank" className="hover:text-white transition-colors">Manchalli Village & Post, South Kodagu, Kutta – 571250</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:8618212993" className="hover:text-white transition-colors">+91 86182 12993</a>
                  <a href="tel:9902230943" className="hover:text-white transition-colors">+91 99022 30943</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:thewoodpeckerstay@gmail.com" className="hover:text-white transition-colors">thewoodpeckerstay@gmail.com</a>
              </div>
              <div className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-accent shrink-0" />
                <a href="https://www.instagram.com/the_woodpecker_stay_" target="_blank" className="hover:text-white transition-colors">@the_woodpecker_stay_</a>
              </div>
              <div className="flex items-center gap-3">
                <Facebook className="w-5 h-5 text-accent shrink-0" />
                <a href="https://www.facebook.com/woodpeckerhomestay/" target="_blank" className="hover:text-white transition-colors">Woodpecker Homestay</a>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-display text-xl">Property Gallery</h4>
            <div className="grid grid-cols-3 gap-2">
              {[heroImg, gardenImg, familyRoomImg, plantationRoomImg, groupRoomImg, campfireImg].map((img, i) => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden border border-white/5">
                  <img src={img} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" alt="Homestay" />
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted-foreground text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} The Woodpecker Homestay. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
             <a href="https://maps.app.goo.gl/iDhQCrmEEytmzHjX8" target="_blank" className="text-accent text-xs uppercase tracking-widest hover:text-white transition-colors flex items-center gap-1">
               <MapPin className="w-3 h-3" /> View on Google Maps
             </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
