export default function NDASyllabusTracker() {
  const syllabus = {
    Mathematics: {
      Algebra: [
        'Set concept',
        'Operations on sets',
        'Venn diagrams',
        'De Morgan laws',
        'Cartesian product',
        'Relations and functions',
        'Complex numbers',
        'Quadratic equations',
        'Binary logarithms',
        'Permutations and combinations',
        'Binomial theorem',
        'Sequences and series'
      ],
      MatricesAndDeterminants: [
        'Types of matrices',
        'Operations on matrices',
        'Determinants',
        'Inverse of matrix',
        'Applications in solving equations'
      ],
      Trigonometry: [
        'Angles and measures',
        'Trigonometric ratios',
        'Identities',
        'Heights and distances',
        'Inverse trigonometric functions'
      ],
      AnalyticalGeometry2D: [
        'Cartesian coordinate system',
        'Distance formula',
        'Section formula',
        'Straight line',
        'Circle',
        'Parabola',
        'Ellipse',
        'Hyperbola'
      ],
      DifferentialCalculus: [
        'Limits',
        'Continuity',
        'Differentiation',
        'Applications of derivatives'
      ],
      IntegralCalculusAndDifferentialEquations: [
        'Integration',
        'Definite integrals',
        'Applications of integration',
        'Differential equations'
      ],
      VectorAlgebra: [
        'Vectors',
        'Addition and subtraction',
        'Dot product',
        'Cross product',
        'Applications of vectors'
      ],
      StatisticsAndProbability: [
        'Mean',
        'Median',
        'Mode',
        'Variance',
        'Standard deviation',
        'Probability basics'
      ]
    },
    GAT: {
      English: [
        'Grammar',
        'Vocabulary',
        'Comprehension',
        'Sentence improvement',
        'Spotting errors',
        'Synonyms and antonyms',
        'Idioms and phrases'
      ],
      Physics: [
        'Physical properties',
        'Motion',
        'Force and energy',
        'Heat',
        'Light',
        'Sound',
        'Electricity and magnetism'
      ],
      Chemistry: [
        'Physical chemistry',
        'Chemical reactions',
        'Elements and compounds',
        'Acids bases salts',
        'Metals and non-metals',
        'Carbon chemistry'
      ],
      GeneralScience: [
        'Human body',
        'Food and nutrition',
        'Diseases and prevention',
        'Environment and ecology'
      ],
      HistoryFreedomMovement: [
        'Ancient India',
        'Medieval India',
        'Modern India',
        'Freedom struggle',
        'Constitution basics'
      ],
      Geography: [
        'Earth structure',
        'Climate',
        'Rivers and mountains',
        'India geography',
        'World geography'
      ],
      CurrentEvents: [
        'National events',
        'International events',
        'Defence updates',
        'Sports',
        'Awards and honours'
      ]
    }
  };

  const getInitialProgress = () => {
    const saved = localStorage.getItem('nda-progress');
    return saved ? JSON.parse(saved) : {};
  };

  const React = window.React;
  const { useState, useEffect } = React;

  const [progress, setProgress] = useState(getInitialProgress());
  const [search, setSearch] = useState('');

  useEffect(() => {
    localStorage.setItem('nda-progress', JSON.stringify(progress));
  }, [progress]);

  const toggleTopic = (paper, subject, topic) => {
    const key = `${paper}-${subject}-${topic}`;
    setProgress((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const calculatePaperProgress = (paperName) => {
    let total = 0;
    let completed = 0;

    Object.entries(syllabus[paperName]).forEach(([subject, topics]) => {
      topics.forEach((topic) => {
        total++;
        const key = `${paperName}-${subject}-${topic}`;
        if (progress[key]) completed++;
      });
    });

    return total ? Math.round((completed / total) * 100) : 0;
  };

  const calculateSubjectProgress = (paper, subject, topics) => {
    const completed = topics.filter((topic) => progress[`${paper}-${subject}-${topic}`]).length;
    return Math.round((completed / topics.length) * 100);
  };

  const resetProgress = () => {
    if (confirm('Are you sure you want to reset all progress?')) {
      setProgress({});
      localStorage.removeItem('nda-progress');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold">NDA Exam Syllabus Tracker 🎯</h1>
            <p className="text-slate-400 mt-2">
              Track complete UPSC NDA syllabus progress for Mathematics & General Ability Test
            </p>
          </div>

          <button
            onClick={resetProgress}
            className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-2xl font-semibold transition"
          >
            Reset Progress
          </button>
        </div>

        <div className="bg-slate-900 rounded-3xl p-5 mb-8 shadow-2xl border border-slate-800">
          <input
            type="text"
            placeholder="Search topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-4 py-3 outline-none focus:border-cyan-500"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {Object.keys(syllabus).map((paper) => {
            const progressValue = calculatePaperProgress(paper);

            return (
              <div
                key={paper}
                className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 border border-slate-700 shadow-xl"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">{paper}</h2>
                  <span className="text-3xl font-black text-cyan-400">
                    {progressValue}%
                  </span>
                </div>

                <div className="w-full h-4 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-400 transition-all duration-500"
                    style={{ width: `${progressValue}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {Object.entries(syllabus).map(([paper, subjects]) => (
          <div key={paper} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-3xl font-bold">{paper}</h2>
              <div className="h-1 flex-1 bg-slate-800 rounded-full" />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {Object.entries(subjects).map(([subject, topics]) => {
                const filteredTopics = topics.filter((topic) =>
                  topic.toLowerCase().includes(search.toLowerCase())
                );

                if (filteredTopics.length === 0) return null;

                const subjectProgress = calculateSubjectProgress(
                  paper,
                  subject,
                  topics
                );

                return (
                  <div
                    key={subject}
                    className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-lg"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="text-2xl font-semibold">
                          {subject.replace(/([A-Z])/g, ' $1')}
                        </h3>
                        <p className="text-slate-400 text-sm mt-1">
                          {topics.length} Topics
                        </p>
                      </div>

                      <div className="text-right">
                        <div className="text-xl font-bold text-green-400">
                          {subjectProgress}%
                        </div>
                      </div>
                    </div>

                    <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden mb-5">
                      <div
                        className="h-full bg-green-400 transition-all duration-500"
                        style={{ width: `${subjectProgress}%` }}
                      />
                    </div>

                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                      {filteredTopics.map((topic) => {
                        const key = `${paper}-${subject}-${topic}`;
                        const done = progress[key];

                        return (
                          <div
                            key={topic}
                            onClick={() => toggleTopic(paper, subject, topic)}
                            className={`
                              flex items-center gap-3 p-4 rounded-2xl cursor-pointer transition-all border
                              ${
                                done
                                  ? 'bg-green-500/20 border-green-500'
                                  : 'bg-slate-800 border-slate-700 hover:border-cyan-500'
                              }
                            `}
                          >
                            <div
                              className={`
                                w-6 h-6 rounded-full flex items-center justify-center font-bold
                                ${done ? 'bg-green-500' : 'bg-slate-700'}
                              `}
                            >
                              {done ? '✓' : ''}
                            </div>

                            <span
                              className={`flex-1 ${
                                done ? 'line-through text-slate-400' : ''
                              }`}
                            >
                              {topic}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="mt-12 bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center">
          <h2 className="text-2xl font-bold mb-2">How This Helps 🚀</h2>
          <div className="grid md:grid-cols-4 gap-4 mt-6 text-left">
            <div className="bg-slate-800 p-4 rounded-2xl">
              <h3 className="font-bold mb-2">Track Weak Areas</h3>
              <p className="text-slate-400 text-sm">
                Instantly see which subjects are lagging.
              </p>
            </div>

            <div className="bg-slate-800 p-4 rounded-2xl">
              <h3 className="font-bold mb-2">Save Automatically</h3>
              <p className="text-slate-400 text-sm">
                Progress is saved in browser local storage.
              </p>
            </div>

            <div className="bg-slate-800 p-4 rounded-2xl">
              <h3 className="font-bold mb-2">Search Fast</h3>
              <p className="text-slate-400 text-sm">
                Quickly find any NDA topic.
              </p>
            </div>

            <div className="bg-slate-800 p-4 rounded-2xl">
              <h3 className="font-bold mb-2">Stay Consistent</h3>
              <p className="text-slate-400 text-sm">
                Visual progress bars improve discipline.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
