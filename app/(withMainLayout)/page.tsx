import Hero from "@/components/layout/Home/Hero/Hero";
import Image from "next/image";


export default async function Home () {
  
  return (
    <div>
    
      {/* optimize your health section */}
      <section className=" md:flex lg:flex gap-1  items-center mt-20">
        {/* Text */}
        <div className="w-full md:w-1/2 space-y-4 text-center md:text-left mb-5">
          <h1 className="text-2xl md:text-4xl font-bold">
            Optimize Your Health
          </h1>

          <p className="text-gray-600">
            Take control of your health with our expert guidance and quality
            services. We help you stay fit, active, and strong every day.
          </p>

          <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
            Learn More
          </button>
        </div>
        {/* Image */}
         <div className="w-full md:w-1/2 relative h-62.5 md:h-80">
          <Image
            src="/assets/images/hero1.jpg"
            alt="medicine image"
            fill
            className="object-cover rounded-xl"
          />
        </div>
      </section>
     
    </div>
  );
}
