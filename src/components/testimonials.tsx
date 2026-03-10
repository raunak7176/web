'use client'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Aarav Sharma",
    location: "Jaipur, Rajasthan",
    avatar: "AS",
    image: "https://picsum.photos/seed/aarav/100/100",
    text: "This is the only portal I trust for government job updates. The instant alerts on WhatsApp are a lifesaver. I got my Railway job because of True Jobs India!",
  },
  {
    name: "Priya Singh",
    location: "Patna, Bihar",
    avatar: "PS",
    image: "https://picsum.photos/seed/priya/100/100",
    text: "Finally, a clean and fast website for Sarkari Naukri. No annoying ads, just pure information. I was able to download my admit card in just two clicks.",
  },
  {
    name: "Rohan Kumar",
    location: "Lucknow, Uttar Pradesh",
    avatar: "RK",
    image: "https://picsum.photos/seed/rohan/100/100",
    text: "The 'Latest Jobs' section is always up-to-date. I recommended it to all my friends preparing for competitive exams. The best part? It's completely free.",
  },
    {
    name: "Sneha Patil",
    location: "Mumbai, Maharashtra",
    avatar: "SP",
    image: "https://picsum.photos/seed/sneha/100/100",
    text: "I love the category-wise job listings. It makes it so easy to find relevant jobs for my qualification. The UI is simple and very user-friendly on mobile.",
  },
]

export function Testimonials() {
  return (
    <section className="bg-gray-50/70 py-14 md:py-20" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <h2 id="testimonials-heading" className="text-3xl font-extrabold text-foreground sm:text-4xl">
            What Our Students Say
          </h2>
          <p className="mt-2 text-base text-muted-foreground md:text-lg">
            {"हमारे सफल छात्रों के विचार"}
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-10"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-1">
                  <div className="bg-white p-8 rounded-2xl border border-gray-200/80 shadow-sm h-full flex flex-col">
                    <div className="flex mb-4">
                        {[...Array(5)].map((_, i) => <Star key={i} className="size-4 text-secondary fill-secondary" />)}
                    </div>
                    <p className="text-muted-foreground leading-relaxed flex-grow">"{testimonial.text}"</p>
                    <div className="flex items-center mt-6 pt-6 border-t border-gray-100">
                      <Avatar>
                        <AvatarImage src={testimonial.image} alt={testimonial.name} />
                        <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="ml-4">
                        <p className="font-bold text-foreground">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  )
}
