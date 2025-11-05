"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Home() {
  return (
    <main className="bg-gray-900 text-white min-h-screen">

      {/* ✅ NAVBAR */}
      <header className="fixed top-0 w-full z-50 bg-gray-900/90 border-b border-gray-800">
        <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-2xl font-bold text-blue-400">Zeeshan</h1>
          <nav className="hidden md:flex space-x-6">
            <a href="#about" className="hover:text-blue-400">About</a>
            <a href="#courses" className="hover:text-blue-400">Courses</a>
            <a href="#contact" className="hover:text-blue-400">Contact</a>
          </nav>
          <a href="#contact">
            <Button size="sm">Join Now</Button>
          </a>
        </div>
      </header>

      {/* ✅ HERO */}
      <section className="pt-36 pb-24 text-center bg-gradient-to-r from-gray-900 to-gray-800">
        <h2 className="text-4xl font-bold mb-3">
          Welcome To
          <span className="text-blue-400 block">
            Career Mantra Computer & Education Centre
          </span>
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Leading Computer Training Institute in Etawah — learn skills that build your future.
        </p>
      </section>

      {/* ✅ ABOUT */}
      <section id="about" className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-blue-400 mb-10">About Us</h2>

        <div className="bg-gray-800 p-8 rounded-xl shadow-md text-gray-300 leading-relaxed">
          <p><strong className="text-white">Founder / Instructor:</strong> Zeeshan</p>
          <p><strong className="text-white">Institute:</strong> Career Mantra Computer & Education Centre</p>
          <p><strong className="text-white">Address:</strong> H.O: Main Mahera Chungi, Kanpur Road, Saraswati Colony, Etawah - 206001, Uttar Pradesh</p>

          <p className="mt-4">
            We provide high-quality computer education including basic & advanced IT training,
            government exam preparation, and job-oriented professional courses.
          </p>
        </div>
      </section>

      {/* ✅ COURSES */}
      <section id="courses" className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-blue-400 mb-10">Our Courses</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "CCC / O Level Prep", desc: "Computer Govt exam preparation" },
            { title: "DCA / ADCA", desc: "Diploma in Computer Applications" },
            { title: "Python & Web Development", desc: "HTML, CSS, JS, React, Django" }
          ].map((course, i) => (
            <Card key={i} className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-xl text-white">{course.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{course.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ✅ CONTACT */}
      <section id="contact" className="py-20 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-blue-400 mb-6">Contact Us</h2>

        <div className="max-w-lg mx-auto space-y-4 bg-gray-800 p-8 rounded-xl">
          <Input placeholder="Your Name" className="bg-gray-700 border-gray-600" />
          <Input placeholder="Your Phone" className="bg-gray-700 border-gray-600" />
          <Textarea placeholder="Your Message" className="bg-gray-700 border-gray-600" />
          <Button className="w-full">Send Message</Button>
        </div>

        <p className="text-gray-400 mt-6">
          Address: Main Mahera Chungi, Kanpur Road, Saraswati Colony, Etawah - 206001
        </p>
      </section>

      {/* ✅ FOOTER */}
      <footer className="py-6 text-center border-t border-gray-800 text-gray-400">
        © {new Date().getFullYear()} Career Mantra Computer & Education Centre — All Rights Reserved.
      </footer>

    </main>
  );
}
