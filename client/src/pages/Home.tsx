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
  Thermometer, Flame, Sunrise, Users, Tent, Info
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

// Import local assets
import heroImg from "@assets/IMG-20260303-WA0031_1772635736461.jpg";
import familyRoomImg from "@assets/IMG-20260303-WA0032_1772635736368.jpg";
import plantationRoomImg from "@assets/IMG-20260303-WA0024_1772635736655.jpg";
import groupRoomImg from "@assets/IMG-20260303-WA0030_1772635736581.jpg";
import campfireImg from "@assets/IMG-20260303-WA0027_1772635736506.jpg";
import waterfallImg from "@assets/IMG-20260303-WA0033_1772635736411.jpg";
import exteriorImg from "@assets/IMG-20260303-WA0026_1772635736615.jpg";
import gardenImg from "@assets/IMG-20260303-WA0023_1772635736727.jpg";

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

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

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
          <div className="flex items-center gap-6">
            <button 
              onClick={toggleSound}
              className="hidden md:flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span className="tracking-wide">Enable Forest Ambience</span>
            </button>
            <Button 
              onClick={openModal}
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
            src={heroImg} 
            alt="Riverside Stream at Kutta" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight"
          >
            The Woodpecker Homestay
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="h-px w-24 bg-accent mx-auto mb-6"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-xl md:text-2xl text-white/90 font-light tracking-wide mb-4"
          >
            A Riverside Retreat in Kutta, Coorg
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-lg text-white/70 max-w-2xl mx-auto mb-12"
          >
            Wake up to flowing waters, whispering trees, and the rhythm of the wild.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <button onClick={openModal} className="px-8 py-4 rounded-full glass-button text-lg w-full sm:w-auto">
              Reserve Your Stay
            </button>
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-full border border-white/20 text-white hover:bg-white/5 transition-all text-lg w-full sm:w-auto"
            >
              Explore the Retreat
            </button>
          </motion.div>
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
      <section className="py-24 px-6 max-w-7xl mx-auto">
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
              <div className="pt-4">
                <Button onClick={openModal} className="bg-transparent border border-accent text-accent hover:bg-accent hover:text-white px-8 py-6 text-lg rounded-full transition-all">
                  Reserve Riverside Room
                </Button>
              </div>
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
              <div className="pt-4">
                <Button onClick={openModal} className="bg-transparent border border-accent text-accent hover:bg-accent hover:text-white px-8 py-6 text-lg rounded-full transition-all">
                  Reserve Plantation Room
                </Button>
              </div>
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
              <div className="pt-4">
                <Button onClick={openModal} className="bg-transparent border border-accent text-accent hover:bg-accent hover:text-white px-8 py-6 text-lg rounded-full transition-all">
                  Reserve Group Room
                </Button>
              </div>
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
              <Button onClick={openModal} className="bg-accent hover:bg-accent/80 text-white px-10 py-6 text-lg rounded-full">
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

      {/* Campfire Section */}
      <section className="relative py-32 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src={campfireImg} alt="Campfire Evenings" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        
        <FadeIn className="relative z-10 text-center max-w-3xl px-6">
          <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center ember-glow-box mb-8">
            <Flame className="w-10 h-10 text-[#e25822]" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-white mb-6 ember-text-glow">Riverside Campfire Evenings</h2>
          <p className="text-xl text-white/80 font-light leading-relaxed">
            As the sun dips behind the canopy, gather around the warmth of the fire. 
            Share stories, listen to the nocturnal symphony of the forest, and let the embers guide you into the night.
          </p>
        </FadeIn>
      </section>

      {/* Nearby Experiences */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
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
              desc: "Walk through aromatic plantations of Robusta coffee and Coorg pepper. Learn about the 'bean to cup' process in Kutta's historic estates."
            },
            { 
              img: waterfallImg, 
              title: "Iruppu Waterfalls",
              desc: "A magnificent 170ft cascade in the Brahmagiri range. Legend says the Lakshmana Tirtha river was created by an arrow from Lord Rama's brother."
            },
            { 
              img: exteriorImg, 
              title: "Nagarhole Safari",
              desc: "Home to the highest density of tigers in India. Spot elephants, leopards, and over 270 species of birds in this pristine Nilgiri Biosphere reserve."
            },
            { 
              img: gardenImg, 
              title: "Brahmagiri Trekking",
              desc: "A scenic trail through shola forests and grasslands. Reach the 1608m peak for breathtaking views of the Western Ghats."
            }
          ].map((exp, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer shadow-xl">
                <img src={exp.img} alt={exp.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="font-display text-xl text-white mb-2">{exp.title}</h4>
                  <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-3 mb-4">
                    {exp.desc}
                  </p>
                  <div className="h-0.5 w-0 bg-accent group-hover:w-12 transition-all duration-500" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Availability Form */}
      <section className="py-24 px-6 bg-secondary/30 relative">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <Card className="bg-background/50 border-white/10 backdrop-blur-md shadow-2xl p-8 md:p-12 rounded-3xl">
              <div className="text-center mb-10">
                <h2 className="font-display text-3xl md:text-4xl text-white mb-4">Request Availability</h2>
                <p className="text-muted-foreground">Submit your details and we'll get back to you to confirm your booking.</p>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="bg-white/5 border-white/10 text-white rounded-xl h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="dates"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Preferred Dates</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. 12 Oct - 15 Oct" className="bg-white/5 border-white/10 text-white rounded-xl h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="guests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Number of Guests</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            min={1} 
                            max={18}
                            className="bg-white/5 border-white/10 text-white rounded-xl h-12" 
                            {...field} 
                            onChange={(e) => field.onChange(parseInt(e.target.value, 10))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Special Requests / Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Any dietary requirements or specific room requests?" 
                            className="bg-white/5 border-white/10 text-white rounded-xl min-h-[120px] resize-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    disabled={createInquiry.isPending}
                    className="w-full h-14 text-lg rounded-xl bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20 transition-all mt-4"
                  >
                    {createInquiry.isPending ? "Sending Request..." : "Submit Inquiry"}
                  </Button>
                </form>
              </Form>
            </Card>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-12 px-6 border-t border-white/5 text-center">
        <div className="max-w-4xl mx-auto">
          <h3 className="font-display text-2xl text-white mb-6">The Woodpecker Homestay</h3>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-sm text-muted-foreground mb-8">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Manchalli Village & Post, South Kodagu, Kutta – 571250</span>
            <span className="hidden md:inline text-white/20">|</span>
            <a href="tel:8618212993" className="hover:text-white transition-colors">+91 86182 12993</a>
            <span className="hidden md:inline text-white/20">|</span>
            <a href="mailto:stay@thewoodpecker.gmail.com" className="hover:text-white transition-colors">stay@thewoodpecker.gmail.com</a>
          </div>
          
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />
          
          <p className="text-accent text-sm uppercase tracking-[0.2em]">
            Homestay in Kutta | Stay near Nagarhole | Riverside Stay in Coorg
          </p>
        </div>
      </footer>
    </div>
  );
}
