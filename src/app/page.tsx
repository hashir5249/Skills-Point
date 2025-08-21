
"use client";

import { CourseCard } from '@/components/course-card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useAppContext } from '@/hooks/use-app-context';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from 'next/image';
import Link from 'next/link';
import Autoplay from "embla-carousel-autoplay";

export default function Home() {
  const { courses, banners } = useAppContext();
  
  return (
    <div className="space-y-12">
       <section>
        <Carousel 
          className="w-full"
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
        >
          <CarouselContent>
            {banners.map((banner) => (
              <CarouselItem key={banner.id}>
                <div className="relative h-64 md:h-80 lg:h-96 w-full rounded-lg overflow-hidden">
                  <Image
                    src={banner.imageUrl}
                    alt={banner.title}
                    fill
                    className="object-cover"
                    data-ai-hint={banner.dataAiHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 text-white">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-headline">
                      {banner.title}
                    </h1>
                    <Button asChild size="lg" className="mt-4">
                      <Link href={banner.buttonLink}>
                        {banner.buttonText}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/80" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/80" />
        </Carousel>
      </section>

      <section id="courses">
        <h2 className="text-3xl font-bold font-headline text-center mb-12">
          Our Courses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </div>
  );
}
