import { useState } from 'react';
import { motion } from 'framer-motion';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const Assignments = ({ data = [] }) => {
  const queryClient = useQueryClient();
  const [submittingId, setSubmittingId] = useState(null);

  const submitMutation = useMutation({
    mutationFn: async (assignmentId) => {
      // if you don't have a backend yet, comment this line
      await axios.post(`/api/assignments/${assignmentId}/submit`);
      return assignmentId;
    },
    onMutate: (assignmentId) => {
      setSubmittingId(assignmentId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assignments'] });
      toast.success('Assignment submitted successfully!');
    },
    onSettled: () => {
      setSubmittingId(null);
    },
  });

  const AssignmentCard = ({ assignment }) => (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white rounded-xl border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{assignment.title}</h3>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            assignment.status === 'pending'
              ? 'bg-yellow-100 text-yellow-800'
              : assignment.status === 'submitted'
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-blue-100 text-blue-800'
          }`}
        >
          {assignment.status.toUpperCase()}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-4">{assignment.description}</p>

      <div className="space-y-3">
        <div className="flex justify-between text-sm text-gray-500">
          <span>Due Date</span>
          <span>{new Date(assignment.dueDate).toLocaleDateString()}</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-emerald-500 to-teal-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${assignment.progress || 0}%` }}
          />
        </div>
      </div>

      <button
        disabled={assignment.status !== 'pending' || submittingId === assignment.id}
        onClick={() => submitMutation.mutate(assignment.id)}
        className={`w-full mt-6 py-2.5 px-4 rounded-lg font-medium transition-all duration-200 ${
          assignment.status === 'pending'
            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
        }`}
      >
        {submittingId === assignment.id
          ? 'Submitting...'
          : assignment.status === 'pending'
          ? 'Submit Assignment'
          : 'Awaiting Grade'}
      </button>
    </motion.div>
  );

  return (
    <div className="lg:col-span-1">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Assignments</h2>
      <div className="grid grid-cols-1 gap-6">
        {data.map((assignment) => (
          <AssignmentCard key={assignment.id} assignment={assignment} />
        ))}
      </div>
    </div>
  );
};

export default Assignments;
