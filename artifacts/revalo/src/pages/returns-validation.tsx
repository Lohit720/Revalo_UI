import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Info, ArrowRightLeft } from "lucide-react";
import { SKUS, WHOLESALERS } from "@/data/mockData";

export default function ReturnsValidation() {
  const returnsData = Array.from({ length: 12 }).map((_, i) => {
    const rebatePaid = Math.floor(Math.random() * 50000) + 1000;
    const isClean = i % 3 !== 0;
    const isMissing = i === 3 || i === 6;
    const isDuplicate = i === 9;
    
    let status = "Clean";
    let creditAmt = rebatePaid;
    let ref = `CRN-25-${8000 + i}`;
    
    if (isMissing) {
      status = "Missing Reversal";
      creditAmt = 0;
      ref = "Not Found";
    } else if (isDuplicate) {
      status = "Duplicate Payout";
      creditAmt = rebatePaid * 2;
    } else if (i === 11) {
      status = "Partial Reversal";
      creditAmt = rebatePaid * 0.5;
    }

    return {
      claimId: `CLM-25-${1000 + i}`,
      sku: SKUS[i % SKUS.length].id,
      wholesaler: WHOLESALERS[i % WHOLESALERS.length],
      rebatePaid,
      ref,
      creditAmt,
      status
    };
  });

  return (
    <div className="space-y-6">
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex gap-3 text-primary">
        <Info className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm">
          Prevents double-dipping — where wholesalers receive both a rebate payment and a refund/credit note for the same returned products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Returns Cross-Referenced</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">428</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Double-Dip Detected</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-destructive">3</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Missing Reversals</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-amber-500">11</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Duplicate Payout Flags</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-destructive">3</div></CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <ArrowRightLeft className="w-5 h-5 text-primary" />
            Cross-Match Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="pb-3 font-medium">Claim ID</th>
                  <th className="pb-3 font-medium">SKU</th>
                  <th className="pb-3 font-medium">Wholesaler</th>
                  <th className="pb-3 font-medium text-right">Rebate Paid</th>
                  <th className="pb-3 font-medium">Credit Note Ref</th>
                  <th className="pb-3 font-medium text-right">Credit Amount</th>
                  <th className="pb-3 font-medium text-center">Cross-Match Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {returnsData.map((row, i) => {
                  const getStatusColor = (s: string) => {
                    if (s === "Clean") return "text-green-500 border-green-500/50 bg-green-500/10";
                    if (s === "Missing Reversal") return "text-amber-500 border-amber-500/50 bg-amber-500/10";
                    if (s === "Duplicate Payout") return "text-destructive border-destructive/50 bg-destructive/10";
                    return "text-orange-500 border-orange-500/50 bg-orange-500/10";
                  };

                  return (
                    <Dialog key={i}>
                      <DialogTrigger asChild>
                        <tr className="hover:bg-secondary/50 cursor-pointer transition-colors">
                          <td className="py-3 font-mono text-xs text-muted-foreground">{row.claimId}</td>
                          <td className="py-3 font-mono text-xs">{row.sku}</td>
                          <td className="py-3">{row.wholesaler}</td>
                          <td className="py-3 text-right font-medium">${row.rebatePaid.toLocaleString()}</td>
                          <td className="py-3 font-mono text-xs text-muted-foreground">{row.ref}</td>
                          <td className="py-3 text-right">${row.creditAmt.toLocaleString()}</td>
                          <td className="py-3 text-center">
                            <Badge variant="outline" className={getStatusColor(row.status)}>
                              {row.status}
                            </Badge>
                          </td>
                        </tr>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl">
                        <DialogHeader>
                          <DialogTitle>Validation Trace — {row.sku}</DialogTitle>
                        </DialogHeader>
                        <div className="py-4 space-y-6">
                          <div className="grid grid-cols-2 gap-6">
                            <div className="border border-border rounded-lg overflow-hidden">
                              <div className="bg-secondary/50 p-3 font-medium border-b border-border text-center text-sm">
                                Rebate Payment Record
                              </div>
                              <div className="p-4 space-y-3 text-sm">
                                <div className="flex justify-between"><span className="text-muted-foreground">Claim ID</span><span className="font-mono">{row.claimId}</span></div>
                                <div className="flex justify-between"><span className="text-muted-foreground">Date Paid</span><span>15 Mar 2025</span></div>
                                <div className="flex justify-between"><span className="text-muted-foreground">Wholesaler</span><span>{row.wholesaler}</span></div>
                                <div className="flex justify-between pt-2 border-t border-border"><span className="font-medium">Amount Paid</span><span className="font-bold text-primary">${row.rebatePaid.toLocaleString()}</span></div>
                              </div>
                            </div>
                            
                            <div className="border border-border rounded-lg overflow-hidden">
                              <div className="bg-secondary/50 p-3 font-medium border-b border-border text-center text-sm">
                                Return / Credit Note Record
                              </div>
                              <div className="p-4 space-y-3 text-sm">
                                <div className="flex justify-between"><span className="text-muted-foreground">Reference</span><span className="font-mono">{row.ref}</span></div>
                                <div className="flex justify-between"><span className="text-muted-foreground">Date Issued</span><span>{row.ref !== "Not Found" ? "20 Mar 2025" : "-"}</span></div>
                                <div className="flex justify-between"><span className="text-muted-foreground">Matched By</span><span>{row.ref !== "Not Found" ? "System Auto-Match" : "-"}</span></div>
                                <div className="flex justify-between pt-2 border-t border-border"><span className="font-medium">Credit Amount</span><span className="font-bold">${row.creditAmt.toLocaleString()}</span></div>
                              </div>
                            </div>
                          </div>
                          
                          <div className={`p-4 rounded-lg border ${
                            row.status === "Clean" ? "bg-green-500/5 border-green-500/20 text-green-500" :
                            row.status === "Missing Reversal" ? "bg-amber-500/5 border-amber-500/20 text-amber-500" :
                            "bg-destructive/5 border-destructive/20 text-destructive"
                          }`}>
                            <h4 className="font-bold text-sm mb-1">Status: {row.status}</h4>
                            <p className="text-sm opacity-90">
                              {row.status === "Clean" && "Rebate payment is fully offset by matching credit note. No further action required."}
                              {row.status === "Missing Reversal" && "Rebate paid but no matching credit note found for returned goods. Immediate clawback investigation required."}
                              {row.status === "Duplicate Payout" && "Multiple credit notes found against a single rebate payment. Potential double-dipping detected."}
                              {row.status === "Partial Reversal" && "Credit note amount does not fully offset the rebate payment. Value mismatch investigation required."}
                            </p>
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
