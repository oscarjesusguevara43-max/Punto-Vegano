import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Maximize2, X } from "lucide-react";
import restaurantInterior from "@assets/generated_images/cozy_vegan_restaurant_interior.png";

const images = [
  { id: 1, src: restaurantInterior, alt: "Interior del Restaurante", span: "md:col-span-2 md:row-span-2" },
  { id: 2, src: "https://images.unsplash.com/photo-1540914124281-342587941389?w=800&auto=format&fit=crop&q=60", alt: "Bowl Colorido", span: "md:col-span-1 md:row-span-1" },
  { id: 3, src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=60", alt: "Pizza Vegana", span: "md:col-span-1 md:row-span-1" },
  { id: 4, src: "https://images.unsplash.com/photo-1511690656952-34342d5c71df?w=800&auto=format&fit=crop&q=60", alt: "Chef Preparando", span: "md:col-span-1 md:row-span-2" },
  { id: 5, src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&auto=format&fit=crop&q=60", alt: "Entrada Gourmet", span: "md:col-span-1 md:row-span-1" },
  { id: 6, src: "https://images.unsplash.com/photo-1595854341472-ffef349af298?w=800&auto=format&fit=crop&q=60", alt: "Cocktail", span: "md:col-span-1 md:row-span-1" },
];

export default function Gallery() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary uppercase tracking-widest text-sm font-medium">Momentos</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-2">Nuestra Galería</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              className={`relative group overflow-hidden rounded-lg cursor-pointer ${image.span}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedId(image.id)}
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Maximize2 className="text-white w-8 h-8 drop-shadow-lg" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <Dialog open={!!selectedId} onOpenChange={() => setSelectedId(null)}>
          <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none">
             {selectedId && (
               <div className="relative w-full h-auto max-h-[90vh] flex items-center justify-center">
                 <img 
                   src={images.find(img => img.id === selectedId)?.src} 
                   alt="Gallery View" 
                   className="w-full h-full object-contain rounded-lg"
                 />
               </div>
             )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
