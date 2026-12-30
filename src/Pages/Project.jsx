import { Link } from "react-router-dom";
import { FaCode, FaTrophy, FaUsers } from "react-icons/fa";

const Project = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 pt-24">
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full mb-6">
          <FaCode className="text-green-500" />
          <span className="text-green-400 text-sm font-medium">
            Community Projects
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Project showcase is on the way
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed mb-10">
          We are preparing a place for developers to share open-source work,
          find collaborators, and highlight the projects behind their streaks.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-10">
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">
            <FaTrophy className="text-green-500 mb-3" />
            <h2 className="text-white font-semibold mb-1">Keep your streak</h2>
            <p className="text-gray-400 text-sm">
              Track daily contributions and climb the leaderboard while the
              showcase is being finished.
            </p>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5">
            <FaUsers className="text-green-500 mb-3" />
            <h2 className="text-white font-semibold mb-1">Find collaborators</h2>
            <p className="text-gray-400 text-sm">
              Join the community to meet other developers building consistent
              coding habits.
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-colors"
          >
            View leaderboard
          </Link>
          <a
            href="https://nas.io/githubstreak"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold rounded-xl transition-colors"
          >
            Join community
          </a>
        </div>
      </section>
    </main>
  );
};

export default Project;
