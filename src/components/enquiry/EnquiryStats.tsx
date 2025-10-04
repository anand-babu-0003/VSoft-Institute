"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  MessageSquare, 
  Eye, 
  Reply, 
  CheckCircle, 
  Calendar, 
  TrendingUp,
  Clock,
  Users,
  AlertCircle
} from 'lucide-react';
import { EnquiryStats as EnquiryStatsType } from '@/lib/types/enquiry';

interface EnquiryStatsProps {
  stats: EnquiryStatsType | null;
  loading?: boolean;
}

export function EnquiryStats({ stats, loading = false }: EnquiryStatsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-royal-200 rounded w-1/2 mb-2"></div>
                <div className="h-8 bg-royal-200 rounded w-1/3"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-8">
        <AlertCircle className="h-12 w-12 text-royal-400 mx-auto mb-4" />
        <p className="text-royal-600">Failed to load statistics</p>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Enquiries',
      value: stats.total,
      icon: MessageSquare,
      color: 'bg-royal-100 text-royal-600',
      description: 'All time enquiries',
    },
    {
      title: 'New',
      value: stats.new,
      icon: AlertCircle,
      color: 'bg-blue-100 text-blue-600',
      description: 'Unread enquiries',
    },
    {
      title: 'Replied',
      value: stats.replied,
      icon: Reply,
      color: 'bg-green-100 text-green-600',
      description: 'Responded to',
    },
    {
      title: 'This Week',
      value: stats.thisWeek,
      icon: Calendar,
      color: 'bg-purple-100 text-purple-600',
      description: 'Recent enquiries',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-royal-600 text-sm font-medium mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-royal-900">{stat.value}</p>
                  <p className="text-xs text-royal-500 mt-1">{stat.description}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-royal-900 flex items-center gap-2">
              <Users className="h-5 w-5" />
              By Category
            </CardTitle>
            <CardDescription className="text-royal-600">
              Enquiries distribution by category
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(stats.byCategory).map(([category, count]) => (
              <div key={category} className="flex items-center justify-between">
                <span className="text-royal-700 font-medium">{category}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-royal-100 rounded-full h-2">
                    <div 
                      className="bg-royal-600 h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${stats.total > 0 ? (count / stats.total) * 100 : 0}%` 
                      }}
                    />
                  </div>
                  <Badge variant="outline" className="text-royal-700 border-royal-200">
                    {count}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Priority & Performance */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-royal-900 flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Priority & Performance
            </CardTitle>
            <CardDescription className="text-royal-600">
              Priority distribution and response metrics
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Priority Stats */}
            <div className="space-y-3">
              <h4 className="font-medium text-royal-900">Priority Distribution</h4>
              {Object.entries(stats.byPriority).map(([priority, count]) => (
                <div key={priority} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${
                      priority === 'high' ? 'bg-red-500' : 
                      priority === 'medium' ? 'bg-yellow-500' : 'bg-gray-500'
                    }`} />
                    <span className="text-royal-700 capitalize">{priority}</span>
                  </div>
                  <Badge variant="outline" className="text-royal-700 border-royal-200">
                    {count}
                  </Badge>
                </div>
              ))}
            </div>

            {/* Response Time */}
            <div className="pt-4 border-t border-royal-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-royal-600" />
                  <span className="text-royal-700 font-medium">Avg Response Time</span>
                </div>
                <span className="text-royal-900 font-semibold">
                  {stats.averageResponseTime > 0 
                    ? `${stats.averageResponseTime.toFixed(1)}h`
                    : 'N/A'
                  }
                </span>
              </div>
            </div>

            {/* Monthly Stats */}
            <div className="pt-4 border-t border-royal-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-royal-600" />
                  <span className="text-royal-700 font-medium">This Month</span>
                </div>
                <Badge variant="outline" className="text-royal-700 border-royal-200">
                  {stats.thisMonth}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
