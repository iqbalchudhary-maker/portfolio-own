// app/projects/page.tsx
import Image from "next/image";

export default function ProjectsPage() {
  const projects = [
    {
      title: "E-commerce Platform",
      description:
        "A full-stack e-commerce solution built with Next.js, Stripe, and PostgreSQL.",
      image: "/modern-ecommerce-interface.png",
      tech: ["Next.js", "Stripe", "PostgreSQL"],
      github: "#",
      demo: "#",
    },
    {
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates.",
      image: "/task-management-dashboard.png",
      tech: ["React", "Socket.io", "MongoDB"],
      github: "#",
      demo: "#",
    },
    {
      title: "Weather Dashboard",
      description:
        "A responsive weather dashboard with location-based forecasts.",
      image: "/weather-dashboard.png",
      tech: ["Vue.js", "Chart.js", "API"],
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <Image
                src={project.image || "/placeholder.png"}
                alt={project.title}
                width={600}
                height={300}
                className="w-full h-48 object-cover rounded-t-lg"
              />

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="inline-block bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <a
                    href={project.github}
                    className="px-3 py-1 text-sm border rounded hover:bg-gray-100"
                  >
                    Code
                  </a>
                  <a
                    href={project.demo}
                    className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
