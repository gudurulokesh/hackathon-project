import { motion } from 'framer-motion';

const Results = ({ data = [] }) => {
  const stats = {
    overallGrade: 85,
    completed: '12/15',
    avgScore: '92%',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm"
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-8">Performance Analytics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl">
          <div className="text-3xl font-bold text-blue-600 mb-2">{stats.overallGrade}%</div>
          <div className="text-sm font-medium text-gray-700">Overall Grade</div>
        </div>
        
        <div className="text-center p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl">
          <div className="text-3xl font-bold text-emerald-600 mb-2">{stats.completed}</div>
          <div className="text-sm font-medium text-gray-700">Completed</div>
        </div>
        
        <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
          <div className="text-3xl font-bold text-purple-600 mb-2">{stats.avgScore}</div>
          <div className="text-sm font-medium text-gray-700">Avg Score</div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assignment</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((result, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {result.assignment}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{result.score}%</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {result.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {result.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default Results;
