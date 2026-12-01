import React from 'react';

const SkillCategory = ({
  title,
  skills,
  color,
}: {
  title: string;
  skills: string[];
  color: string;
}) => (
  <div className="bg-white border-4 border-black p-5 rounded-2xl shadow-neo hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all relative overflow-hidden">
    <h3
      className={`font-shrikhand text-xl mb-3 ${color} inline-block px-2 border-2 border-black rounded-md`}
    >
      {title}
    </h3>

    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className="bg-gray-100 px-3 py-1 rounded-full border-2 border-black text-sm font-bold hover:bg-custom-green"
        >
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-10 px-4 max-w-7xl mx-auto bg-custom-pink border-2 border-b-4 border-r-4 border-black rounded-3xl shadow-neo"
    >
      <div className="bg-custom-yellow text-black px-8 py-3 rounded-full border-4 border-black w-fit mx-auto mb-10 shadow-neo">
        <h2 className="text-3xl font-shrikhand">SKILLS 🛠️</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkillCategory
            title="Programming Languages"
            color="bg-custom-pink"
            skills={[
              'Java',
              'Python',
              'SQL',
              'JavaScript',
            ]}
          />
          
          <SkillCategory
            title="Backend Frameworks & Libraries"
            color="bg-custom-blue"
            skills={[
              'Spring Boot',
              'Spring MVC',
              'Spring Security',
              'Spring Data JPA',
              'Hibernate',
              'JDBC',
            ]}
          />
          
          <SkillCategory
            title="Frontend Technologies"
            color="bg-custom-red"
            skills={[
              'React',
              'Redux Toolkit',
              'HTML5',
              'CSS3',
              'Tailwind CSS',
            ]}
          />
          
          <SkillCategory
            title="Backend Engineering & Architecture"
            color="bg-custom-yellow"
            skills={[
              'RESTful APIs',
              'Microservices',
              'API Gateway',
              'Event-Driven Architecture',
              'System Design',
              'Caching',
              'Swagger / OpenAPI',
            ]}
          />
          
          <SkillCategory
            title="Databases & Messaging"
            color="bg-purple-300"
            skills={[
              'MySQL',
              'PostgreSQL',
              'Redis',
              'Apache Kafka',
            ]}
          />
          
          <SkillCategory
            title="Cloud & DevOps"
            color="bg-orange-300"
            skills={[
              'AWS (EC2, S3, IAM, RDS, Lambda)',
              'Docker',
              'Kubernetes',
              'Jenkins',
              'CI/CD',
              'GitHub Actions',
            ]}
          />
          
          <SkillCategory
            title="AI & Generative AI"
            color="bg-custom-pink"
            skills={[
              'Generative AI',
              'Large Language Models (LLMs)',
              'LangChain',
              'RAG',
              'AI Agents',
              'Prompt Engineering',
              'Vector Embeddings',
              'Function Calling',
            ]}
          />
          
          <SkillCategory
            title="Core CS & Fundamentals"
            color="bg-custom-blue"
            skills={[
              'Data Structures & Algorithms',
              'Object-Oriented Programming',
              'Java Collections Framework',
              'Operating Systems',
              'Computer Networks',
              'Database Management Systems',
            ]}
          />
          
          <SkillCategory
            title="Developer Tools"
            color="bg-custom-red"
            skills={[
              'IntelliJ IDEA',
              'VS Code',
              'Maven',
              'Gradle',
              'JUnit 5',
              'Git',
              'GitHub',
              'Postman',
              'Jira',
              'ServiceNow',
            ]}
          />
      </div>
    </section>
  );
};

export default Skills;
