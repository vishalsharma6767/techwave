import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { HomepageSettings } from '@/types';
import { BookOpen, Target, Users, Code, Award, Shield } from 'lucide-react';

export default function AboutPage() {
  const [settings, setSettings] = useState<HomepageSettings | null>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    const { data } = await supabase
      .from('homepage_settings')
      .select('*')
      .single();
    
    if (data) setSettings(data);
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            About TechWave
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A student-driven tech community at SDGI Global University dedicated to innovation, learning, and growth
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-blue-900/20 to-blue-600/10 border border-blue-500/30 rounded-2xl p-8">
              <BookOpen className="h-12 w-12 text-blue-400 mb-6" />
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-400 leading-relaxed">
                {settings?.mission_text || 
                  'To foster a coding culture, provide platforms for skill development, encourage project-based learning, train students for competitive programming and AI research, facilitate collaboration and networking, and prepare members for successful careers in technology.'}
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-900/20 to-purple-600/10 border border-purple-500/30 rounded-2xl p-8">
              <Target className="h-12 w-12 text-purple-400 mb-6" />
              <h2 className="text-3xl font-bold mb-4">What We Do</h2>
              <p className="text-gray-400 leading-relaxed">
                {settings?.about_text ||
                  'TechWave is a student-led technical club at SDGI Global University dedicated to promoting innovation, technical skill development, research orientation, entrepreneurship, and industry-relevant learning among students.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Objectives</h2>
            <p className="text-gray-400 text-lg">What we aim to achieve</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all">
              <Code className="h-10 w-10 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Foster Coding Culture</h3>
              <p className="text-gray-400">Encourage coding, programming, and problem-solving among students through workshops and competitions.</p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-purple-500/50 transition-all">
              <Award className="h-10 w-10 text-purple-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Skill Development</h3>
              <p className="text-gray-400">Provide platforms to learn programming languages, data structures, algorithms, and software development.</p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-pink-500/50 transition-all">
              <Target className="h-10 w-10 text-pink-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Project-Based Learning</h3>
              <p className="text-gray-400">Encourage hands-on projects, hackathons, and real-world applications of coding skills.</p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-green-500/50 transition-all">
              <Shield className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Competitive Programming</h3>
              <p className="text-gray-400">Train students for coding competitions and research in AI and Machine Learning.</p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-yellow-500/50 transition-all">
              <Users className="h-10 w-10 text-yellow-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Collaboration & Networking</h3>
              <p className="text-gray-400">Connect students with industry professionals, alumni, and tech communities.</p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-indigo-500/50 transition-all">
              <BookOpen className="h-10 w-10 text-indigo-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">Career Preparation</h3>
              <p className="text-gray-400">Guide members for internships, placements, and open-source contributions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Categories */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Membership Categories</h2>
            <p className="text-gray-400 text-lg">Different ways to be part of TechWave</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-blue-600/10 to-blue-900/10 border border-blue-500/30 rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-blue-400">General Members</h3>
              <p className="text-gray-400">Enthusiasts who wish to learn and participate in club activities</p>
            </div>

            <div className="bg-gradient-to-br from-purple-600/10 to-purple-900/10 border border-purple-500/30 rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-purple-400">Core Team Members</h3>
              <p className="text-gray-400">Actively contribute and assist in organizing events and activities</p>
            </div>

            <div className="bg-gradient-to-br from-pink-600/10 to-pink-900/10 border border-pink-500/30 rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-pink-400">Executive Board</h3>
              <p className="text-gray-400">Leadership positions driving the club's vision and strategy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Code of Conduct */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Code of Conduct</h2>
            <p className="text-gray-400 text-lg">Our commitment to a positive community</p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 space-y-4">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <span className="text-blue-400 font-bold">1</span>
              </div>
              <p className="text-gray-400">Respect all members, including those from non-technical backgrounds</p>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-purple-500/10 rounded-lg flex items-center justify-center">
                <span className="text-purple-400 font-bold">2</span>
              </div>
              <p className="text-gray-400">Maintain a collaborative and inclusive environment</p>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-pink-500/10 rounded-lg flex items-center justify-center">
                <span className="text-pink-400 font-bold">3</span>
              </div>
              <p className="text-gray-400">Follow institutional guidelines and ethical standards</p>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center">
                <span className="text-green-400 font-bold">4</span>
              </div>
              <p className="text-gray-400">Refrain from any form of discrimination or harassment</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
