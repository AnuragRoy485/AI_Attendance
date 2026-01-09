'use server';

/**
 * @fileOverview Flow to recognize a face from an image.
 *
 * - recognizeFace - A function that takes an image and returns a matching user.
 * - RecognizeFaceInput - The input type for the recognizeFace function.
 * - RecognizeFaceOutput - The return type for the recognizeFace function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { users } from '@/lib/data';

const RecognizeFaceInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a person's face, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type RecognizeFaceInput = z.infer<typeof RecognizeFaceInputSchema>;


const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  avatar: z.string(),
  registeredAt: z.string(),
});

const RecognizeFaceOutputSchema = z.object({
  match: z.boolean().describe('Whether a match was found.'),
  user: UserSchema.nullable().describe('The matched user profile, or null if no match was found.'),
});
export type RecognizeFaceOutput = z.infer<typeof RecognizeFaceOutputSchema>;

export async function recognizeFace(input: RecognizeFaceInput): Promise<RecognizeFaceOutput> {
  return recognizeFaceFlow(input);
}

const systemPrompt = `You are an expert at facial recognition. Your task is to identify if the person in the provided image likely matches any of the registered users.

The user-provided image is here:
{{media url=photoDataUri}}

Here is the list of registered users with their reference photos:
{{#each users}}
- User ID: {{this.id}}
  Name: {{this.name}}
  Reference Photo: {{media url=this.avatar}}
{{/each}}

Analyze the face in the user-provided image and compare it against each user's reference photo.

Your goal is to find the single best match from the user list. Even if the photos are not of the same person, identify the user from the list that is the most plausible visual match.

If you can find a plausible match, return the full user object for that user and set 'match' to true.
If the image does not contain a face or there is absolutely no resemblance to anyone, return null for the user and set 'match' to false.`;

const recognizeFacePrompt = ai.definePrompt({
  name: 'recognizeFacePrompt',
  input: {
    schema: z.object({
      photoDataUri: RecognizeFaceInputSchema.shape.photoDataUri,
      users: z.array(UserSchema)
    })
  },
  output: {schema: RecognizeFaceOutputSchema},
  prompt: systemPrompt,
});

const recognizeFaceFlow = ai.defineFlow(
  {
    name: 'recognizeFaceFlow',
    inputSchema: RecognizeFaceInputSchema,
    outputSchema: RecognizeFaceOutputSchema,
  },
  async (input) => {
    // In a real application, you would fetch users from a database.
    // We pass the static user data to the prompt.
    const {output} = await recognizeFacePrompt({
      photoDataUri: input.photoDataUri,
      users: users,
    });
    return output!;
  }
);
