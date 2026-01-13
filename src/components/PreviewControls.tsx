import React from "react";
import { Button } from "@/components/ui/button";
import { Monitor, Smartphone, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { DeviceView } from "@/types/chat";

interface PreviewControlsProps {
  activeView: DeviceView;
  onViewChange: (view: DeviceView) => void;
  onDownload: () => void;
}

export function PreviewControls({ activeView, onViewChange, onDownload }: PreviewControlsProps) {
  const views: { id: DeviceView; icon: React.ElementType; label: string }[] = [
    { id: 'desktop', icon: Monitor, label: 'Desktop' },
    { id: 'mobile', icon: Smartphone, label: 'Mobile' },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-card border border-border rounded-full px-2 py-2 shadow-lg z-50">
      <div className="flex items-center bg-secondary rounded-full p-1">
        {views.map((view) => {
          const Icon = view.icon;
          return (
            <button
              key={view.id}
              onClick={() => onViewChange(view.id)}
              className={cn(
                "p-2 rounded-full transition-all duration-200",
                activeView === view.id
                  ? "bg-card shadow-sm text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title={view.label}
            >
              <Icon className="w-4 h-4" />
            </button>
          );
        })}
      </div>

      <div className="w-px h-6 bg-border" />

      <Button onClick={onDownload} size="sm" className="rounded-full px-4 gap-2">
        <Download className="w-4 h-4" />
        Download
      </Button>
    </div>
  );
}
