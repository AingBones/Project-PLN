import React from 'react';
import { Header } from './Header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { 
  BarChart3, 
  Package, 
  Network, 
  Zap, 
  TrendingUp, 
  Database,
  MapPin,
  Settings
} from 'lucide-react';
import { User } from '../App';

interface HomePageProps {
  user: User;
  onLogout: () => void;
  onSelectDashboard: (dashboardId: string) => void;
}

const dashboards = [
  {
    id: 'nko-up3-cimahi',
    title: 'NKO 2025 - UP3 Cimahi',
    description: 'Dashboard monitoring NKO UP3 Cimahi',
    icon: BarChart3,
    color: 'bg-blue-500',
    stats: '24 Metrics'
  },
  {
    id: 'ulp-ciko',
    title: 'ULP CIKO',
    description: 'Monitoring Unit Layanan Pelanggan Ciko',
    icon: TrendingUp,
    color: 'bg-green-500',
    stats: '18 Metrics'
  },
  {
    id: 'gudang',
    title: 'Gudang',
    description: 'Sistem manajemen inventori gudang',
    icon: Package,
    color: 'bg-orange-500',
    stats: '156 Items'
  },
  {
    id: 'jaringan',
    title: 'Jaringan',
    description: 'Monitoring jaringan listrik dan distribusi',
    icon: Network,
    color: 'bg-purple-500',
    stats: '89 Nodes'
  },
  {
    id: 'pembangkit',
    title: 'Pembangkit',
    description: 'Monitor pembangkit listrik regional',
    icon: Zap,
    color: 'bg-yellow-500',
    stats: '12 Units'
  },
  {
    id: 'database',
    title: 'Database Central',
    description: 'Akses database operasional terpusat',
    icon: Database,
    color: 'bg-indigo-500',
    stats: '5.2M Records'
  },
  {
    id: 'pemetaan',
    title: 'Pemetaan',
    description: 'Sistem informasi geografis jaringan',
    icon: MapPin,
    color: 'bg-red-500',
    stats: '1,247 Locations'
  },
  {
    id: 'maintenance',
    title: 'Maintenance',
    description: 'Jadwal dan tracking maintenance',
    icon: Settings,
    color: 'bg-gray-500',
    stats: '34 Active'
  }
];

export function HomePage({ user, onLogout, onSelectDashboard }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={onLogout} />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Dashboard Central
          </h1>
          <p className="text-gray-600">
            Akses semua dashboard dan sistem monitoring PLN dalam satu tempat
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Dashboard</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboards.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-[#0079C2]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Sistem Aktif</p>
                  <p className="text-2xl font-bold text-green-600">7</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Maintenance</p>
                  <p className="text-2xl font-bold text-orange-600">1</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Settings className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Data Points</p>
                  <p className="text-2xl font-bold text-purple-600">5.2M</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Database className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dashboards.map((dashboard) => {
            const IconComponent = dashboard.icon;
            return (
              <Card key={dashboard.id} className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 ${dashboard.color} rounded-lg flex items-center justify-center`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {dashboard.stats}
                    </span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">{dashboard.title}</CardTitle>
                    <CardDescription className="text-sm mt-1">
                      {dashboard.description}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button 
                    onClick={() => onSelectDashboard(dashboard.id)}
                    className="w-full bg-[#0079C2] hover:bg-[#005a91] text-white"
                  >
                    Lihat Dashboard
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}