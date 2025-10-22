import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

const MODEL = 'google/gemini-2.0-flash-001';

export const generateProblemStatement = async ({ idea, audience, constraints }) => {
  try {
    const prompt = `
You are a strategic product advisor helping founders crystallize vague ideas into testable problem statements.

Given this input:
- Idea: ${idea}
- Target Audience: ${audience || 'Not specified'}
- Constraints: ${constraints || 'None specified'}

Generate a focused problem statement with the following structure:
1. A clear, testable problem statement (1-2 sentences)
2. 3-5 specific guardrails to prevent scope creep
3. Success criteria for validation

Format as JSON with keys: title, description, guardrails (array), successCriteria (array)

Make it specific, actionable, and focused on a single core problem that can be validated quickly.
`;

    const response = await openai.chat.completions.create({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    });

    const content = response.choices[0].message.content;
    
    try {
      return JSON.parse(content);
    } catch {
      // Fallback if JSON parsing fails
      return {
        title: "Problem Statement Generated",
        description: content,
        guardrails: [
          "Focus on one core problem only",
          "Validate with real users before building",
          "Keep MVP scope under 2 weeks",
          "Measure specific user outcomes",
          "Avoid feature creep"
        ],
        successCriteria: [
          "User interviews confirm the problem",
          "Users willing to pay for solution",
          "Clear value proposition articulated"
        ]
      };
    }
  } catch (error) {
    console.error('Error generating problem statement:', error);
    
    // Fallback response
    return {
      title: "Crystallized Problem Statement",
      description: `Based on your idea "${idea}", we need to validate whether your target users actually experience this problem and would pay for a solution.`,
      guardrails: [
        "Focus on one specific user pain point",
        "Validate demand before building features",
        "Keep initial solution simple and focused",
        "Measure user behavior, not just feedback",
        "Set clear pivot criteria"
      ],
      successCriteria: [
        "Users actively seek current alternatives",
        "Willingness to pay demonstrated",
        "Problem occurs frequently enough to matter"
      ]
    };
  }
};

export const generateMECEBreakdown = async (problemStatement) => {
  try {
    const prompt = `
Break down this problem statement into MECE (Mutually Exclusive, Collectively Exhaustive) categories:

Problem: ${problemStatement.description}

Create 4-6 categories that cover all aspects of the problem space. For each category provide:
- Name
- Description
- 3-4 specific pain points
- Priority level (High/Medium/Low)

Format as JSON array with objects containing: id, name, description, painPoints (array), priority

Focus on categories that would help prioritize MVP features and validation experiments.
`;

    const response = await openai.chat.completions.create({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.6,
    });

    const content = response.choices[0].message.content;
    
    try {
      return JSON.parse(content);
    } catch {
      // Fallback data
      return [
        {
          id: 1,
          name: 'User Experience',
          description: 'Pain points related to interface, usability, and user journey',
          painPoints: ['Complex navigation', 'Slow loading times', 'Unclear information hierarchy'],
          priority: 'High'
        },
        {
          id: 2,
          name: 'Value Proposition',
          description: 'Core value delivery and competitive positioning challenges',
          painPoints: ['Unclear benefits', 'Price sensitivity', 'Feature parity with competitors'],
          priority: 'High'
        }
      ];
    }
  } catch (error) {
    console.error('Error generating MECE breakdown:', error);
    throw error;
  }
};

export const generateMVPOptions = async (problemStatement, meceCategories) => {
  try {
    const prompt = `
Generate 3 lean MVP options based on:

Problem: ${problemStatement.description}
Focus Areas: ${meceCategories.map(cat => cat.name).join(', ')}

For each MVP option, provide:
- Name and description
- Timeline in days (1-7)
- Effort level (Low/Medium/High)
- Revenue model
- Validation method
- First revenue signal target
- Key features (4-6 items)
- Pros and cons (3 each)

Format as JSON array. Focus on validation speed and revenue potential.
`;

    const response = await openai.chat.completions.create({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    });

    const content = response.choices[0].message.content;
    
    try {
      return JSON.parse(content);
    } catch {
      // Fallback will be handled by the component
      throw new Error('Failed to parse MVP options');
    }
  } catch (error) {
    console.error('Error generating MVP options:', error);
    throw error;
  }
};

export const generateLaunchPlan = async (problemStatement, selectedMVP) => {
  try {
    const prompt = `
Create a go-to-market launch plan for:

Problem: ${problemStatement.description}
MVP: ${selectedMVP.name} - ${selectedMVP.description}

Generate:
1. 3 acquisition channels with implementation details
2. 5 product-market fit signals
3. 4-week timeline with milestones and metrics
4. Risk mitigation strategies

Format as JSON with keys: acquisitionChannels, pmfSignals, timeline, riskMitigation

Focus on practical, actionable steps for solo founders with limited resources.
`;

    const response = await openai.chat.completions.create({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.6,
    });

    const content = response.choices[0].message.content;
    
    try {
      return JSON.parse(content);
    } catch {
      // Fallback will be handled by the component
      throw new Error('Failed to parse launch plan');
    }
  } catch (error) {
    console.error('Error generating launch plan:', error);
    throw error;
  }
};