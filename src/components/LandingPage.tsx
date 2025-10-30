import React from 'react';
import { Button } from './ui/button';
import { Zap, Shield, BarChart3 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onNavigateToLogin: () => void;
}

export function LandingPage({ onNavigateToLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="w-full px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0079C2] rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">PLN Dashboard Suite</span>
          </div>
          <Button 
            onClick={onNavigateToLogin}
            className="bg-[#0079C2] hover:bg-[#005a91] text-white px-6"
          >
            Login Pegawai
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                PLN Dashboard Suite
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Akses terpusat untuk NKO 2025, Gudang, dan Jaringan. Khusus pegawai PLN.
              </p>
            </div>

            <div className="space-y-4">
              <Button 
                onClick={onNavigateToLogin}
                className="bg-[#0079C2] hover:bg-[#005a91] text-white px-8 py-3 text-lg"
                size="lg"
              >
                Login Pegawai
              </Button>
              <p className="text-sm text-gray-500">
                Hanya untuk pegawai dengan email @pln.co.id
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-[#0079C2]" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Dashboard NKO</h3>
                  <p className="text-sm text-gray-500">Monitoring real-time</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Akses Aman</h3>
                  <p className="text-sm text-gray-500">Khusus pegawai PLN</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Terpusat</h3>
                  <p className="text-sm text-gray-500">Semua dalam satu platform</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0079C2]/20 to-transparent rounded-2xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1586258594799-f075072e7fc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMHBvd2VyJTIwbGluZXMlMjBlbmVyZ3l8ZW58MXx8fHwxNzU4NzgzOTgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="PLN Power Infrastructure"
                className="w-full h-96 object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#0079C2] rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-gray-600">© 2024 PLN Dashboard Suite</span>
            </div>
            <p className="text-sm text-gray-500">Khusus untuk pegawai PLN</p>
          </div>
        </div>
      </footer>
    </div>
  );
}