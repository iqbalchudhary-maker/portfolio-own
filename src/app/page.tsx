import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-card px-6">
        {/* Wrapper: Image Left + Text Right */}
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left Side: Profile Image */}
          <div className="flex-shrink-0">
            <img
              src="/abbas1.jpeg" // apni image ka path yahan dalen
              alt="Ghulam Abbas Bhatti"
              className="w-48 h-48 md:w-64 md:h-64 rounded-full shadow-lg border-4 border-gray-400 object-cover"
            />
          </div>

          {/* Right Side: Text Content */}
          <div className="text-center md:text-left max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-bold text-green-600 mb-6 leading-tight inline-block border-b-4 border-black pb-2">
              Ghulam Abbas Bhatti
            </h1>

            <p className="text-xl md:text-2xl text-muted mb-8">
              AI Agentic Automation Expert Crafting <br />
              Intelligent, Self-driven systems that Automate, Optimize, and Scale businesses.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;
