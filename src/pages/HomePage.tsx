import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Calendar, Folder, Zap, Code, Rocket, Shield } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { supabase } from '@/lib/supabase';
import { HomepageSettings, Event, TeamMember, Project } from '@/types';
import { formatDate } from '@/lib/utils';
import heroImage from '@/assets/hero-tech.jpg';

export default function HomePage() {
  const [settings, setSettings] = useState<HomepageSettings | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const [settingsRes, eventsRes, teamRes, projectsRes] = await Promise.all([
      supabase.from('homepage_settings').select('*').single(),
      supabase.from('events').select('*').eq('status', 'upcoming').limit(3),
      supabase.from('team_members').select('*').order('display_order').limit(4),
      supabase.from('projects').select('*').order('created_at', { ascending: false }).limit(3),
    ]);

    if (settingsRes.data) setSettings(settingsRes.data);
    if (eventsRes.data) setEvents(eventsRes.data);
    if (teamRes.data) setTeam(teamRes.data);
    if (projectsRes.data) setProjects(projectsRes.data);
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-16 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-gray-950" />
        <div className="absolute inset-0">
          <img 
            src={settings?.hero_image_url || heroImage} 
            alt="TechWave" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/80 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full">
              <Zap className="h-4 w-4 text-blue-400" />
              <span className="text-sm text-blue-400 font-medium">SDGI Global University Tech Community</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {settings?.hero_title || 'TechWave'}
              </span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-300 font-medium">
              {settings?.hero_subtitle || 'Building a Campus Tech Culture'}
            </p>
            
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              {settings?.hero_description || 
                'A student-driven tech community fostering innovation, collaboration, and excellence in AI, ML, cybersecurity, and software development.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                to="/events"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all flex items-center justify-center space-x-2 group"
              >
                <span>View Events</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm rounded-lg font-semibold hover:bg-white/20 transition-all border border-white/20"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-600/20 to-blue-900/20 border border-blue-500/30 rounded-xl p-8 text-center group hover:scale-105 transition-transform">
              <Users className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <div className="text-4xl font-bold text-white mb-2">{settings?.stat_members || 0}+</div>
              <div className="text-gray-400 font-medium">Active Members</div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-600/20 to-purple-900/20 border border-purple-500/30 rounded-xl p-8 text-center group hover:scale-105 transition-transform">
              <Calendar className="h-12 w-12 text-purple-400 mx-auto mb-4" />
              <div className="text-4xl font-bold text-white mb-2">{settings?.stat_events || 0}+</div>
              <div className="text-gray-400 font-medium">Events Hosted</div>
            </div>
            
            <div className="bg-gradient-to-br from-pink-600/20 to-pink-900/20 border border-pink-500/30 rounded-xl p-8 text-center group hover:scale-105 transition-transform">
              <Folder className="h-12 w-12 text-pink-400 mx-auto mb-4" />
              <div className="text-4xl font-bold text-white mb-2">{settings?.stat_projects || 0}+</div>
              <div className="text-gray-400 font-medium">Projects Built</div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What We Focus On</h2>
            <p className="text-gray-400 text-lg">Our core areas of technical excellence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-blue-500/50 transition-all group">
              <Code className="h-12 w-12 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3">Coding & Development</h3>
              <p className="text-gray-400">Workshops, hackathons, and competitive programming to build strong coding skills.</p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-purple-500/50 transition-all group">
              <Rocket className="h-12 w-12 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3">AI & Machine Learning</h3>
              <p className="text-gray-400">Exploring artificial intelligence and building intelligent systems.</p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-pink-500/50 transition-all group">
              <Shield className="h-12 w-12 text-pink-400 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3">Cybersecurity</h3>
              <p className="text-gray-400">Learning ethical hacking, security best practices, and defensive strategies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      {events.length > 0 && (
        <section className="py-20 bg-gray-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold mb-2">Upcoming Events</h2>
                <p className="text-gray-400">Don't miss our latest workshops and activities</p>
              </div>
              <Link
                to="/events"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors flex items-center space-x-2"
              >
                <span>View All</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all group"
                >
                  {event.image_url && (
                    <img
                      src={event.image_url}
                      alt={event.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs font-semibold rounded-full border border-blue-500/20">
                        {event.event_type}
                      </span>
                      <span className="text-gray-500 text-sm">{formatDate(event.event_date)}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2">{event.description}</p>
                    {event.registration_link && (
                      <a
                        href={event.registration_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 font-medium mt-4"
                      >
                        <span>Register Now</span>
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Projects */}
      {projects.length > 0 && (
        <section className="py-20 bg-gray-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold mb-2">Featured Projects</h2>
                <p className="text-gray-400">What we're building and learning</p>
              </div>
              <Link
                to="/projects"
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-colors flex items-center space-x-2"
              >
                <span>View All</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-purple-500/50 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <Folder className="h-10 w-10 text-purple-400" />
                    <span className="px-3 py-1 bg-purple-500/10 text-purple-400 text-xs font-semibold rounded-full border border-purple-500/20">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Team Preview */}
      {team.length > 0 && (
        <section className="py-20 bg-gray-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold mb-2">Meet Our Team</h2>
                <p className="text-gray-400">Passionate students driving innovation</p>
              </div>
              <Link
                to="/team"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors flex items-center space-x-2"
              >
                <span>View Team</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {team.map((member) => (
                <div
                  key={member.id}
                  className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all group"
                >
                  {member.image_url ? (
                    <img
                      src={member.image_url}
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="w-full h-64 bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center">
                      <Users className="h-20 w-20 text-blue-400/50" />
                    </div>
                  )}
                  <div className="p-6 text-center">
                    <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                    <p className="text-blue-400 text-sm font-medium mb-1">{member.role}</p>
                    <p className="text-gray-500 text-xs">{member.department}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-pink-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join TechWave?</h2>
          <p className="text-xl text-gray-400 mb-8">
            Be part of a vibrant tech community and level up your skills
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            <span>Get in Touch</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
