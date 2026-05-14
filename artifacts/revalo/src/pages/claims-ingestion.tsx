import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Info, Copy } from "lucide-react";
import { MOCK_CLAIMS } from "@/data/mockData";

export default function ClaimsIngestion() {
  const emails = Array.from({ length: 10 }).map((_, i) => ({
    id: `EML-2025-${8000 + i}`,
    sender: MOCK_CLAIMS[i % MOCK_CLAIMS.length].wholesaler,
    time: `10:${i.toString().padStart(2, '0')} AM`,
    attachments: Math.floor(Math.random() * 3) + 1,
    type: i % 3 === 0 ? "CSV" : i % 2 === 0 ? "Excel" : "ZIP",
    territory: MOCK_CLAIMS[i % MOCK_CLAIMS.length].territory,
    status: i < 7 ? "Completed" : i < 9 ? "Processing" : "Failed",
  }));

  const duplicates = [
    { original: "REF-992-A", duplicate: "REF-992-B", wholesaler: "Sigma Healthcare" },
    { original: "REF-104-X", duplicate: "REF-104-Y", wholesaler: "API Healthcare" },
    { original: "REF-445-1", duplicate: "REF-445-2", wholesaler: "Ebos Group" },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex gap-3 text-primary">
        <Info className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm">
          Rebate claim emails from wholesalers are automatically tracked. Attachments are extracted and validated without any manual upload.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Emails Tracked</CardTitle>
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">342</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Attachments Extracted</CardTitle>
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">1,156</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Duplicates Detected</CardTitle>
          </CardHeader>
          <CardContent><div className="text-2xl font-bold text-amber-500">8</div></CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-3 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg">Email Tracking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="pb-3 font-medium">Email ID</th>
                    <th className="pb-3 font-medium">Sender</th>
                    <th className="pb-3 font-medium">Received Time</th>
                    <th className="pb-3 font-medium">Attachments</th>
                    <th className="pb-3 font-medium">File Type</th>
                    <th className="pb-3 font-medium">Territory</th>
                    <th className="pb-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {emails.map((email, i) => (
                    <tr key={i} className="hover:bg-secondary/50">
                      <td className="py-3 font-mono text-xs text-muted-foreground">{email.id}</td>
                      <td className="py-3">{email.sender}</td>
                      <td className="py-3">{email.time}</td>
                      <td className="py-3">{email.attachments}</td>
                      <td className="py-3">
                        <Badge variant="outline">{email.type}</Badge>
                      </td>
                      <td className="py-3">{email.territory}</td>
                      <td className="py-3">
                        <Badge variant="secondary" className={
                          email.status === "Completed" ? "bg-green-500/10 text-green-500" :
                          email.status === "Failed" ? "bg-destructive/10 text-destructive" :
                          "bg-primary/10 text-primary animate-pulse"
                        }>{email.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border border-amber-500/30">
          <CardHeader>
            <CardTitle className="text-lg text-amber-500 flex items-center gap-2">
              <Copy className="w-5 h-5" />
              Duplicates Flags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {duplicates.map((dup, i) => (
                <div key={i} className="p-3 bg-secondary/50 rounded-md border border-border/50">
                  <div className="text-xs text-muted-foreground mb-1">{dup.wholesaler}</div>
                  <div className="flex justify-between items-center text-sm font-mono">
                    <span className="text-destructive">{dup.duplicate}</span>
                    <span className="text-muted-foreground">vs</span>
                    <span className="text-foreground">{dup.original}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        Supported file types: CSV, Excel, ZIP, Multi-file territory submissions. All raw data stored immutably for audit.
      </p>
    </div>
  );
}
