import { NextRequest, NextResponse } from "next/server";
import { generatePostAffiliateLink } from "@/lib/affiliate/impact";

export async function POST(request: NextRequest) {
  try {
    const { productUrl, postSlug, category, campaignId } = await request.json();

    if (!productUrl || !campaignId) {
      return NextResponse.json(
        { error: "Missing required fields: productUrl, campaignId" },
        { status: 400 }
      );
    }

    const affiliateLink = await generatePostAffiliateLink(
      productUrl,
      postSlug ?? "",
      category ?? "",
      campaignId
    );

    return NextResponse.json({ affiliateLink });
  } catch (error) {
    console.error("Affiliate link generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate affiliate link" },
      { status: 500 }
    );
  }
}
