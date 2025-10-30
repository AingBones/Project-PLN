import React from 'react';
import { Header } from './Header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { TrendingUp, TrendingDown, Activity, Zap } from 'lucide-react';
import { User } from '../App';

interface DashboardPageProps {
  user: User;
  dashboardId: string;
  onLogout: () => void;
  onBack: () => void;
}

// Mock data for charts
const monthlyData = [
  { month: 'Jan', value: 2400, target: 2200 },
  { month: 'Feb', value: 1398, target: 2200 },
  { month: 'Mar', value: 9800, target: 2200 },
  { month: 'Apr', value: 3908, target: 2200 },
  { month: 'May', value: 4800, target: 2200 },
  { month: 'Jun', value: 3800, target: 2200 }
];

const dailyData = [
  { day: 'Sen', beban: 850, gangguan: 12 },
  { day: 'Sel', beban: 920, gangguan: 8 },
  { day: 'Rab', beban: 780, gangguan: 15 },
  { day: 'Kam', beban: 1100, gangguan: 6 },
  { day: 'Jum', beban: 1200, gangguan: 4 },
  { day: 'Sab', beban: 950, gangguan: 9 },
  { day: 'Min', beban: 800, gangguan: 11 }
];

const distributionData = [
  { name: 'Industri', value: 45, color: '#0079C2' },
  { name: 'Rumah Tangga', value: 30, color: '#00A651' },
  { name: 'Komersial', value: 20, color: '#FFB020' },
  { name: 'Lainnya', value: 5, color: '#FF6B6B' }
];

const dashboardTitles: Record<string, string> = {
  'nko-up3-cimahi': 'NKO 2025 - UP3 Cimahi',
  'ulp-ciko': 'ULP CIKO',
  'gudang': 'Dashboard Gudang',
  'jaringan': 'Monitoring Jaringan',
  'pembangkit': 'Dashboard Pembangkit',
  'database': 'Database Central',
  'pemetaan': 'Sistem Pemetaan',
  'maintenance': 'Dashboard Maintenance'
};

export function DashboardPage({ user, dashboardId, onLogout, onBack }: DashboardPageProps) {
  const dashboardTitle = dashboardTitles[dashboardId] || 'Dashboard';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        user={user} 
        onLogout={onLogout} 
        onBack={onBack}
        title={dashboardTitle}
      />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">
              {dashboardTitle}
            </h1>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-green-600 border-green-600">
                <Activity className="w-3 h-3 mr-1" />
                Online
              </Badge>
              <Badge variant="outline">
                Update: 2 menit lalu
              </Badge>
            </div>
          </div>
          <p className="text-gray-600">
            Dashboard monitoring real-time untuk {dashboardTitle.toLowerCase()}
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Beban Saat Ini</p>
                  <p className="text-2xl font-bold text-gray-900">1,247 MW</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+5.2%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-[#0079C2]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Efisiensi</p>
                  <p className="text-2xl font-bold text-gray-900">94.8%</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+1.3%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Gangguan</p>
                  <p className="text-2xl font-bold text-gray-900">8</p>
                  <div className="flex items-center mt-1">
                    <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
                    <span className="text-sm text-red-600">-12.5%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <Activity className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pelanggan Aktif</p>
                  <p className="text-2xl font-bold text-gray-900">24,567</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+2.1%</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Activity className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Monthly Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Performa Bulanan</CardTitle>
              <CardDescription>
                Perbandingan target vs realisasi beban listrik
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#0079C2" name="Realisasi" />
                  <Bar dataKey="target" fill="#E5E7EB" name="Target" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Weekly Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Tren Mingguan</CardTitle>
              <CardDescription>
                Beban harian dan jumlah gangguan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="beban" 
                    stroke="#0079C2" 
                    strokeWidth={3}
                    name="Beban (MW)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="gangguan" 
                    stroke="#FF6B6B" 
                    strokeWidth={3}
                    name="Gangguan"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Distribution Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Distribusi Beban per Kategori</CardTitle>
            <CardDescription>
              Pembagian konsumsi listrik berdasarkan jenis pelanggan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="w-full lg:w-1/2">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={distributionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {distributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-full lg:w-1/2 space-y-4">
                {distributionData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="font-medium">{item.name}</span>
                    </div>
                    <span className="text-lg font-bold text-gray-900">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}