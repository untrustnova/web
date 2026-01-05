"use client";

import { IconBrandGithub, IconBrandLinkedin, IconBrandTwitter } from "@tabler/icons-react";
import Image from "next/image";

export default function TeamPage() {
  const teamMembers = [
    {
      name: "Aris Noer Cahya",
      role: "Head of Untrustnova",
      bio: "Project Management, Frontend Development & DevOps specialist with 5+ years of experience building scalable web applications.",
      expertise: ["React/Next.js", "TypeScript", "DevOps", "Project Management"],
      github: "https://github.com/Witthayanuraks",
      linkedin: "#",
      twitter: "#",
      image: "https://github.com/witthayanuraks.png"
    },
    {
      name: "Diandra Anursa",
      role: "Backend Developer",
      bio: "Backend expert specializing in high-performance systems, microservices architecture, and database optimization.",
      expertise: ["Node.js", "Golang", "PostgreSQL", "Redis", "Kubernetes"],
      github: "https://github.com/AndraZero121",
      linkedin: "#",
      twitter: "#",
      image: "https://github.com/andrazero121.png"
    },
    {
      name: "Ernesto Yoofi",
      role: "Fullstack Developer",
      bio: "Fullstack developer with strong networking and system administration skills. Passionate about building reliable infrastructure.",
      expertise: ["JavaScript", "Python", "Networking", "System Administration", "Security"],
      github: "https://github.com/ernestoyoofi",
      linkedin: "#",
      twitter: "#",
      image: "https://github.com/ernestoyoofi.png"
    }
  ];

  const roles = [
    { title: "Frontend Developers", count: 3 },
    { title: "Backend Engineers", count: 4 },
    { title: "DevOps Specialists", count: 2 },
    { title: "Designers", count: 2 },
    { title: "Project Managers", count: 2 },
    { title: "Content Creators", count: 3 }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Meet Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Team</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10">
            A diverse group of passionate developers, designers, and engineers working together to build amazing things.
          </p>
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
          {roles.map((role, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">{role.count}</div>
              <div className="text-gray-600">{role.title}</div>
            </div>
          ))}
        </div>

        {/* Team Members */}
        <div className="space-y-20">
          {teamMembers.map((member, index) => (
            <div key={index} className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              {/* Profile Image */}
              <div className="lg:w-1/3">
                <div className="relative w-64 h-64 mx-auto lg:w-full lg:h-auto lg:aspect-square">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="rounded-2xl object-cover shadow-xl"
                  />
                </div>
              </div>

              {/* Profile Info */}
              <div className="lg:w-2/3">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4">
                  {member.role}
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">{member.name}</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">{member.bio}</p>
                
                {/* Expertise */}
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Expertise</h3>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex space-x-4">
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-blue-100 hover:text-blue-600 transition-colors"
                  >
                    <IconBrandGithub className="w-5 h-5" />
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <IconBrandLinkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={member.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-sky-500 hover:text-white transition-colors"
                  >
                    <IconBrandTwitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Join Team CTA */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Want to Join Our Team?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            We're always looking for passionate individuals who share our curiosity and drive to build amazing things.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:careers@untrustnova.com"
              className="px-8 py-3.5 bg-white text-blue-600 rounded-full font-semibold hover:shadow-2xl transition-all duration-300"
            >
              View Open Positions
            </a>
            <a
              href="/contact"
              className="px-8 py-3.5 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300"
            >
              Send Your CV
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}