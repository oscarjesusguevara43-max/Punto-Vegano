import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Leaf, Flame, WheatOff } from "lucide-react";

// Mock Data
const menuItems = {
  entradas: [
    { id: 1, name: "Ceviche de Coco", desc: "Coco tierno marinado en lima, cilantro, cebolla morada y pimientos, servido con chips de plátano.", price: 12, tags: ["gf", "raw"] },
    { id: 2, name: "Empanadillas de Setas", desc: "Rellenas de guiso de setas ostra y espinacas, acompañadas de salsa de guayaba picante.", price: 9, tags: ["spicy"] },
    { id: 3, name: "Hummus de Remolacha", desc: "Garbanzos orgánicos, remolacha asada, tahini y aceite de oliva, servido con pan pita integral.", price: 10, tags: ["v"] },
  ],
  fuertes: [
    { id: 4, name: "Risotto de Calabaza", desc: "Arroz arborio cremoso con puré de calabaza asada, salvia crujiente y parmesano de nueces.", price: 22, tags: ["gf"] },
    { id: 5, name: "Burger 'El Punto'", desc: "Medallón de frijoles negros y quinoa, aguacate, cebolla caramelizada, rúcula y mayo de chipotle en pan brioche artesanal.", price: 18, tags: [] },
    { id: 6, name: "Lasagna de Berenjena", desc: "Capas de berenjena asada, boloñesa de lentejas, ricotta de almendras y salsa pomodoro casera.", price: 20, tags: ["gf"] },
    { id: 7, name: "Mofongo Relleno", desc: "Plátano verde majado con ajo y aceite de oliva, relleno de estofado de 'carne' de soya al vino tinto.", price: 24, tags: [] },
  ],
  postres: [
    { id: 8, name: "Cheesecake de Maracuyá", desc: "Base de nueces y dátiles, crema de anacardos y topping de maracuyá fresco.", price: 10, tags: ["gf", "raw"] },
    { id: 9, name: "Brownie de Batata", desc: "Denso y chocolatoso, hecho con batata dulce local y cacao orgánico, servido con helado de coco.", price: 9, tags: ["gf"] },
  ],
  bebidas: [
    { id: 10, name: "Limonada de Lavanda", desc: "Limones frescos exprimidos, infusión de lavanda y néctar de agave.", price: 6, tags: [] },
    { id: 11, name: "Kombucha Casera", desc: "Fermentado artesanal, pregunta por el sabor del día.", price: 7, tags: [] },
    { id: 12, name: "Vino Tinto Orgánico", desc: "Copa de nuestra selección de vinos veganos y biodinámicos.", price: 10, tags: [] },
  ]
};

const ChefSpecial = ({ image, title, price }: { image: string, title: string, price: number }) => (
  <div className="relative group overflow-hidden rounded-xl">
    <img src={image} alt={title} className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
    <div className="absolute bottom-4 left-4 text-white">
      <h4 className="text-xl font-serif font-bold">{title}</h4>
      <p className="text-primary font-bold">${price}</p>
    </div>
  </div>
);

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
        <Tabs defaultValue="fuertes" className="w-full max-w-4xl mx-auto" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto p-1 bg-white rounded-full shadow-sm mb-12">
            <TabsTrigger value="entradas" className="rounded-full py-3 data-[state=active]:bg-primary data-[state=active]:text-white">Entradas</TabsTrigger>
            <TabsTrigger value="fuertes" className="rounded-full py-3 data-[state=active]:bg-primary data-[state=active]:text-white">Platos Fuertes</TabsTrigger>
            <TabsTrigger value="postres" className="rounded-full py-3 data-[state=active]:bg-primary data-[state=active]:text-white">Postres</TabsTrigger>
            <TabsTrigger value="bebidas" className="rounded-full py-3 data-[state=active]:bg-primary data-[state=active]:text-white">Bebidas</TabsTrigger>
          </TabsList>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Chef Specials Column (Left) */}
            <div className="md:col-span-1 space-y-4 hidden md:block">
              <h3 className="text-xl font-serif font-bold mb-4 text-primary">Platos del Chef</h3>
              <ChefSpecial 
                image="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop&q=60" 
                title="Bowl Buda" 
                price={16} 
              />
              <ChefSpecial 
                image="https://images.unsplash.com/photo-1585238342027-61b963b8aac9?w=800&auto=format&fit=crop&q=60" 
                title="Tacos de Jackfruit" 
                price={14} 
              />
            </div>

            {/* Menu List Column (Right/Center) */}
            <div className="md:col-span-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {menuItems[activeTab as keyof typeof menuItems].map((item) => (
                    <div key={item.id} className="group flex justify-between items-start border-b border-dashed border-muted pb-6 last:border-0">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xl font-medium text-foreground group-hover:text-primary transition-colors">{item.name}</h4>
                          <div className="flex gap-1">
                            {item.tags.includes("gf") && (
                              <span title="Sin Gluten">
                                <WheatOff size={14} className="text-muted-foreground" />
                              </span>
                            )}
                            {item.tags.includes("spicy") && (
                              <span title="Picante">
                                <Flame size={14} className="text-orange-500" />
                              </span>
                            )}
                            {item.tags.includes("raw") && (
                              <span title="Raw/Crudo">
                                <Leaf size={14} className="text-green-500" />
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-muted-foreground text-sm max-w-md">{item.desc}</p>
                      </div>
                      <span className="text-xl font-bold text-primary">${item.price}</span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Tabs>

        <div className="text-center mt-12">
          <Button variant="outline" className="gap-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full px-8">
            <Download size={18} />
            Descargar Menú Completo (PDF)
          </Button>
        </div>
      </div>
    </section>
  );
}
