import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "María González",
    review: "¡Increíble experiencia! Nunca pensé que la comida vegana pudiera tener tanto sabor. El Risotto de Calabaza es un sueño.",
    rating: 5,
    avatar: "MG"
  },
  {
    id: 2,
    name: "Carlos Rivera",
    review: "El ambiente es perfecto para una cena romántica. El servicio fue impecable y los postres son de otro mundo.",
    rating: 5,
    avatar: "CR"
  },
  {
    id: 3,
    name: "Laura Jiménez",
    review: "Me encanta que usen ingredientes locales. Se siente la frescura en cada bocado. Definitivamente volveré.",
    rating: 4.5,
    avatar: "LJ"
  },
  {
    id: 4,
    name: "Pedro Sanchez",
    review: "La mejor hamburguesa vegana que he probado en mi vida. Textura y sabor perfectos. ¡Bravo al chef!",
    rating: 5,
    avatar: "PS"
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary uppercase tracking-widest text-sm font-medium">Testimonios</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-2">Lo que dicen nuestros clientes</h2>
        </div>

        <Carousel
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3 p-4">
                <Card className="h-full border-none shadow-lg bg-background hover:shadow-xl transition-shadow">
                  <CardContent className="flex flex-col items-center text-center p-8 h-full justify-between">
                    <div>
                      <div className="flex gap-1 justify-center mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(testimonial.rating)
                                ? "text-secondary fill-secondary"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-muted-foreground italic mb-6">"{testimonial.review}"</p>
                    </div>
                    <div className="flex items-center gap-3 mt-auto">
                      <Avatar className="h-10 w-10 border border-muted">
                        <AvatarFallback className="bg-primary/10 text-primary font-bold">{testimonial.avatar}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-foreground">{testimonial.name}</span>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12" />
          <CarouselNext className="hidden md:flex -right-12" />
        </Carousel>

        <div className="flex justify-center mt-12 gap-4">
          <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-6 opacity-60 grayscale hover:grayscale-0 transition-all" />
            4.8/5.0
          </div>
          <div className="w-px h-6 bg-gray-300"></div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
             <img src="https://upload.wikimedia.org/wikipedia/commons/0/02/TripAdvisor_Logo.svg" alt="TripAdvisor" className="h-8 opacity-60 grayscale hover:grayscale-0 transition-all" />
             Excelente
          </div>
        </div>

      </div>
    </section>
  );
}
