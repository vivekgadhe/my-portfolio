import { Code2, Database, Layout, Smartphone, Zap, Wrench } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Layout,
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vue.js', 'HTML/CSS'],
  },
  {
    title: 'Backend',
    icon: Database,
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL'],
  },
  {
    title: 'Mobile',
    icon: Smartphone,
    skills: ['React Native', 'iOS', 'Android', 'Flutter', 'Responsive Design'],
  },
  {
    title: 'Languages',
    icon: Code2,
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Go'],
  },
  {
    title: 'DevOps',
    icon: Zap,
    skills: ['Docker', 'AWS', 'CI/CD', 'Git', 'Kubernetes', 'Vercel'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    skills: ['VS Code', 'Figma', 'Postman', 'Jira', 'Notion', 'Slack'],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
          Skills & Technologies
        </h2>
        <p className="text-lg text-gray-600 text-center mb-16 max-w-2xl mx-auto">
          A comprehensive overview of the technologies and tools I work with
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-gray-900 text-white rounded-lg">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {category.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-white text-gray-700 rounded-lg text-sm border border-gray-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gray-900 text-white rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Always Learning
          </h3>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Technology is constantly evolving, and so am I. I'm always exploring new frameworks, 
            languages, and best practices to stay at the forefront of web development.
          </p>
        </div>
      </div>
    </section>
  );
}
