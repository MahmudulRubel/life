// Impact.com API integration for automated affiliate link generation

interface ImpactLinkParams {
  campaignId: string;
  destinationUrl: string;
  subId1?: string; // For tracking post slug
  subId2?: string; // For tracking category
}

export async function generateImpactLink(params: ImpactLinkParams): Promise<string> {
  const accountSid = process.env.IMPACT_ACCOUNT_SID;
  const authToken = process.env.IMPACT_AUTH_TOKEN;

  if (!accountSid || !authToken) {
    console.warn("Impact credentials not configured");
    return params.destinationUrl; // Fallback to direct URL
  }

  try {
    const response = await fetch(
      `https://api.impact.com/Mediapartners/${accountSid}/TrackingLinks`,
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString("base64")}`,
        },
        body: JSON.stringify({
          CampaignId: params.campaignId,
          DestinationUrl: params.destinationUrl,
          SubId1: params.subId1,
          SubId2: params.subId2,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Impact API error: ${response.status}`);
    }

    const data = await response.json();
    return data.TrackingLink || params.destinationUrl;
  } catch (error) {
    console.error("Failed to generate Impact link:", error);
    return params.destinationUrl; // Fallback
  }
}

// Helper: Generate affiliate link for a post
export async function generatePostAffiliateLink(
  productUrl: string,
  postSlug: string,
  category: string,
  impactCampaignId: string
): Promise<string> {
  return generateImpactLink({
    campaignId: impactCampaignId,
    destinationUrl: productUrl,
    subId1: postSlug,
    subId2: category,
  });
}
