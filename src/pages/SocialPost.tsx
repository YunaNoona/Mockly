import React from 'react';
import { Sidebar } from "@/components/Sidebar"; // Reusing Sidebar layout for consistency
import { Button } from "@/components/ui/button";

const SocialPost = () => {
    return (
        <div className="flex h-full bg-background animate-in fade-in duration-300">
            {/* Placeholder Sidebar for Social Post */}
            <aside className="w-full lg:w-[400px] bg-sidebar-bg border-r border-sidebar-border h-full p-4 overflow-y-auto hidden lg:block">
                <div className="flex items-center gap-2 mb-8">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                        <span className="text-primary-foreground font-bold">V</span>
                    </div>
                    <h1 className="text-lg font-bold text-foreground tracking-tight">VEILY</h1>
                </div>
                <div className="space-y-4">
                    <div className="p-4 border border-dashed border-border rounded-lg text-center text-muted-foreground">
                        Social Post Settings <br /> (Coming Soon)
                    </div>
                    <div className="space-y-2">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-12 bg-muted/50 rounded-md w-full animate-pulse" />
                        ))}
                    </div>
                </div>
            </aside>

            <main className="flex-1 flex justify-center p-8 pt-8 relative overflow-hidden bg-muted/30">
                <div className="flex flex-col items-center justify-center max-w-md text-center">
                    <div className="w-24 h-24 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="48"
                            height="48"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-primary/50"
                        >
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Social Post Editor</h2>
                    <p className="text-muted-foreground mb-8">
                        We are building a powerful editor for Instagram, Twitter, and LinkedIn posts.
                        Stay tuned for updates!
                    </p>
                    <Button>Notify Me</Button>
                </div>
            </main>
        </div>
    );
};

export default SocialPost;
