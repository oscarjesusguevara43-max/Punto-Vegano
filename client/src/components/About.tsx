import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Star, Award, Users } from "lucide-react";
import chefImage from "@assets/Screenshot_20251226-150815_(1)_1766776137467.jpg";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-12 bg-secondary"></div>
              <span className="text-secondary uppercase tracking-widest text-sm font-medium">Nuestra Historia</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Más que un restaurante, una filosofía de vida
            </h2>
            
            <div className="space-y-4 text-muted-foreground text-lg mb-8 leading-relaxed">
              <p>
                Todo comenzó con una pregunta sencilla: ¿Y si comer bien también pudiera sanar el alma y al planeta? En una pequeña cocina de puerto rico, entre aromas de albahaca fresca y risas compartidas, nació Punto Vegano. No como un negocio, sino como un acto de amor: por la tierra, por los animales, y por quienes buscan un estilo de vida más consciente.
              </p>
              <p>
                Cada plato que servimos cuenta una historia: de agricultores locales, de ingredientes vivos, de recetas reinventadas con respeto y creatividad. Aquí no solo vienes a comer, vienes a reconectar.
              </p>
              <p>
                Porque en Punto Vegano, creemos que lo natural no tiene por qué ser aburrido, y que lo saludable puede ser profundamente sabroso.
              </p>
              <p className="font-serif italic text-primary pt-2">
                Bienvenid@ a tu nuevo punto de encuentro con lo esencial.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-muted">
              <div className="flex flex-col items-center text-center">
                <div className="bg-primary/10 p-3 rounded-full mb-2">
                  <Star className="text-primary w-6 h-6" />
                </div>
                <span className="font-bold text-2xl text-foreground">10+</span>
                <span className="text-sm text-muted-foreground">Años Exp.</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-secondary/10 p-3 rounded-full mb-2">
                  <Award className="text-secondary w-6 h-6" />
                </div>
                <span className="font-bold text-2xl text-foreground">5</span>
                <span className="text-sm text-muted-foreground">Premios</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-accent/10 p-3 rounded-full mb-2">
                  <Users className="text-accent w-6 h-6" />
                </div>
                <span className="font-bold text-2xl text-foreground">15k+</span>
                <span className="text-sm text-muted-foreground">Clientes</span>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={chefImage} 
                alt="Chef Rosa del Carmen" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8">
                <h3 className="text-white text-2xl font-serif font-bold">Chef Rosa del Carmen</h3>
                <p className="text-white/80">Fundadora & Chef Ejecutiva</p>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -z-10 top-10 -right-10 w-full h-full border-2 border-secondary rounded-2xl hidden md:block" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
