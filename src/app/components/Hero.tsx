import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
            Hi, I'm <span className="text-blue-600">Vivek Gadhe</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Full-Stack Developer | Web Developer
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            I create beautiful, functional web applications that solve real-world problems.
            Passionate about clean code, great design, and exceptional user experiences.
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-12">
          <a
            href="https://github.com/vivekgadhe"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com/in/vivekgadhe"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:vivekgadhe550@gmail.com"
            className="p-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors"
          >
            <Mail size={24} />
          </a>
        </div>

        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => scrollToSection('projects')}
            className="px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-3 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors"
          >
            Get in Touch
          </button>
        </div>

        <button
          onClick={() => scrollToSection('about')}
          className="mt-16 animate-bounce"
        >
          <ArrowDown size={32} className="text-gray-600" />
        </button>
      </div>
    </section>
  );
}
