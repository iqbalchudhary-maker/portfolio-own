// app/about/page.tsx
import Image from "next/image";

export default function AboutPage() {
  const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Tailwind CSS",
  ];

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center">
            <Image
              src="/abbass.jpeg" // place file in /public/abbass.jpeg
              alt="Ghulam Abbas Bhatti"
              width={300}
              height={300}
              className="rounded-full shadow-lg object-cover"
              priority
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-card-foreground mb-6
             bg-sky-500 text-center">
              About Me
            </h2>

            <p className="text-muted mb-6 leading-relaxed">
  I am a full‑stack developer focused on designing and implementing modern web applications. 
  My expertise spans React, Next.js, and Node.js, with emphasis on building performant, 
  scalable architectures and intuitive user interfaces. I work across both frontend and backend 
  layers to deliver seamless, production‑ready solutions.
</p>


            <p className="text-muted mb-6 leading-relaxed">
              When I'm not coding, I explore new technologies, contribute to
              open-source, and share knowledge with the developer community.
            </p>

            {/* Simple badges without UI libraries */}
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-md bg-muted px-3 py-1 text-sm font-medium text-card-foreground border border-border"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
