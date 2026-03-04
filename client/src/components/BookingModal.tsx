import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Phone, Mail, Instagram } from "lucide-react";
import { motion } from "framer-motion";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const mockIgPosts = [
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1505832018823-50331d70d237?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400&h=400&fit=crop"
  ];

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl bg-background/60 backdrop-blur-2xl border-white/10 text-foreground shadow-2xl shadow-black p-0 overflow-hidden sm:rounded-3xl">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10 pointer-events-none" />
        
        <div className="relative z-10 p-8 md:p-10">
          <DialogHeader className="mb-8">
            <DialogTitle className="font-display text-3xl md:text-4xl text-white font-medium mb-2 text-center">
              Reserve Your Stay
            </DialogTitle>
            <DialogDescription className="text-center text-muted-foreground text-base">
              Connect with us directly to craft your perfect forest escape.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-6 md:grid-cols-2 mb-10">
            <a 
              href="tel:8618212993" 
              className="group flex flex-col items-center justify-center p-6 rounded-2xl glass-panel hover:bg-white/10 transition-all duration-300"
            >
              <Phone className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
              <span className="text-lg font-medium text-white">Thanav</span>
              <span className="text-muted-foreground mt-1">+91 86182 12993</span>
            </a>
            
            <a 
              href="tel:9902230943" 
              className="group flex flex-col items-center justify-center p-6 rounded-2xl glass-panel hover:bg-white/10 transition-all duration-300"
            >
              <Phone className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
              <span className="text-lg font-medium text-white">Sharmin</span>
              <span className="text-muted-foreground mt-1">+91 99022 30943</span>
            </a>
            
            <a 
              href="mailto:stay@thewoodpecker.gmail.com" 
              className="group md:col-span-2 flex flex-col items-center justify-center p-6 rounded-2xl glass-panel hover:bg-white/10 transition-all duration-300"
            >
              <Mail className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
              <span className="text-lg font-medium text-white">Email Us</span>
              <span className="text-muted-foreground mt-1 text-center break-all">stay@thewoodpecker.gmail.com</span>
            </a>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-xl text-white">Latest from the Forest</h4>
              <a 
                href="https://www.instagram.com/the_woodpecker_stay_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-accent hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
                @the_woodpecker_stay_
              </a>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {mockIgPosts.map((url, i) => (
                <motion.a 
                  key={i}
                  href="https://www.instagram.com/the_woodpecker_stay_" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="block aspect-square rounded-xl overflow-hidden group relative"
                >
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <img 
                    src={url} 
                    alt={`Instagram Post ${i + 1}`} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
