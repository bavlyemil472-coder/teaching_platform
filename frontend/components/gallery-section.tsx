import Image from "next/image"

const images = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-02%20at%204.32.23%20PM%20%282%29-nS3PZCA6Pg87nsvazxgrj0xo7ABAML.jpeg",
    alt: "وفر وقتك وجهدك وتعلم من مكانك",
    caption: "تعلم من مكانك"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-02%20at%204.32.23%20PM%20%281%29-nzRJpsHOyj3bbbWDeUUOF6pEVosfBC.jpeg",
    alt: "نأسسهم صح لمستقبل مشرق",
    caption: "مستقبل مشرق"
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-02%20at%204.32.23%20PM-3mew5ddefUkX9z2LHAZGKvP0xolYtU.jpeg",
    alt: "مادة محيرة؟ حصتك تسهلها لك",
    caption: "حصتك تسهلها لك"
  }
]

export function GallerySection() {
  return (
    <section id="courses" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            تجربة تعليمية <span className="text-primary">استثنائية</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            نقدم لك أفضل تجربة تعليمية مع معلمين محترفين ومنهج متكامل
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden shadow-xl shadow-primary/10 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500"
            >
              <div className="aspect-square relative">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-foreground">
                    {image.caption}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-2">
                    {image.alt}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
