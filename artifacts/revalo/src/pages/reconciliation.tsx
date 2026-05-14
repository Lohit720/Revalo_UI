import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Download, Calculator, Info } from "lucide-react";
import { SKUS, WHOLESALERS } from "@/data/mockData";

export default function Reconciliation() {
  const lines = Array.from({ length: 20 }).map((_, i) => {
    const claimedPrice = Math.random() * 100 + 10;
    const contractPrice = i % 4 === 0 ? claimedPrice - 5 : claimedPrice; // 25% have variance
    const expected = (100 - contractPrice) * 50;
    const claimed = (100 - claimedPrice) * 50;
    const variance = claimed - expected;
    const variancePct = expected === 0 ? 0 : (variance / expected) * 100;
    
    let status = "Matched";
    if (variance !== 0) status = Math.abs(variancePct) > 10 ? "Threshold Breach" : "Variance";

    return {
      id: `L-${7000 + i}`,
      sku: SKUS[i % SKUS.length].id,
      wholesaler: WHOLESALERS[i % WHOLESALERS.length],
      claimedPrice: claimedPrice.toFixed(2),
      contractPrice: contractPrice.toFixed(2),
      expectedRebate: expected.toFixed(2),
      claimedRebate: claimed.toFixed(2),
      variance: variance.toFixed(2),
      variancePct: variancePct.toFixed(1),
      status
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex gap-3 text-primary max-w-3xl">
          <Info className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">
            Processes 100% of claim lines. Performs automated price lookup, calculates expected rebate values, and highlights variances.
          </p>
        </div>
        <Button variant="outline" className="gap-2 bg-card">
          <Download className="w-4 h-4" /> Download Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Lines Processed</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">1,284</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Auto-Matched</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-green-500">1,195</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Variance Detected</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-amber-500">62</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Threshold Breaches</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-destructive">27</div></CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Calculator className="w-5 h-5 text-primary" />
            Line-Item Reconciliation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="pb-3 font-medium">Line ID</th>
                  <th className="pb-3 font-medium">SKU</th>
                  <th className="pb-3 font-medium">Wholesaler</th>
                  <th className="pb-3 font-medium text-right">Claimed Price</th>
                  <th className="pb-3 font-medium text-right">Contract Price</th>
                  <th className="pb-3 font-medium text-right">Expected Rebate</th>
                  <th className="pb-3 font-medium text-right">Claimed Rebate</th>
                  <th className="pb-3 font-medium text-right">Variance $</th>
                  <th className="pb-3 font-medium text-right">Var %</th>
                  <th className="pb-3 font-medium text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {lines.map((line, i) => {
                  const isBreach = line.status === "Threshold Breach";
                  const isVar = line.status === "Variance";
                  const rowClass = isBreach ? "bg-destructive/5 hover:bg-destructive/10" : 
                                   isVar ? "bg-amber-500/5 hover:bg-amber-500/10" : 
                                   "bg-green-500/5 hover:bg-green-500/10";
                  
                  return (
                    <Dialog key={i}>
                      <DialogTrigger asChild>
                        <tr className={`cursor-pointer transition-colors ${rowClass}`}>
                          <td className="py-3 px-2 font-mono text-xs">{line.id}</td>
                          <td className="py-3 font-mono text-xs">{line.sku}</td>
                          <td className="py-3 text-muted-foreground">{line.wholesaler}</td>
                          <td className="py-3 text-right">${line.claimedPrice}</td>
                          <td className="py-3 text-right text-primary">${line.contractPrice}</td>
                          <td className="py-3 text-right font-medium text-muted-foreground">${line.expectedRebate}</td>
                          <td className="py-3 text-right font-medium">${line.claimedRebate}</td>
                          <td className={`py-3 text-right font-mono ${parseFloat(line.variance) !== 0 ? 'text-amber-500' : ''}`}>
                            ${line.variance}
                          </td>
                          <td className="py-3 text-right font-mono">{line.variancePct}%</td>
                          <td className="py-3 px-2 text-center">
                            <Badge variant="outline" className={
                              isBreach ? "border-destructive text-destructive" :
                              isVar ? "border-amber-500 text-amber-500" :
                              "border-green-500 text-green-500"
                            }>{line.status}</Badge>
                          </td>
                        </tr>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Price Lookup Trace — {line.id}</DialogTitle>
                        </DialogHeader>
                        <div className="py-4 space-y-6">
                          <div className="grid grid-cols-2 gap-4 text-sm bg-secondary/50 p-4 rounded-lg border border-border">
                            <div><span className="text-muted-foreground block mb-1">Contract ID</span><span className="font-mono text-primary">CTR-2024-88A</span></div>
                            <div><span className="text-muted-foreground block mb-1">Effective Date</span><span>01 Jan 2024</span></div>
                            <div><span className="text-muted-foreground block mb-1">Wholesaler</span><span>{line.wholesaler}</span></div>
                            <div><span className="text-muted-foreground block mb-1">SKU</span><span className="font-mono">{line.sku}</span></div>
                          </div>
                          
                          <div>
                            <h4 className="text-sm font-semibold mb-3">Calculation Breakdown</h4>
                            <div className="space-y-2 font-mono text-sm bg-background border border-border rounded-md p-4">
                              <div className="flex justify-between"><span>List Price (System)</span><span>$100.00</span></div>
                              <div className="flex justify-between text-primary"><span>Contract Price (System)</span><span>${line.contractPrice}</span></div>
                              <div className="flex justify-between"><span>Claimed Price (Wholesaler)</span><span>${line.claimedPrice}</span></div>
                              <div className="h-px bg-border my-2" />
                              <div className="flex justify-between"><span>Quantity</span><span>50</span></div>
                              <div className="flex justify-between text-muted-foreground"><span>Expected Rebate: (100 - {line.contractPrice}) * 50</span><span>${line.expectedRebate}</span></div>
                              <div className="flex justify-between"><span>Claimed Rebate: (100 - {line.claimedPrice}) * 50</span><span>${line.claimedRebate}</span></div>
                              <div className="h-px bg-border my-2" />
                              <div className={`flex justify-between font-bold ${parseFloat(line.variance) !== 0 ? 'text-destructive' : 'text-green-500'}`}>
                                <span>Variance</span><span>${line.variance}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
