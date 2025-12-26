import { MapPin, Phone, Mail, Clock, Instagram, Facebook, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Location() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 rounded-3xl overflow-hidden shadow-xl bg-white">
          
          {/* Info Side */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-8">Visítanos</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Dirección</h4>
                  <p className="text-muted-foreground">esq El Tren, 6 C. Wilson<br/>Cataño, 00962, Puerto Rico</p>
                  <p className="text-sm text-primary mt-2 font-medium">Estacionamiento disponible en la calle lateral</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-secondary/10 p-3 rounded-full">
                  <Phone className="text-secondary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Teléfono</h4>
                  <a href="tel:042367856" className="text-muted-foreground hover:text-primary transition-colors block mb-2">042367856</a>
                  <Button variant="outline" size="sm" className="rounded-full">Llamar ahora</Button>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <Mail className="text-accent w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email</h4>
                  <a href="mailto:Puntovegano@mail.com" className="text-muted-foreground hover:text-primary transition-colors">Puntovegano@mail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-gray-100 p-3 rounded-full">
                  <Clock className="text-gray-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Horarios</h4>
                  <div className="grid grid-cols-2 gap-x-8 text-muted-foreground">
                    <span>Mar - Jue:</span> <span>11am - 9pm</span>
                    <span>Vie - Sáb:</span> <span>11am - 10pm</span>
                    <span>Dom:</span> <span>11am - 8pm</span>
                    <span>Lun:</span> <span>Cerrado</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-muted flex gap-4">
                <a href="#" className="bg-gray-100 p-3 rounded-full hover:bg-primary hover:text-white transition-all"><Instagram size={20} /></a>
                <a href="#" className="bg-gray-100 p-3 rounded-full hover:bg-primary hover:text-white transition-all"><Facebook size={20} /></a>
                <a href="#" className="bg-gray-100 p-3 rounded-full hover:bg-primary hover:text-white transition-all"><MessageCircle size={20} /></a>
              </div>
            </div>
          </div>

          {/* Map Side */}
          <div className="h-[400px] lg:h-auto bg-gray-200 relative min-h-[400px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.877073264421!2d-66.11545692398517!3d18.4439066715206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c036bd7a4362143%3A0xc3c5097072f22b7a!2sCata%C3%B1o%2C%20Puerto%20Rico!5e0!3m2!1sen!2sus!4v1709928374823!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
