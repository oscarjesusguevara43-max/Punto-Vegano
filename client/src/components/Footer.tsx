import { Facebook, Instagram, Twitter, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="bg-[#FDF8F3] pt-16 pb-8 border-t border-muted">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-primary">El Punto Vegano</h3>
            <p className="text-muted-foreground leading-relaxed">
              Cocina consciente que celebra los sabores de nuestra tierra. Ingredientes locales, recetas con alma y un compromiso con tu bienestar.
            </p>
            <div className="flex gap-4 pt-2">
               <a href="#" className="text-secondary hover:text-primary transition-colors"><Instagram size={24} /></a>
               <a href="#" className="text-secondary hover:text-primary transition-colors"><Facebook size={24} /></a>
               <a href="#" className="text-secondary hover:text-primary transition-colors"><MessageCircle size={24} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Explora</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-muted-foreground hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="#menu" className="text-muted-foreground hover:text-primary transition-colors">Menú</a></li>
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">Sobre Nosotros</a></li>
              <li><a href="#reservations" className="text-muted-foreground hover:text-primary transition-colors">Reservaciones</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Únete a la familia</h4>
            <p className="text-muted-foreground mb-4">Recibe nuestras promociones especiales, eventos y nuevas creaciones.</p>
            <div className="flex gap-2">
              <Input placeholder="Tu email" className="bg-white border-muted-foreground/20" />
              <Button className="bg-primary hover:bg-primary/90 text-white">Suscribir</Button>
            </div>
          </div>
        </div>

        <div className="border-t border-muted/50 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 El Punto Vegano. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
             <span className="opacity-70">Aceptamos:</span>
             <span className="font-bold text-foreground">PayPal</span>
             <span className="font-bold text-foreground">Binance</span>
             <span className="font-bold text-foreground">Mastercard</span>
          </div>
          <p className="opacity-60">Diseñado con ❤️</p>
        </div>
      </div>
    </footer>
  );
}
