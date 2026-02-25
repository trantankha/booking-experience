import Image from 'next/image';

interface DetailGalleryProps {
    images: string[];
}

export function DetailGallery({ images }: DetailGalleryProps) {
    // We expect at least 5 images for the bento layout. 
    // Fallbacks provided if less.
    const heroImage = images[0] || '';
    const topMiddle = images[1] || heroImage;
    const topRight = images[2] || heroImage;
    const bottomMiddle = images[3] || heroImage;
    const bottomRight = images[4] || heroImage;

    const extraPhtotoCount = Math.max(0, images.length - 5) + 8; // Mocks +8 for visual parity with design

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[400px] md:h-[500px] lg:h-[600px] mb-16 rounded-3xl overflow-hidden shadow-2xl">
            {/* Left Large Image */}
            <div className="relative col-span-1 md:col-span-2 md:row-span-2 group cursor-pointer overflow-hidden bg-[#1A1816]">
                <Image
                    src={heroImage}
                    alt="Experience Main"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>

            {/* Top Middle */}
            <div className="hidden md:block relative col-span-1 col-start-3 row-start-1 group cursor-pointer overflow-hidden bg-[#1A1816]">
                <Image src={topMiddle} alt="Gallery 2" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>

            {/* Top Right */}
            <div className="hidden md:block relative col-span-1 col-start-4 row-start-1 group cursor-pointer overflow-hidden bg-[#1A1816]">
                <Image src={topRight} alt="Gallery 3" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>

            {/* Bottom Middle */}
            <div className="hidden md:block relative col-span-1 col-start-3 row-start-2 group cursor-pointer overflow-hidden bg-[#1A1816]">
                <Image src={bottomMiddle} alt="Gallery 4" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>

            {/* Bottom Right with Overlay Button */}
            <div className="hidden md:block relative col-span-1 col-start-4 row-start-2 group cursor-pointer overflow-hidden bg-[#1A1816]">
                <Image src={bottomRight} alt="Gallery 5" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>

                {/* View All Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <button className="px-5 py-2.5 bg-background/80 hover:bg-background text-foreground backdrop-blur-md rounded-full text-sm font-bold tracking-wide border border-white/10 transition-colors shadow-lg shadow-black/50">
                        + {extraPhtotoCount} photos
                    </button>
                </div>
            </div>
        </div>
    );
}
