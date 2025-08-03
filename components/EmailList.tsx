import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Mail, Users, TrendingUp, Download } from "lucide-react";

interface EmailEntry {
  email: string;
  source: "vote" | "rating" | "general";
  timestamp: Date;
}

interface EmailListProps {
  emails: string[];
}

export function EmailList({ emails }: EmailListProps) {
  const [isVisible, setIsVisible] = useState(false);

  // Mock data for demonstration - replace with actual Supabase data
  const mockEmailData: EmailEntry[] = [
    { email: "investor1@example.com", source: "vote", timestamp: new Date(Date.now() - 1000 * 60 * 30) },
    { email: "collector2@example.com", source: "rating", timestamp: new Date(Date.now() - 1000 * 60 * 60) },
    { email: "jewelry.lover@example.com", source: "general", timestamp: new Date(Date.now() - 1000 * 60 * 90) },
    ...emails.map(email => ({
      email,
      source: "vote" as const,
      timestamp: new Date()
    }))
  ];

  const getSourceBadge = (source: string) => {
    const variants = {
      vote: { label: "Vote", className: "bg-green-100 text-green-800" },
      rating: { label: "Rating", className: "bg-blue-100 text-blue-800" },
      general: { label: "General", className: "bg-gray-100 text-gray-800" }
    };
    
    const variant = variants[source as keyof typeof variants] || variants.general;
    
    return (
      <Badge className={variant.className}>
        {variant.label}
      </Badge>
    );
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return date.toLocaleDateString();
  };

  if (!isVisible) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={() => setIsVisible(true)}
          className="rounded-full shadow-lg"
          style={{ 
            background: 'var(--gradient-gold)',
            color: 'white'
          }}
        >
          <Users className="w-4 h-4 mr-2" />
          Email List ({mockEmailData.length})
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80">
      <Card className="p-4 shadow-xl border-2" style={{ borderColor: 'var(--metal-gold)' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2">
            <Mail className="w-4 h-4" style={{ color: 'var(--metal-gold)' }} />
            Email Captures
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsVisible(false)}
            className="text-gray-500"
          >
            ×
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="text-center p-2 rounded"
               style={{ backgroundColor: 'rgba(184, 134, 11, 0.1)' }}>
            <div className="font-semibold text-sm">{mockEmailData.length}</div>
            <div className="text-xs text-gray-600">Total</div>
          </div>
          <div className="text-center p-2 rounded"
               style={{ backgroundColor: 'rgba(184, 115, 51, 0.1)' }}>
            <div className="font-semibold text-sm">
              {mockEmailData.filter(e => e.source === 'vote').length}
            </div>
            <div className="text-xs text-gray-600">Votes</div>
          </div>
          <div className="text-center p-2 rounded"
               style={{ backgroundColor: 'rgba(192, 192, 192, 0.1)' }}>
            <div className="font-semibold text-sm">
              {mockEmailData.filter(e => e.source === 'rating').length}
            </div>
            <div className="text-xs text-gray-600">Ratings</div>
          </div>
        </div>

        {/* Recent emails */}
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {mockEmailData.slice(0, 8).map((entry, index) => (
            <div key={index} className="flex items-center justify-between text-sm p-2 rounded hover:bg-gray-50">
              <div className="flex-1 truncate">
                <div className="font-medium truncate">{entry.email}</div>
                <div className="text-xs text-gray-500">{formatTime(entry.timestamp)}</div>
              </div>
              <div className="ml-2">
                {getSourceBadge(entry.source)}
              </div>
            </div>
          ))}
        </div>

        {mockEmailData.length === 0 && (
          <div className="text-center text-gray-500 text-sm py-4">
            No emails captured yet
          </div>
        )}

        {/* Export button */}
        <div className="mt-4 pt-4 border-t">
          <Button
            size="sm"
            variant="outline"
            className="w-full"
            onClick={() => {
              // Mock export functionality
              console.log('Exporting emails:', mockEmailData);
              // In real implementation, this would export to CSV or integrate with email service
            }}
          >
            <Download className="w-4 h-4 mr-2" />
            Export List
          </Button>
        </div>
      </Card>
    </div>
  );
}