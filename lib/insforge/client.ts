export const insforgeConfig = {
  projectId: process.env.NEXT_PUBLIC_INSFORGE_PROJECT_ID,
  url: process.env.NEXT_PUBLIC_INSFORGE_URL,
  anonKey: process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY,
};

export function isInsforgeConfigured() {
  return Boolean(insforgeConfig.projectId && insforgeConfig.url && insforgeConfig.anonKey);
}

// Placeholder for InsForge SDK integration
// Will be replaced with actual @insforge/sdk once configured
export const insforge = {
  auth: {
    signIn: async (email: string, password: string) => {
      console.log('InsForge auth not configured');
      return { error: 'Not configured' };
    },
    signOut: async () => {
      console.log('InsForge auth not configured');
    },
    getSession: async () => {
      console.log('InsForge auth not configured');
      return null;
    },
  },
  from: (table: string) => ({
    select: () => ({
      order: () => Promise.resolve({ data: [], error: null }),
    }),
    insert: () => Promise.resolve({ data: null, error: null }),
    update: () => Promise.resolve({ data: null, error: null }),
    delete: () => Promise.resolve({ data: null, error: null }),
  }),
};
