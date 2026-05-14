import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { BrainCircuit, CheckCircle2, Info } from "lucide-react";
import { CATEGORIES } from "@/data/mockData";
import { motion, AnimatePresence } from "framer-motion";

export default function AiCategorisation() {
  const [selectedRow, setSelectedRow] = useState<number | null>(null);

  const claims = Array.from({ length: 15 }).map((_, i) => {
    const conf = Math.floor(Math.random() * 20) + 80; // 80-99
    return {
      id: `C-LN-${9000 + i}`,
      desc: i % 3 === 0 ? "PBS Hosp Tender Q3" : i % 2 === 0 ? "Retail Promo Rebate" : "Logistics Fee Adj",
      category: CATEGORIES[i % CATEGORIES.length],
      confidence: conf,
      status: conf > 90 ? "Auto-Validated" : "Manual Review",
    };
  });

  return (
    <div className="space-y-6">
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex gap-3 text-primary">
        <Info className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm">
          Claims are automatically classified using NLP keyword matching, rules engine, historical pattern analysis, and deal description parsing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Claims Categorised</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">312</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">NLP Avg Confidence</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-primary">91.4%</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Rules Engine Hits</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">287</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Manual Review Queue</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-amber-500">25</div></CardContent>
        </Card>
      </div>

      <div className="flex gap-6 relative">
        <Card className={`bg-card border-border transition-all duration-300 ${selectedRow !== null ? 'w-2/3' : 'w-full'}`}>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-primary" />
              Categorisation Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="pb-3 font-medium">Line ID</th>
                    <th className="pb-3 font-medium">Deal Description</th>
                    <th className="pb-3 font-medium">AI Category</th>
                    <th className="pb-3 font-medium">Confidence</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {claims.map((claim, i) => (
                    <tr 
                      key={i} 
                      className={`cursor-pointer transition-colors ${selectedRow === i ? 'bg-primary/10' : 'hover:bg-secondary/50'}`}
                      onClick={() => setSelectedRow(i)}
                    >
                      <td className="py-3 font-mono text-xs">{claim.id}</td>
                      <td className="py-3 text-muted-foreground">{claim.desc}</td>
                      <td className="py-3"><Badge variant="outline">{claim.category}</Badge></td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <Progress value={claim.confidence} className="w-16 h-1.5" />
                          <span className="text-xs text-muted-foreground">{claim.confidence}%</span>
                        </div>
                      </td>
                      <td className="py-3">
                        <Badge variant="secondary" className={claim.status === 'Auto-Validated' ? 'bg-green-500/10 text-green-500' : 'bg-amber-500/10 text-amber-500'}>
                          {claim.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-right">
                        <Button variant="ghost" size="sm" className="h-7 text-xs">Override</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <AnimatePresence>
          {selectedRow !== null && (
            <motion.div 
              initial={{ opacity: 0, x: 20, width: 0 }}
              animate={{ opacity: 1, x: 0, width: '33.333%' }}
              exit={{ opacity: 0, x: 20, width: 0 }}
              className="overflow-hidden"
            >
              <Card className="bg-card border-primary/30 h-full shadow-[0_0_30px_rgba(0,102,255,0.1)]">
                <CardHeader className="border-b border-border/50 pb-4">
                  <CardTitle className="text-lg flex justify-between items-center">
                    AI Insight Panel
                    <Button variant="ghost" size="icon" onClick={() => setSelectedRow(null)} className="h-6 w-6"><span className="sr-only">Close</span>✕</Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-3">NLP Keywords Detected</h4>
                    <div className="flex flex-wrap gap-2">
                      {["tender", "hospital", "PBS", "contract"].map(kw => (
                        <Badge key={kw} className="bg-primary/20 text-primary hover:bg-primary/30 border-primary/30">{kw}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-3">Rules Triggered</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Desc contains "PBS"</div>
                      <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Wholesaler is Tier 1</div>
                    </div>
                  </div>

                  <div className="p-3 bg-secondary/50 rounded-lg border border-border text-sm">
                    <span className="text-primary font-medium">Historical Pattern:</span>
                    <p className="text-muted-foreground mt-1">89% of similar claims for this SKU + Wholesaler map to <strong className="text-foreground">Tender/Hospital</strong>.</p>
                  </div>

                  <div className="flex items-center justify-center pt-4">
                    <div className="relative w-24 h-24 flex items-center justify-center rounded-full border-4 border-primary/20">
                      <div className="absolute inset-0 border-4 border-primary rounded-full" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 50%)'}} />
                      <div className="text-xl font-bold">{claims[selectedRow].confidence}%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
