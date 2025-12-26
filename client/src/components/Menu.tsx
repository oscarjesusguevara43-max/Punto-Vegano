import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Download, Leaf, Flame, WheatOff } from "lucide-react";

// Attached Images
import entradaImg from "@assets/Screenshot_20251226-151413_(1)_1766777090144.jpg"; // Tacos
import fuerteImg from "@assets/Screenshot_20251226-151408_(1)_1766777090056.jpg"; // Pastelon
import postreImg from "@assets/Screenshot_20251226-151418_(1)_1766777090622.jpg"; // Cake
import bebidaImg from "@assets/Screenshot_20251226-151426_(1)_1766777090410.jpg"; // Drink

// Mock Data
const menuItems = {
  entradas: [
    { id: 1, name: "Tacos de la Casa", desc: "Tacos artesanales con tortillas de maíz morado, vegetales frescos y nuestra salsa secreta.", price: 12, tags: ["v"], image: entradaImg },
    { id: 2, name: "Ceviche de Coco", desc: "Coco tierno marinado en lima, cilantro y pimientos.", price: 12, tags: ["gf", "raw"] },
  ],
  fuertes: [
    { id: 4, name: "Pastelón Vegano", desc: "Capas de plátano maduro con guiso de lentejas y queso de almendras, servido con arroz y ensalada.", price: 22, tags: ["gf"], image: fuerteImg },
    { id: 5, name: "Burger 'El Punto'", desc: "Medallón de frijoles negros, aguacate y mayo de chipotle.", price: 18, tags: [] },
  ],
  postres: [
    { id: 8, name: "Bizcocho de Zanahoria", desc: "Delicioso bizcocho húmedo con frosting de crema de coco y nueces.", price: 10, tags: ["v"], image: postreImg },
    { id: 9, name: "Cheesecake de Maracuyá", desc: "Base de nueces y crema de anacardos.", price: 10, tags: ["gf", "raw"] },
  ],
  bebidas: [
    { id: 10, name: "Refresco de la Tierra", desc: "Bebida refrescante de frutas naturales de temporada.", price: 6, tags: ["v"], image: bebidaImg },
    { id: 11, name: "Limonada de Lavanda", desc: "Limones frescos e infusión de lavanda.", price: 6, tags: [] },
  ]
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState("fuertes");

  return (
    <section id="menu" className="py-24 bg-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-secondary uppercase tracking-widest text-sm font-medium">Gastronomía Consciente</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-2 mb-4">Nuestro Menú</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Ingredientes frescos, locales y 100% libres de crueldad animal.</p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="fuertes" className="w-full max-w-5xl mx-auto" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto p-1 bg-white rounded-full shadow-sm mb-12">
            <TabsTrigger value="entradas" className="rounded-full py-3 data-[state=active]:bg-primary data-[state=active]:text-white">Entradas</TabsTrigger>
            <TabsTrigger value="fuertes" className="rounded-full py-3 data-[state=active]:bg-primary data-[state=active]:text-white">Platos Fuertes</TabsTrigger>
            <TabsTrigger value="postres" className="rounded-full py-3 data-[state=active]:bg-primary data-[state=active]:text-white">Postres</TabsTrigger>
            <TabsTrigger value="bebidas" className="rounded-full py-3 data-[state=active]:bg-primary data-[state=active]:text-white">Bebidas</TabsTrigger>
          </TabsList>

          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {menuItems[activeTab as keyof typeof menuItems].map((item) => (
                  <div key={item.id} className="group flex flex-col md:flex-row gap-6 items-center md:items-start border-b border-dashed border-muted pb-8 last:border-0">
                    {item.image && (
                      <div className="w-full md:w-40 h-40 shrink-0 rounded-xl overflow-hidden shadow-md">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                    )}
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">{item.name}</h4>
                          <div className="flex gap-1">
                            {item.tags.includes("gf") && <span title="Sin Gluten"><WheatOff size={14} className="text-muted-foreground" /></span>}
                            {item.tags.includes("spicy") && <span title="Picante"><Flame size={14} className="text-orange-500" /></span>}
                            {item.tags.includes("raw") && <span title="Raw/Crudo"><Leaf size={14} className="text-green-500" /></span>}
                          </div>
                        </div>
                        <span className="text-xl font-bold text-primary">${item.price}</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </Tabs>

        <div className="text-center mt-16">
          <Button variant="outline" className="gap-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full px-8">
            <Download size={18} />
            Descargar Menú Completo (PDF)
          </Button>
        </div>
      </div>
    </section>
  );
}
