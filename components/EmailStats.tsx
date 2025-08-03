import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Mail, Users, Download, RefreshCw, TrendingUp, Heart } from "lucide-react";
import { emailService, EmailStats as EmailStatsType, EmailExport } from "../utils/emailService";
import { likeService, LikeStats } from "../utils/likeService";

export function EmailStats() {
  const [stats, setStats] = useState<EmailStatsType | null>(null);
  const [likeStats, setLikeStats] = useState<LikeStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [exportData, setExportData] = useState<EmailExport | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const loadStats = async () => {
    try {
      setIsLoading(true);
      const [emailData, likeData] = await Promise.all([
        emailService.getStats(),
        likeService.getLikeStats()
      ]);
      setStats(emailData);
      setLikeStats(likeData);
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const data = await emailService.exportEmails();
      setExportData(data);
      
      // Create downloadable CSV
      const csvContent = [
        'Email,Sources,Created At,Last Updated',
        ...data.emails.map(email => 
          `"${email.email}","${email.sources.join(', ')}","${email.createdAt}","${email.lastUpdated}"`
        )
      ].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `atroyounce-emails-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center">
          <RefreshCw className="w-6 h-6 animate-spin" />
          <span className="ml-2">Loading email statistics...</span>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Combined Overview Card */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              ATROYOUNCE Analytics Dashboard
            </h3>
            <p className="text-sm text-muted-foreground">
              Real-time engagement and client acquisition metrics
            </p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={loadStats}
              disabled={isLoading}
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleExport}
              disabled={isExporting}
            >
              <Download className="w-4 h-4" />
              {isExporting ? 'Exporting...' : 'Export CSV'}
            </Button>
          </div>
        </div>

        {stats && likeStats && (
          <>
            {/* Overview Stats */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
              {/* Email Stats */}
              <div className="text-center p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg">
                <div className="text-2xl font-bold" style={{ color: 'var(--metal-gold)' }}>
                  {stats.total}
                </div>
                <div className="text-sm text-muted-foreground">Total Emails</div>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg">
                <div className="text-2xl font-bold" style={{ color: 'var(--metal-copper)' }}>
                  {stats.bySource.voting}
                </div>
                <div className="text-sm text-muted-foreground">From Voting</div>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg">
                <div className="text-2xl font-bold" style={{ color: 'var(--metal-silver)' }}>
                  {stats.bySource.donation}
                </div>
                <div className="text-sm text-muted-foreground">From Donations</div>
              </div>
              
              {/* Like Stats */}
              <div className="text-center p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-lg">
                <div className="text-2xl font-bold text-red-600">
                  {likeStats.totalLikes}
                </div>
                <div className="text-sm text-muted-foreground">Total Likes</div>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-lg">
                <div className="text-2xl font-bold text-red-600">
                  {likeStats.todayLikes}
                </div>
                <div className="text-sm text-muted-foreground">Today's Likes</div>
              </div>
              
              <div className="text-center p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-lg">
                <div className="text-2xl font-bold text-red-600">
                  {likeStats.uniqueUsers}
                </div>
                <div className="text-sm text-muted-foreground">Unique Users</div>
              </div>
            </div>

            {/* Engagement Breakdown */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Email Sources */}
              <div className="space-y-3">
                <h4 className="font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Collection Sources
                </h4>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" style={{ color: 'var(--metal-copper)' }} />
                      <span>Voting & Rating System</span>
                    </div>
                    <Badge variant="secondary">{stats.bySource.voting}</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" style={{ color: 'var(--metal-silver)' }} />
                      <span>Donation Support</span>
                    </div>
                    <Badge variant="secondary">{stats.bySource.donation}</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" style={{ color: 'var(--metal-bronze)' }} />
                      <span>General Newsletter</span>
                    </div>
                    <Badge variant="secondary">{stats.bySource.general}</Badge>
                  </div>
                </div>
              </div>
              
              {/* Like Engagement */}
              <div className="space-y-3">
                <h4 className="font-medium flex items-center gap-2">
                  <Heart className="w-4 h-4 text-red-500" />
                  Like Engagement Metrics
                </h4>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-red-500" />
                      <span>Hero Button Likes</span>
                    </div>
                    <Badge variant="secondary" className="bg-red-100 text-red-700">
                      {likeStats.totalLikes}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-red-500" />
                      <span>Today's Engagement</span>
                    </div>
                    <Badge variant="secondary" className="bg-red-100 text-red-700">
                      {likeStats.todayLikes}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-red-500" />
                      <span>Unique Visitors</span>
                    </div>
                    <Badge variant="secondary" className="bg-red-100 text-red-700">
                      {likeStats.uniqueUsers}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </Card>

      {/* Export Preview */}
      {exportData && (
        <Card className="p-6">
          <h4 className="font-medium mb-4">Recent Email Exports</h4>
          <div className="text-sm text-muted-foreground">
            Last export: {exportData.count} emails downloaded as CSV
          </div>
          <div className="mt-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowDetails(!showDetails)}
            >
              {showDetails ? 'Hide' : 'Show'} Details
            </Button>
          </div>
          
          {showDetails && (
            <div className="mt-4 max-h-40 overflow-y-auto">
              <div className="space-y-1 text-xs">
                {exportData.emails.slice(0, 10).map((email, index) => (
                  <div key={index} className="flex justify-between py-1 border-b">
                    <span>{email.email}</span>
                    <span className="text-muted-foreground">
                      {email.sources.join(', ')}
                    </span>
                  </div>
                ))}
                {exportData.emails.length > 10 && (
                  <div className="text-center py-2 text-muted-foreground">
                    ... and {exportData.emails.length - 10} more
                  </div>
                )}
              </div>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}