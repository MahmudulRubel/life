"use client";

import { useState } from "react";

interface AffiliateLinkGeneratorProps {
  onLinkGenerated: (link: string) => void;
  postSlug: string;
  category: string;
}

export function AffiliateLinkGenerator({ onLinkGenerated, postSlug, category }: AffiliateLinkGeneratorProps) {
  const [productUrl, setProductUrl] = useState("");
  const [campaignId, setCampaignId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!productUrl || !campaignId) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/affiliate/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productUrl, postSlug, category, campaignId }),
      });

      if (!response.ok) throw new Error("Failed to generate link");

      const data = await response.json();
      onLinkGenerated(data.affiliateLink);
      setProductUrl("");
    } catch (err) {
      setError("Failed to generate affiliate link. Check your Impact API credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 rounded-2xl border border-border bg-muted/30 p-4">
      <p className="text-sm font-semibold text-primary">Generate Impact Affiliate Link</p>
      <div className="space-y-3">
        <input
          type="url"
          placeholder="Product URL (e.g., https://tidycal.com)"
          value={productUrl}
          onChange={(e) => setProductUrl(e.target.value)}
          className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
        />
        <input
          type="text"
          placeholder="Impact Campaign ID"
          value={campaignId}
          onChange={(e) => setCampaignId(e.target.value)}
          className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
        />
        <button
          type="button"
          onClick={handleGenerate}
          disabled={loading}
          className="h-10 w-full rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Affiliate Link"}
        </button>
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    </div>
  );
}
