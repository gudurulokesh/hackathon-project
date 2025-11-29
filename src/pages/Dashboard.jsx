import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import Assignments from '../components/Assignments';
import Results from '../components/Results';
import Career from '../components/Career';

// mock API – later you can replace with real backend calls
const fetchAssignments = async () => {
  return [
    {
      id: 1,
      title: 'Math Quiz',
      description: 'Algebra and trigonometry quiz.',
      dueDate: '2025-12-05',
      status: 'pending',
      progress: 40,
    },
    {
      id: 2,
      title: 'Web Dev Project',
      description: 'React based portfolio website.',
      dueDate: '2025-12-10',
      status: 'submitted',
      progress: 100,
    },
  ];
};

const fetchResults = async () => {
  return [
    { assignment: 'Math Quiz 1', score: 88, status: 'Graded', date: '2025-11-28' },
    { assignment: 'DSA Assignment', score: 92, status: 'Graded', date: '2025-11-15' },
  ];
};

const Dashboard = () => {
  const { user } = useAuth();

  const { data: assignments = [] } = useQuery({
    queryKey: ['assignments'],
    queryFn: fetchAssignments,
  });

  const { data: results = [] } = useQuery({
    queryKey: ['results'],
    queryFn: fetchResults,
  });

  return (
    <div className="p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome, {user?.name || 'Student'}
        </h1>
        <p className="text-gray-600 mt-1">
          Track your assignments, performance, and career path.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-500">Overall Grade</p>
          <p className="mt-2 text-3xl font-bold text-blue-600">85%</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-500">Assignments Completed</p>
          <p className="mt-2 text-3xl font-bold text-emerald-600">12 / 15</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-500">Average Score</p>
          <p className="mt-2 text-3xl font-bold text-indigo-600">92%</p>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
        <Assignments data={assignments} />
        <div className="space-y-6">
          <Results data={results} />
          <Career />
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
