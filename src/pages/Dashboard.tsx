import React from 'react';
import { BarChart3, Globe, Zap, Search } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Enkel Sidebar */}
      <div className="w-64 bg-slate-900 text-white p-6">
        <h2 className="text-2xl font-bold mb-8">DetteSEO</h2>
        <nav className="space-y-4">
          <div className="flex items-center space-x-3 text-blue-400"><BarChart3 /> <span>Oversikt</span></div>
          <div className="flex items-center space-x-3 text-gray-400 hover:text-white cursor-pointer"><Search /> <span>Søkeordsanalyse</span></div>
          <div className="flex items-center space-x-3 text-gray-400 hover:text-white cursor-pointer"><Globe /> <span>Nettstedsrevisjon</span></div>
        </nav>
      </div>

      {/* Hovedinnhold */}
      <div className="flex-1 p-10">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800">Velkommen tilbake!</h1>
          <div className="bg-white px-4 py-2 rounded-lg shadow text-sm font-medium">Pro Plan Active</div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <p className="text-gray-500 text-sm">Helse-score</p>
            <h3 className="text-3xl font-bold text-green-600">92/100</h3>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <p className="text-gray-500 text-sm">Organisk Trafikk</p>
            <h3 className="text-3xl font-bold text-blue-600">+14.2%</h3>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <p className="text-gray-500 text-sm">Aktive søkeord</p>
            <h3 className="text-3xl font-bold text-purple-600">48</h3>
          </div>
        </div>
        
        <div className="mt-10 bg-white p-8 rounded-xl shadow-sm border border-gray-200 h-64 flex items-center justify-center border-dashed border-2">
          <p className="text-gray-400 italic text-center">Her skal vi koble til Gemini AI for å generere din SEO-rapport...</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;