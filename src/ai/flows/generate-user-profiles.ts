'use server';

/**
 * @fileOverview Flow to generate fake user profiles for testing purposes.
 *
 * - generateUserProfiles - A function that generates a specified number of fake user profiles.
 * - GenerateUserProfilesInput - The input type for the generateUserProfiles function.
 * - GenerateUserProfilesOutput - The return type for the generateUserProfiles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateUserProfilesInputSchema = z.object({
  numberOfProfiles: z
    .number()
    .min(1)
    .max(10)
    .describe('The number of user profiles to generate (1-10).'),
});
export type GenerateUserProfilesInput = z.infer<typeof GenerateUserProfilesInputSchema>;

const GenerateUserProfilesOutputSchema = z.object({
  profiles: z.array(
    z.object({
      name: z.string().describe('The full name of the user.'),
      description: z.string().describe('A short bio or description of the user.'),
    })
  ).describe('An array of generated user profiles.'),
});
export type GenerateUserProfilesOutput = z.infer<typeof GenerateUserProfilesOutputSchema>;

export async function generateUserProfiles(input: GenerateUserProfilesInput): Promise<GenerateUserProfilesOutput> {
  return generateUserProfilesFlow(input);
}

const generateUserProfilesPrompt = ai.definePrompt({
  name: 'generateUserProfilesPrompt',
  input: {schema: GenerateUserProfilesInputSchema},
  output: {schema: GenerateUserProfilesOutputSchema},
  prompt: `You are a helpful assistant that generates realistic-looking but fake user profiles.

  Generate {{numberOfProfiles}} user profiles, each with a name and a short description.

  Ensure the names are realistic and the descriptions are diverse and plausible.
  Return the profiles in JSON format.`,
});

const generateUserProfilesFlow = ai.defineFlow(
  {
    name: 'generateUserProfilesFlow',
    inputSchema: GenerateUserProfilesInputSchema,
    outputSchema: GenerateUserProfilesOutputSchema,
  },
  async input => {
    const {output} = await generateUserProfilesPrompt(input);
    return output!;
  }
);
