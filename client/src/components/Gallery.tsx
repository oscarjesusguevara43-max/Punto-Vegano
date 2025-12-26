import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Maximize2 } from "lucide-react";

// Attached Gallery Images
import interior1 from "@assets/Screenshot_20251226-151401_(1)_1766777089786.jpg";
import interior2 from "@assets/Screenshot_20251226-151406_(1)_1766777090020.jpg";
import food1 from "@assets/Screenshot_20251226-151411_(1)_1766777090097.jpg";
import food2 from "@assets/Screenshot_20251226-151414_(1)_1766777090182.jpg";
import food3 from "@assets/Screenshot_20251226-151425_(1)_1766777090304.jpg";
import food4 from "@assets/Screenshot_20251226-151452_(1)_1766777090492.jpg";
import food5 from "@assets/Screenshot_20251226-151423_(1)_1766777090536.jpg";
import food6 from "@assets/Screenshot_20251226-151421_(1)_1766777090580.jpg";
import food7 from "@assets/Screenshot_20251226-151429_(1)_1766777090335.jpg";
import food8 from "@assets/Screenshot_20251226-151428_(1)_1766777090370.jpg";
import food9 from "@assets/Screenshot_20251226-151434_(1)_1766777090450.jpg";

const images = [
  { id: 1, src: interior1, alt: "Interior El Punto Vegano 1", span: "md:col-span-2 md:row-span-2" },
  { id: 2, src: food1, alt: "Plato Especial 1", span: "md:col-span-1 md:row-span-1" },
  { id: 3, src: food2, alt: "Burger Especial", span: "md:col-span-1 md:row-span-1" },
  { id: 4, src: interior2, alt: "Interior El Punto Vegano 2", span: "md:col-span-1 md:row-span-2" },
  { id: 5, src: food3, alt: "Bowl Nutritivo", span: "md:col-span-1 md:row-span-1" },
  { id: 6, src: food4, alt: "Pizza Vegana Pro", span: "md:col-span-1 md:row-span-1" },
  { id: 7, src: food5, alt: "Presentación Gourmet", span: "md:col-span-1 md:row-span-1" },
  { id: 8, src: food6, alt: "Nuestra Cocina", span: "md:col-span-1 md:row-span-1" },
  { id: 9, src: food7, alt: "Detalle Plato", span: "md:col-span-1 md:row-span-1" },
  { id: 10, src: food8, alt: "Arroz y Granos", span: "md:col-span-1 md:row-span-1" },
  { id: 11, src: food9, alt: "Pizza para llevar", span: "md:col-span-1 md:row-span-1" },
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
              transition={{ delay: index * 0.05 }}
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
