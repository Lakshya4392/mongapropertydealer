"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WordReveal } from "@/components/WordReveal";
import { Carousel } from "@/components/Carousel";
import { Plus, Edit2, Trash2, LayoutDashboard, Building, Users, PieChart, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const adminStats = [
  { label: "Total Properties", value: "148", trend: "+12%" },
  { label: "Active Listings", value: "84", trend: "+5%" },
  { label: "Pending Requests", value: "24", trend: "-2%" },
  { label: "Total Revenue", value: "$4.2M", trend: "+24%" },
  { label: "Client Inquiries", value: "156", trend: "+18%" },
  { label: "Site Visitors", value: "12.4k", trend: "+32%" },
];

const mockProperties = [
  { id: 1, title: "The Invisible House", location: "Joshua Tree", status: "Active", price: "$1,200/night" },
  { id: 2, title: "Mountain Glass Villa", location: "Aspen", status: "Pending", price: "$2,500/night" },
  { id: 3, title: "Pacific Horizon Estate", location: "Malibu", status: "Active", price: "$4,800/night" },
  { id: 4, title: "Jungle Canopy Loft", location: "Tulum", status: "Sold", price: "$850/night" },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Internal Admin Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-3">
            <div className="h-8 w-8 bg-black rounded-lg flex items-center justify-center">
              <div className="h-2 w-2 bg-white rounded-full" />
            </div>
            <span className="font-bold text-lg tracking-tighter">Monga Admin</span>
          </Link>

          {/* Role Switcher Toggle */}
          <div className="flex bg-gray-100 p-1 rounded-full border border-gray-200">
            <Link href="/dashboard" className="px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all text-gray-400 hover:text-black">
              Client
            </Link>
            <Link href="/admin" className="px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all bg-white shadow-sm text-black">
              Admin
            </Link>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-gray-100 overflow-hidden relative">
                  <Image src={`https://i.pravatar.cc/100?u=${i + 20}`} alt="Admin" fill className="object-cover" />
                </div>
              ))}
            </div>
            <button className="h-10 w-10 rounded-full bg-black flex items-center justify-center text-white hover:bg-gray-800 transition-all">
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Admin Sidebar */}
            <aside className="lg:w-64 space-y-12">
              <nav className="space-y-2">
                {[
                  { name: "Dashboard", icon: LayoutDashboard, active: true },
                  { name: "Manage Properties", icon: Building },
                  { name: "Client Inquiries", icon: Users },
                  { name: "Analytics", icon: PieChart },
                ].map((item) => (
                  <button 
                    key={item.name}
                    className={`w-full flex items-center space-x-4 px-6 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                      item.active ? "bg-black text-white shadow-xl" : "text-gray-400 hover:text-black hover:bg-gray-50"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </button>
                ))}
              </nav>

              <div className="p-8 rounded-[40px] bg-black text-white space-y-6">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Admin Insight</p>
                <p className="text-sm font-medium leading-relaxed">Property inquiries are up 24% this week. Consider updating the Malibu listings.</p>
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-white" />
                </div>
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 space-y-16 overflow-hidden">
              <header className="flex flex-col md:flex-row justify-between items-end gap-8">
                <div className="space-y-6">
                  <WordReveal 
                    text="Property Management"
                    className="text-4xl md:text-5xl font-medium text-gray-900 tracking-tighter"
                  />
                  <p className="text-gray-500 max-w-lg leading-relaxed">
                    Update listings, manage availability, and review performance metrics for the Monga Property portfolio.
                  </p>
                </div>
                <button className="flex items-center space-x-3 bg-black text-white px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl">
                  <Plus className="h-4 w-4" />
                  <span>Add Property</span>
                </button>
              </header>

              {/* Quick Stats with Carousel */}
              <div className="space-y-8">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Quick Insights</h3>
                <Carousel>
                  {adminStats.map((stat, i) => (
                    <div key={stat.label} className="w-[260px]">
                      <ScrollReveal animation="up" delay={i * 100}>
                        <div className="p-8 rounded-[32px] border border-gray-100 bg-gray-50/50 hover:bg-black group transition-all duration-500">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-white/40 mb-3 transition-colors">{stat.label}</p>
                          <p className="text-3xl font-medium text-gray-900 group-hover:text-white tracking-tight transition-colors">{stat.value}</p>
                          <p className={`text-[10px] font-bold mt-2 transition-colors ${stat.trend.startsWith('+') ? 'text-green-500 group-hover:text-green-400' : 'text-red-500 group-hover:text-red-400'}`}>
                            {stat.trend} <span className="text-gray-400 group-hover:text-white/20">growth</span>
                          </p>
                        </div>
                      </ScrollReveal>
                    </div>
                  ))}
                </Carousel>
              </div>

              {/* Property Table */}
              <section className="space-y-8">
                <h3 className="text-2xl font-medium text-gray-900 tracking-tight">Active Listings</h3>
                
                <div className="overflow-hidden border border-gray-100 rounded-[32px]">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">Property</th>
                        <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">Location</th>
                        <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">Price</th>
                        <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</th>
                        <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {mockProperties.map((prop) => (
                        <tr key={prop.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-8 py-6 text-sm font-medium text-gray-900">{prop.title}</td>
                          <td className="px-8 py-6 text-sm text-gray-500">{prop.location}</td>
                          <td className="px-8 py-6 text-sm font-bold text-gray-900">{prop.price}</td>
                          <td className="px-8 py-6">
                            <span className={`inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              prop.status === 'Active' ? 'bg-green-50 text-green-600' : 
                              prop.status === 'Pending' ? 'bg-orange-50 text-orange-600' : 'bg-gray-100 text-gray-500'
                            }`}>
                              {prop.status}
                            </span>
                          </td>
                          <td className="px-8 py-6">
                            <div className="flex items-center space-x-4">
                              <button className="p-2 hover:text-black text-gray-400 transition-colors"><Edit2 className="h-4 w-4" /></button>
                              <button className="p-2 hover:text-red-500 text-gray-400 transition-colors"><Trash2 className="h-4 w-4" /></button>
                              <button className="p-2 hover:text-black text-gray-400 transition-colors"><ExternalLink className="h-4 w-4" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

            </div>

          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
