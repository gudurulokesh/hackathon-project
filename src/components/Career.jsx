import { motion } from 'framer-motion';

const Career = () => {
  const careers = [
    {
      title: 'Full Stack Developer',
      description: 'Strong performance in web dev assignments matches React/JS skills.',
      match: 92,
      icon: '💻',
      skills: ['React', 'Node.js', 'JavaScript', 'MongoDB']
    },
    {
      title: 'Data Scientist',
      description: 'Excellent math scores indicate analytics potential.',
      match: 87,
      icon: '🔢',
      skills: ['Python', 'Statistics', 'Machine Learning', 'SQL']
    },
    {
      title: 'DevOps Engineer',
      description: 'Consistent project delivery shows deployment skills.',
      match: 84,
      icon: '☁️',
      skills: ['Docker', 'AWS', 'CI/CD', 'Linux']
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 border border-indigo-200"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Career Recommendations</h2>
      <p className="text-gray-600 mb-8">Based on your academic performance</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {careers.map((career, index) => (
          <motion.div
            key={career.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-xl border border-gray-200 hover:border-indigo-300 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-2xl">{career.icon}</div>
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {career.match}% Match
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-2">{career.title}</h3>
            <p className="text-gray-600 mb-4">{career.description}</p>
            
            <div className="flex flex-wrap gap-2">
              {career.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Career;
